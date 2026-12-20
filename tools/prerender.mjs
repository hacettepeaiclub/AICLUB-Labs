/**
 * After the bundle: one static HTML file per route, plus a sitemap and robots.
 *
 * ## The problem this solves
 *
 * This is a single-page app. Vite emits one `index.html` whose body is an
 * empty `<div id="root">`, and the server rewrites every path to it. That is
 * fine for a visitor, whose browser runs the app — and useless for everything
 * that does not: WhatsApp, Discord, Slack, LinkedIn and Twitter all fetch the
 * URL, read the markup as served, and never execute a line of JavaScript. Up
 * to now every lab in the collection shared one title, "AI Club Labs", and had
 * no picture, no description and no canonical URL. A link to a lab posted in a
 * group chat — which is how a student club actually distributes anything —
 * showed a bare URL.
 *
 * ## What it does instead
 *
 * Takes the built `index.html` and writes a copy per route with that route's
 * `<title>`, description, Open Graph and Twitter tags, canonical link, and a
 * `<noscript>` heading so there is something to read if the app never boots.
 * The app itself is untouched: the same bundle loads, React mounts over the
 * static introduction, and `useDocumentHead` takes the title from there.
 *
 * The route list is not written here. It is loaded out of the app's own source
 * through Vite's SSR pipeline, so adding a lab to the registry adds its page,
 * its sitemap entry and its card with no second place to remember.
 *
 * ## What the server needs to do
 *
 * Serve `/labs/tokenization` from `labs/tokenization/index.html` when it exists, and
 * fall back to `/index.html` otherwise — which is what a static host does by
 * default, and what an SPA rewrite rule must be narrowed to allow. See
 * `docs/DEPLOY.md`.
 */

import { createServer } from "vite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { sourceIfUnchanged, writeStamp } from "./build-stamp.mjs";

// The same folder Vite just built into: `OUT_DIR` when the deploy builds
// beside the live site, `dist` otherwise.
const DIST = path.resolve(process.env.OUT_DIR ?? "dist");

const escape = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * The page's security policy, written into every page the build produces.
 *
 * The server sends no security headers of its own, so the policy travels in
 * the page as a `<meta http-equiv>`, which browsers apply the same way except
 * for `frame-ancestors` (see docs/DEPLOY.md for the header the server should
 * add). It allows exactly what the site does: its own files, the analytics
 * script and the address it reports to, a worker of its own, and the inline
 * scripts in this very page, each allowed by the hash of its own text, so
 * editing one cannot silently break it or open the door to any other.
 * `upgrade-insecure-requests` turns any http request the page makes into an
 * https one.
 */
const ANALYTICS = ["https://cloud.umami.is", "https://gateway.umami.is"];

function securityPolicy(html) {
  // Hashed as the browser hashes it: its HTML parser turns every CRLF into
  // LF before the script is checked. A checkout with Windows line endings
  // used to produce a hash no browser would match, and every page's inline
  // script was refused.
  const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
    ([, body]) =>
      `'sha256-${createHash("sha256")
        .update(body.replace(/\r\n?/g, "\n"), "utf8")
        .digest("base64")}'`,
  );
  const policy =
    [
      "default-src 'self'",
      `script-src 'self' ${ANALYTICS[0]} ${hashes.join(" ")}`.trim(),
      // React writes style attributes, and the design tokens set custom
      // properties inline; neither can carry a hash.
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      `connect-src 'self' ${ANALYTICS.join(" ")}`,
      "worker-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "upgrade-insecure-requests",
      // A closing semicolon on purpose. Some antivirus products append their
      // own directive to a page's policy without one, and on a policy ending in
      // `upgrade-insecure-requests` that turned the pair into one malformed
      // directive and a console error on every page.
    ].join("; ") + ";";
  const tags = [
    `<meta http-equiv="Content-Security-Policy" content="${escape(policy)}" />`,
    '<meta name="referrer" content="strict-origin-when-cross-origin" />',
  ];
  // Straight after the charset, so the policy is in force before any script.
  return html.replace(/(<meta charset="[^"]*" \/>)/i, `$1\n    ${tags.join("\n    ")}`);
}

