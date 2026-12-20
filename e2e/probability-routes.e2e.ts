import { expect, test } from "@playwright/test";
import copy from "../src/i18n/labs/en/probability";

test("a route to an optional section opens it", async ({ page }) => {
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.goto("/labs/probability/");
  const pascal = page.locator("details#prob-pascal");
  await expect(pascal).not.toHaveAttribute("open");
  await page.getByRole("link", { name: copy.routes.repeats }).click();
  await expect(pascal).toHaveAttribute("open", "");
  await expect(page).toHaveURL(/#prob-pascal$/);
  await expect(pascal.getByText(copy.bridge)).toBeVisible();
});
