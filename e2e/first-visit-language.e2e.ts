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
    const context = await browser.newContext({ locale, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.route("**/cloud.umami.is/**", (route) => route.abort());
    await page.goto(`${baseURL}/`);
    await expect(page.getByText(lede, { exact: true })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    // A guess is not a choice, so it is not remembered as one.
    expect(await page.evaluate(() => localStorage.getItem("aiclub-labs-language"))).toBeNull();
    await context.close();
  });
}

test("English chosen on a Turkish browser stays English", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ locale: "tr-TR", reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.goto(`${baseURL}/`);
  await expect(page.getByText(tr.home.lede, { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.getByText(en.home.lede, { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText(en.home.lede, { exact: true })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await context.close();
});