/**
 * `<link rel="modulepreload">` for a lazy chunk's own code: a lab's, or the
 * home page's.
 *
 * A lab is lazy-loaded, so its chunk used to be requested only after the
 * entry bundle had downloaded, run, and routed: two round trips one after
 * the other before the lab could draw. The page already knows which lab it
 * is, so it names that lab's chunks itself and the browser fetches them
 * alongside the entry. Read from Vite's manifest, so a renamed chunk can
 * never leave a stale address behind; the entry's own chunks are already
 * preloaded by Vite and are left out.
 */
function chunkPreloads(manifest, key) {
  if (!manifest[key]) return "";
  const entry = Object.values(manifest).find((chunk) => chunk.isEntry);
  const skip = new Set([entry?.file, ...(entry?.imports ?? []).map((k) => manifest[k]?.file)]);
  const files = new Set();
  const walk = (k) => {
    const chunk = manifest[k];
    if (!chunk || files.has(chunk.file) || skip.has(chunk.file)) return;
    files.add(chunk.file);
    for (const dep of chunk.imports ?? []) walk(dep);
  };
  walk(key);
  return [...files]
    .map((file) => `    <link rel="modulepreload" crossorigin href="/${file}" />`)
    .join("\n");
}

/** What a page says in its own language before the app has loaded. */
const BOOT = {
  en: {
    loading: "Loading the interactive experiments…",
    allLabs: "All labs",
    needsScript: "Enable JavaScript to use the interactive experiments.",
  },
  tr: {
    loading: "Etkileşimli deneyler yükleniyor…",
    allLabs: "Tüm lablar",
    needsScript: "Deneyleri kullanmak için tarayıcında JavaScript’i etkinleştir.",
  },
};

/** The links that tell a search engine a page's address in each language. */
const hreflang = ({ alternates }) => [
  ["en", alternates.en],
  ["tr", alternates.tr],
  // For any other reader: the plain address, which picks the language itself.
  ["x-default", alternates.en],
];

/** The tags a route contributes, as one indented block. */
function head(route, locales) {
  const { meta } = route;
  const tags = [
    ["meta", { name: "description", content: meta.description }],
    ["link", { rel: "canonical", href: meta.url }],
    ...hreflang(meta).map(([lang, href]) => ["link", { rel: "alternate", hreflang: lang, href }]),
    ["meta", { property: "og:site_name", content: "AI Club Labs" }],
    ["meta", { property: "og:type", content: meta.type }],
    ["meta", { property: "og:title", content: meta.title }],
    ["meta", { property: "og:description", content: meta.description }],
    ["meta", { property: "og:url", content: meta.url }],
    ["meta", { property: "og:image", content: meta.image }],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],
    ["meta", { property: "og:locale", content: locales[meta.language] }],
    [
      "meta",
      { property: "og:locale:alternate", content: locales[meta.language === "tr" ? "en" : "tr"] },
    ],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:title", content: meta.title }],
    ["meta", { name: "twitter:description", content: meta.description }],
    ["meta", { name: "twitter:image", content: meta.image }],
  ];
  if (!route.indexed) tags.push(["meta", { name: "robots", content: "noindex, follow" }]);

  return tags
    .map(
      ([tag, attrs]) =>
        `    <${tag} ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${escape(v)}"`)
          .join(" ")} />`,
    )
    .join("\n");
}

/**
 * The one thing a reader gets if the bundle never arrives.
 *
 * Not an attempt at server rendering: the labs are canvases and simulations
 * and there is nothing honest to render for them without a browser. It is the
 * page's name and its sentence, which is also what a crawler that does run
 * JavaScript will find confirmed a moment later.
 */
function noscript(boot, home) {
  return `    <noscript>
      <p>${boot.needsScript}</p>
      <p><a href="${home}">${boot.allLabs}</a></p>
    </noscript>`;
}

/**
 * A page that only forwards. `replace` keeps the old address out of the
 * history, so Back does not bounce the visitor into it again; the query and
 * the hash travel with them. The meta refresh covers a browser with
 * JavaScript off, and the canonical link and `noindex` tell a search engine
 * which address is the real one.
 */
function redirectPage(to, canonical, language) {
  const target = escape(to);
  const link = `<a href="${target}">${target}</a>`;
  const [title, line] =
    language === "tr"
      ? ["Taşındı", `Bu lab'ın yeni adresi: ${link}`]
      : ["Moved", `This lab has moved to ${link}.`];
  return `<!doctype html>
<html lang="${language}">
  <head>
    <meta charset="utf-8" />
    <title>${title}</title>
    <meta name="robots" content="noindex" />
    <link rel="canonical" href="${escape(canonical)}" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <script>location.replace(${JSON.stringify(to)} + location.search + location.hash);</script>
  </head>
  <body>
    <p>${line}</p>
  </body>
</html>
`;
}

