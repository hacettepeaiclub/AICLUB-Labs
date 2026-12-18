import { test, expect } from "@playwright/test";
for (const width of [390, 1440])
  test(`calculator learning flow ${width}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => localStorage.setItem("aiclub-labs-language", "tr"));
    await page.goto("/calculator");
    if (width === 390) {
      const menu = page.locator("header details");
      await menu.locator("summary").click();
      await menu.getByRole("link", { name: "Hesap makinesi", exact: true }).click();
      await expect(menu).not.toHaveAttribute("open", "");
    }
    await page.getByText("Serbest kullanım", { exact: true }).click();
    await page.locator('button[data-key="2"]').click();
    await page.keyboard.type("+3");
    await page.keyboard.press("Enter");
    await expect(page.locator(".calc-screen")).toContainText("5");
    await page.getByText("Ders", { exact: true }).click();
    await page.getByRole("button", { name: "Göster", exact: true }).click();
    // A finished lesson offers the next one, and nothing else.
    await page.getByRole("button", { name: /^Sonraki ders/ }).click();
    await expect(page.locator(".calc-step[data-state='now']")).toHaveCount(1);
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({
      path: testInfo.outputPath("dark.png"),
      fullPage: true,
    });
    await page.getByRole("button", { name: "Açık", exact: true }).click();
    await page.screenshot({
      path: testInfo.outputPath("light.png"),
      fullPage: true,
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
