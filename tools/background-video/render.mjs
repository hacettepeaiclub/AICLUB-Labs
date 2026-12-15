/**
 * Renders the site's background: a looping video of the terminal, and the
 * still it starts from, for each theme and screen shape.
 *
 *     npm install --no-save mediabunny
 *     node tools/background-video/render.mjs [--only dark-landscape] [--seconds 16]
 *
 * The site used to run this shader live. It filled every pixel on every frame
 * for as long as the page was open, and without a GPU that blocked the main
 * thread for minutes, so the site plays a recording instead.
 *
 * Time is driven by hand, one frame at a time, so a slow machine renders the
 * same video as a fast one. The glitch is the shader's own click effect,
 * fired at fixed moments. The end fades into the start, so the loop has no
 * seam. Output goes to `src/assets/background/`.
 */

/* global window, document, VideoEncoder, VideoFrame, OffscreenCanvas, PointerEvent, createImageBitmap */

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "src/assets/background");

const FPS = 30;
/** Seconds of the end that fade into the start. */
const FADE = 1;
/**
 * Seconds the start then plays at full strength before the loop closes. A
 * fade costs the encoder more bits than it has, so it ends soft; without this
 * the picture snapped back into focus at every loop.
 */
const SETTLE = 0.7;
/** Let the cells' afterglow settle before the first recorded frame. */
const WARM_UP = 3;
/** When the picture tears, as a share of the loop, and where. */
const GLITCHES = [
  { at: 0.28, x: 0.72, y: 0.4 },
  { at: 0.7, x: 0.35, y: 0.62 },
  { at: 0.73, x: 0.8, y: 0.3 },
];

const VARIANTS = [
  { name: "dark-landscape", theme: "dark", width: 1920, height: 1080, bitrate: 1.8e6 },
  { name: "dark-portrait", theme: "dark", width: 720, height: 1560, bitrate: 1e6 },
  { name: "light-landscape", theme: "light", width: 1920, height: 1080, bitrate: 1.8e6 },
  { name: "light-portrait", theme: "light", width: 720, height: 1560, bitrate: 1e6 },
];
/** `--ink-950` in each theme: the page colour the terminal is drawn over. */
const PAGE = { dark: "#0a0a0f", light: "#f7f8fb" };

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const at = args.indexOf(name);
  return at >= 0 ? args[at + 1] : fallback;
};
const seconds = Number(option("--seconds", 16));
const only = option("--only", null);
const scale = Number(option("--bitrate-scale", 1));

const server = await createServer({
  root: ROOT,
  logLevel: "error",
  server: { port: 0, hmr: false },
});
await server.listen();
const origin = server.resolvedUrls.local[0].replace(/\/$/, "");
const browser = await chromium.launch();

