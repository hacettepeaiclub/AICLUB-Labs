import { expect, test } from "@playwright/test";
import { en } from "../src/i18n/en";
import { tr } from "../src/i18n/tr";

/**
 * A first visit opens in the browser's language; a choice made in the
 * switcher outlives it.
 */
for (const { locale, language, lede } of [
  { locale: "tr-TR", language: "tr", lede: tr.home.lede },
  { locale: "en-GB", language: "en", lede: en.home.lede },
  { locale: "de-DE", language: "en", lede: en.home.lede },
]) {
  test(`a first visit from a ${locale} browser opens in ${language}`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({ baseURL, locale, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.route("**/cloud.umami.is/**", (route) => route.abort());
    await page.goto("/");
    await expect(page.getByText(lede, { exact: true })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await expect(page).toHaveURL(language === "tr" ? "/tr/" : "/");
    // A guess is not a choice, so it is not remembered as one.
    expect(await page.evaluate(() => localStorage.getItem("aiclub-labs-language"))).toBeNull();
    await context.close();
  });
}

test("English chosen on a Turkish browser stays English", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, locale: "tr-TR", reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.goto("/");
  await expect(page.getByText(tr.home.lede, { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByText(en.home.lede, { exact: true })).toBeVisible();
  await expect(page).toHaveURL("/");
  await page.reload();
  await expect(page.getByText(en.home.lede, { exact: true })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await context.close();
});

test("a Turkish address opens in Turkish on an English browser, and its links stay there", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, locale: "en-GB", reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.goto("/tr/");
  await expect(page.getByText(tr.home.lede, { exact: true })).toBeVisible();
  await page.locator('#labs a[href="/tr/labs/pca/"]').click();
  await expect(page).toHaveURL("/tr/labs/pca/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/tr\/labs\/pca\/$/);
  await context.close();
});

test("switching language in a lab changes the address without reloading the page", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, locale: "en-GB", reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.goto("/labs/convolution/");
  await expect(page.locator("[data-lab] h2").first()).toBeVisible();
  await page.evaluate(() => document.documentElement.setAttribute("data-same-page", ""));
  await page.getByRole("button", { name: "TR", exact: true }).click();
  await expect(page).toHaveURL("/tr/labs/convolution/");
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
  await expect(page.locator("html")).toHaveAttribute("data-same-page", "");
  await context.close();
});

for (const { path, lang, said } of [
  { path: "/tr/labs/convolution/", lang: "tr", said: tr.labMeta.convolution.description },
  { path: "/labs/convolution/", lang: "en", said: en.labMeta.convolution.description },
]) {
  test(`${path} describes itself in ${lang} before any script runs`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(html).toContain(`<html lang="${lang}"`);
    expect(html).toContain(`content="${said}"`);
    expect(html).toMatch(/hreflang="en" href="[^"]*[^r]\/labs\/convolution\/"/);
    expect(html).toMatch(/hreflang="tr" href="[^"]*\/tr\/labs\/convolution\/"/);
  });
}
