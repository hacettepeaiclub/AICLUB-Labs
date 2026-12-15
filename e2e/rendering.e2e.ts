import { expect, test, type Page } from "@playwright/test";

/** The site's background: a still on every page, and a video over it at home. */
const VIDEO = /\/assets\/terminal-[^/]+\.webm/;

async function open(page: Page, theme: "dark" | "light", path = "/") {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript((theme) => {
    localStorage.setItem("aiclub-labs-language", "en");
    localStorage.setItem("aiclub-labs-theme", theme);
  }, theme);
  await page.route("**/cloud.umami.is/**", (r) => r.abort());
  await page.goto(path);
}

const video = (page: Page) => page.locator(".ambient-terminal video");
const still = (page: Page) => page.locator(".ambient-terminal img");

for (const theme of ["dark", "light"] as const)
  for (const [shape, viewport] of [
    ["landscape", { width: 1280, height: 720 }],
    ["portrait", { width: 390, height: 844 }],
  ] as const)
    test(`home plays the ${theme} ${shape} background`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await open(page, theme);
      await expect(video(page)).toBeVisible();
      await expect(video(page)).toHaveAttribute("src", new RegExp(`terminal-${theme}-${shape}-`));
      await expect
        .poll(() => video(page).evaluate((v: HTMLVideoElement) => v.currentTime))
        .toBeGreaterThan(0.2);
      expect(await video(page).evaluate((v: HTMLVideoElement) => v.muted && v.loop)).toBe(true);
    });

test("the background follows the motion preference", async ({ page }) => {
  await open(page, "dark");
  await expect(video(page)).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(video(page)).toHaveCount(0);
  await expect(still(page)).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(video(page)).toBeVisible();
});

test("the still stays when the video cannot play", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route(VIDEO, (r) => r.abort());
  await open(page, "dark");
  await expect(video(page)).toHaveCount(1);
  await expect(video(page)).toBeHidden();
  await expect(still(page)).toBeVisible();
  expect(errors).toEqual([]);
});

test("a lab keeps the still and never asks for the video", async ({ page }) => {
  const videos: string[] = [];
  page.on("request", (r) => {
    if (VIDEO.test(r.url())) videos.push(r.url());
  });
  await open(page, "dark", "/labs/jepa/");
  await expect(still(page)).toHaveJSProperty("complete", true);
  await page.waitForTimeout(500);
  await expect(video(page)).toHaveCount(0);
  expect(videos).toEqual([]);
});