try {
  await mkdir(OUT, { recursive: true });
  for (const v of VARIANTS) {
    if (only && v.name !== only) continue;
    const page = await browser.newPage({ viewport: { width: v.width, height: v.height } });
    page.on("pageerror", (error) => console.error(v.name, error.message));
    // The shader asks for frames as usual; only `__tick` hands them out.
    await page.addInitScript(() => {
      let queue = [];
      window.requestAnimationFrame = (callback) => queue.push(callback);
      window.cancelAnimationFrame = () => {
        queue = [];
      };
      window.__tick = (now) => {
        const due = queue;
        queue = [];
        for (const callback of due) callback(now);
      };
    });
    await page.goto(`${origin}/tools/background-video/index.html?theme=${v.theme}`);
    await page.waitForFunction(() => {
      const canvas = document.querySelector(".faulty-terminal-canvas");
      return canvas?.style.visibility === "visible" && canvas.width > 300;
    });
    await page.waitForTimeout(1500); // the mark's image

    const started = Date.now();
    const result = await page.evaluate(
      async ({ v, seconds, scale, FPS, FADE, WARM_UP, GLITCHES, SETTLE, background }) => {
        const { BufferTarget, EncodedPacket, EncodedVideoPacketSource, Output, WebMOutputFormat } =
          await import("/node_modules/mediabunny/dist/bundles/mediabunny.mjs");
        const source = document.querySelector(".faulty-terminal-canvas");
        const sheet = new OffscreenCanvas(v.width, v.height);
        const ink = sheet.getContext("2d");
        const loop = Math.round(seconds * FPS);
        const fade = Math.round(FADE * FPS);
        const lead = fade + Math.round(SETTLE * FPS);
        const glitches = GLITCHES.map((g) => ({ ...g, frame: Math.round(lead + g.at * loop) }));
        let now = 1000;
        const tick = () => window.__tick((now += 1000 / FPS));
        for (let i = 0; i < WARM_UP * FPS; i++) tick();

        const output = new Output({ format: new WebMOutputFormat(), target: new BufferTarget() });
        const track = new EncodedVideoPacketSource("vp9");
        output.addVideoTrack(track, { frameRate: FPS });
        await output.start();
        let failed = null;
        let writing = Promise.resolve();
        const encoder = new VideoEncoder({
          output: (chunk, meta) => {
            writing = writing.then(() => track.add(EncodedPacket.fromEncodedChunk(chunk), meta));
          },
          error: (error) => (failed = error),
        });
        encoder.configure({
          codec: "vp09.00.40.08",
          width: v.width,
          height: v.height,
          framerate: FPS,
          bitrate: v.bitrate * scale,
          bitrateMode: "variable",
          latencyMode: "quality",
        });

        // The first `lead` frames are only kept, to be faded back in at the
        // end; the video itself runs from `lead` to `loop + lead`.
        const opening = [];
        let poster = "";
        for (let i = 0; i < loop + lead; i++) {
          for (const g of glitches)
            if (g.frame === i)
              window.dispatchEvent(
                new PointerEvent("pointerdown", {
                  clientX: g.x * v.width,
                  clientY: g.y * v.height,
                }),
              );
          tick();
          ink.globalAlpha = 1;
          ink.fillStyle = background;
          ink.fillRect(0, 0, v.width, v.height);
          ink.drawImage(source, 0, 0);
          if (i < lead) {
            opening.push(await createImageBitmap(sheet));
            continue;
          }
          if (i >= loop) {
            ink.globalAlpha = Math.min(1, (i - loop + 1) / (fade + 1));
            ink.drawImage(opening[i - loop], 0, 0);
          }
          if (i === lead) {
            const still = await sheet.convertToBlob({ type: "image/webp", quality: 0.72 });
            poster = btoa(
              Array.from(new Uint8Array(await still.arrayBuffer()), (b) =>
                String.fromCharCode(b),
              ).join(""),
            );
          }
          const n = i - lead;
          const frame = new VideoFrame(sheet, {
            timestamp: Math.round((n * 1e6) / FPS),
            duration: Math.round(1e6 / FPS),
          });
          encoder.encode(frame, { keyFrame: n === 0 });
          frame.close();
          while (encoder.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 5));
          if (failed) throw failed;
        }
        await encoder.flush();
        await writing;
        await output.finalize();
        const bytes = new Uint8Array(output.target.buffer);
        let video = "";
        for (let i = 0; i < bytes.length; i += 32768)
          video += String.fromCharCode(...bytes.subarray(i, i + 32768));
        return { video: btoa(video), poster };
      },
      { v, seconds, scale, FPS, FADE, SETTLE, WARM_UP, GLITCHES, background: PAGE[v.theme] },
    );
    const video = Buffer.from(result.video, "base64");
    const poster = Buffer.from(result.poster, "base64");
    await writeFile(path.join(OUT, `terminal-${v.name}.webm`), video);
    await writeFile(path.join(OUT, `terminal-${v.name}.webp`), poster);
    const kb = (buffer) => `${Math.round(buffer.length / 1024)} KB`;
    console.log(
      `${v.name}: video ${kb(video)}, still ${kb(poster)}, ${Math.round((Date.now() - started) / 1000)} s`,
    );
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
