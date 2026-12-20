import { expect, test } from "@playwright/test";
import { labs } from "../src/labs/registry";

/**
 * A drawing with a fixed viewBox shrinks with the screen and takes its labels
 * with it. On a phone no label may end up too small to read, and no button
 * too low to hit (docs/GUIDELINES.md).
 */
const MIN_TEXT = 8.5;
const MIN_BUTTON = 40;

test.use({ viewport: { width: 375, height: 812 } });

for (const { meta } of labs) {
  test(`${meta.slug}: labels and buttons keep their size on a phone`, async ({ page }) => {
    await page.route("**/cloud.umami.is/**", (route) => route.abort());
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/labs/${meta.slug}/`);
    await expect(page.locator(".lab-content h2").first()).toBeAttached();
    await page.evaluate(() =>
      document
        .querySelectorAll("main details")
        .forEach((d) => ((d as HTMLDetailsElement).open = true)),
    );
    const small = () =>
      page.evaluate(
        ([minText, minButton]) => {
          const shown = (el: Element) =>
            el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
          const found: string[] = [];
          for (const el of document.querySelectorAll<SVGTextElement>("main svg text")) {
            if (!shown(el) || !el.textContent?.trim()) continue;
            const px = parseFloat(getComputedStyle(el).fontSize) * (el.getScreenCTM()?.a ?? 1);
            if (px < minText!) found.push(`text "${el.textContent.trim()}" ${px.toFixed(1)}px`);
          }
          for (const el of document.querySelectorAll("main button, main summary, main select")) {
            const { width, height } = el.getBoundingClientRect();
            // A width of 1 is the screen-reader-only style.
            if (shown(el) && width > 1 && height < minButton!)
              found.push(`button "${el.textContent?.trim().slice(0, 30)}" ${height.toFixed(0)}px`);
          }
          return found;
        },
        [MIN_TEXT, MIN_BUTTON],
      );
    // Drawings take their width from the page a moment after they appear.
    await expect.poll(small, { timeout: 8_000 }).toEqual([]);
  });
}