function sitemap(routes, siteUrl) {
  const entries = routes
    .filter((route) => route.indexed)
    .map((route) => {
      const lastmod = route.lastmod ? `\n    <lastmod>${route.lastmod}</lastmod>` : "";
      const priority = route.page === "/" ? "1.0" : "0.8";
      const languages = hreflang(route.meta)
        .map(
          ([lang, href]) =>
            `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${escape(href)}" />`,
        )
        .join("");
      return `  <url>
    <loc>${escape(siteUrl + route.path)}</loc>${languages}${lastmod}
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
}

const robots = (siteUrl) => `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

async function main() {
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "warn",
  });

  let routes;
  let siteUrl;
  let renamed = {};
  let locales;
  try {
    const manifest = await vite.ssrLoadModule("/src/app/routesManifest.ts");
    routes = manifest.routes;
    siteUrl = manifest.siteUrl;
    locales = (await vite.ssrLoadModule("/src/app/siteMeta.ts")).OG_LOCALE;
    renamed = (await vite.ssrLoadModule("/src/labs/renamed.ts")).RENAMED;
  } finally {
    await vite.close();
  }

  // The template's own description is the dev server's; every route writes
  // its own below, and a page with two leaves the choice to the crawler.
  const template = (await readFile(path.join(DIST, "index.html"), "utf8"))
    .replace(/\s*<meta\s+name="description"[^>]*\/>/, "")
    .replace(/<!-- static-sharing:start -->[\s\S]*?<!-- static-sharing:end -->/, "")
    .replace(/<!-- static-noscript:start -->[\s\S]*?<!-- static-noscript:end -->/, "");

  const manifestPath = path.join(DIST, ".vite", "manifest.json");
  const manifest = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, "utf8")) : {};

  // The Turkish shell dictionary's chunk, for index.html's early preload.
  const trShell = manifest["src/i18n/tr.ts"]?.file;
  const templateWithShell = trShell ? template.replace("__TR_SHELL__", `/${trShell}`) : template;

  let fallbacks = 0;
  for (const route of routes) {
    // A lab whose card has not been made yet would advertise an image that
    // 404s, and a scraper shows a broken picture rather than none. Until the
    // card exists, the lab borrows the collection's.
    const card = new URL(route.meta.image).pathname;
    if (!existsSync(path.join(DIST, card))) {
      route.meta = { ...route.meta, image: `${siteUrl}/og/home.jpg` };
      fallbacks++;
    }

    // A lab page asks for its lab's chunks, the home page for its own: both
    // are split out of the entry, and both would otherwise wait for it.
    const slug = route.page.startsWith("/labs/") ? route.page.split("/")[2] : null;
    const preloads = slug
      ? chunkPreloads(manifest, `src/labs/${slug}/index.tsx`)
      : route.page === "/"
        ? chunkPreloads(manifest, "src/pages/HomePage.tsx")
        : "";
    const { language } = route.meta;
    const boot = BOOT[language];
    const home = language === "tr" ? "/tr/" : "/";
    const withHead = securityPolicy(templateWithShell)
      .replace('<html lang="en"', `<html lang="${language}"`)
      .replace("</head>", `${head(route, locales)}${preloads ? `\n${preloads}` : ""}\n  </head>`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(route.meta.title)}</title>`)
      .replace(
        /<!-- boot:start -->[\s\S]*?<!-- boot:end -->/,
        `<main class="boot-content"><h1>${escape(route.meta.title)}</h1><p>${escape(route.meta.description)}</p><p>${boot.loading}</p><a href="${home}">${boot.allLabs}</a></main>`,
      )
      .replace("</body>", `${noscript(boot, home)}\n</body>`);

    const file =
      route.path === "/"
        ? path.join(DIST, "index.html")
        : path.join(DIST, route.path.replace(/^\//, ""), "index.html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, withHead, "utf8");
  }

  // The page for an address that has none. The server answers every unknown
  // path with this file and a real 404 status (deploy/labs-nginx.conf), so a
  // search engine stops indexing typos as pages and a link checker can see a
  // broken link. It is the app's own shell: the app boots, finds no route,
  // and shows its not-found page in the visitor's language.
  await writeFile(
    path.join(DIST, "404.html"),
    securityPolicy(templateWithShell)
      .replace(
        "</head>",
        `    <meta name="robots" content="noindex" />
  </head>`,
      )
      .replace(/<title>[\s\S]*?<\/title>/, "<title>Page not found · AI Club Labs</title>")
      .replace(
        /<!-- boot:start -->[\s\S]*?<!-- boot:end -->/,
        `<main class="boot-content"><h1>Page not found</h1><a href="/">All labs</a><noscript><p>Enable JavaScript to use the interactive experiments.</p></noscript></main>`,
      ),
    "utf8",
  );

  // Every address a lab used to have still answers, by sending the browser to
  // the new one. The server can do this better with a 301 (see DEPLOY.md);
  // this page is what makes the old links work even where it does not.
  for (const [from, to] of Object.entries(renamed)) {
    for (const language of ["en", "tr"]) {
      const root = language === "tr" ? "/tr/labs/" : "/labs/";
      const file = path.join(DIST, root, from, "index.html");
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(
        file,
        securityPolicy(redirectPage(`${root}${to}/`, `${siteUrl}${root}${to}/`, language)),
        "utf8",
      );
    }
  }

  await writeFile(path.join(DIST, "sitemap.xml"), sitemap(routes, siteUrl), "utf8");
  // Its work here is done, and the server has no reason to publish the file
  // map. The size budget still wants it, so it moves out of the shipped
  // folder into the build stamp (tools/build-stamp.mjs) rather than being
  // thrown away.
  // An edit made while the build ran leaves a stamp that is never fresh.
  if (existsSync(manifestPath)) {
    await writeStamp({ outDir: DIST, manifest, source: await sourceIfUnchanged(DIST) });
  }
  await rm(path.join(DIST, ".vite"), { recursive: true, force: true });
  await writeFile(path.join(DIST, "robots.txt"), robots(siteUrl), "utf8");

  const indexed = routes.filter((r) => r.indexed).length;
  console.log(
    `prerendered ${routes.length} routes (${indexed} indexed), ${Object.keys(renamed).length} redirects from old addresses, sitemap.xml and robots.txt → ${siteUrl}`,
  );
  if (fallbacks > 0) {
    console.log(
      `${fallbacks} route(s) have no card of their own yet and use /og/home.jpg — see docs/DEPLOY.md`,
    );
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
