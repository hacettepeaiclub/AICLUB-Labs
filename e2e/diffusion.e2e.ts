import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const open = async (page: Page, language: "en" | "tr") => {
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.addInitScript(
    (language) => localStorage.setItem("aiclub-labs-language", language),
    language,
  );
  await page.goto(`${language === "tr" ? "/tr" : ""}/labs/diffusion/`);
};
const stage = (page: Page, index: number) => page.locator("[data-stage]").nth(index);
const figures = (page: Page, index: number) =>
  stage(page, index).locator('[data-stage-part="figures"]');

test("the model still knows the ring at 45 steps of noise, and not at 60", async ({ page }) => {
  await open(page, "en");
  const noise = stage(page, 0);
  await noise.getByRole("slider").fill("45");
  await expect(figures(page, 0)).toContainText("Ring, 100%");
  await noise.getByRole("slider").fill("60");
  await expect(figures(page, 0)).toContainText("0.01%");
  await expect(figures(page, 0)).not.toContainText("100%");
  await expect(noise.getByRole("list", { name: "How likely each shape is" })).toContainText(
    /Ring2\d%/,
  );
});

test("one step stays undecided, sixty steps settle on one shape", async ({ page }) => {
  await open(page, "en");
  const steps = stage(page, 1);
  const run = steps.getByRole("button", { name: "Run all steps" });
  await run.click();
  await expect(figures(page, 1)).toContainText(/Steps left0.*33%.*Cross/s);
  await expect(run).toBeDisabled();
  // Choosing another number of steps starts again from the same noise.
  await steps.getByRole("slider").fill("6");
  await expect(figures(page, 1)).toContainText("Steps left60");
  await run.click();
  await expect(figures(page, 1)).toContainText(/Steps left0.*100%.*Cross/s, { timeout: 15_000 });
  await steps.getByRole("button", { name: "Back to the noise" }).click();
  await expect(figures(page, 1)).toContainText("Steps left60");
});

test("a shape the model does not know does not come back", async ({ page }) => {
  await open(page, "en");
  const known = stage(page, 2);
  await expect(figures(page, 2)).toContainText("Ring");
  await known.getByRole("checkbox", { name: "Ring" }).uncheck();
  await expect(figures(page, 2)).toContainText("Diamond");
  await known.getByRole("slider").fill("5");
  await expect(figures(page, 2)).toContainText("Diamond");
  // The last known shape cannot be taken away.
  await known.getByRole("checkbox", { name: "Cross" }).uncheck();
  await known.getByRole("checkbox", { name: "Diamond" }).uncheck();
  await expect(known.getByRole("checkbox", { name: "Bars" })).toBeDisabled();
  await expect(figures(page, 2)).toContainText("Bars");
});

test("the share of rings in the data sets the share in the results", async ({ page }) => {
  await open(page, "tr");
  const many = stage(page, 3);
  await expect(figures(page, 3)).toContainText("12/40");
  await many.getByRole("slider").fill("75");
  await expect(figures(page, 3)).toContainText(/31\/40.*30/s);
  await many.getByRole("slider").fill("25");
  await many.getByText("2", { exact: true }).click();
  const counts = await many
    .getByRole("list", { name: "Her şekilden kaç sonuç çıktığı" })
    .innerText();
  const [ring, cross, diamond, bars] = [...counts.matchAll(/: (\d+)/g)].map((m) => Number(m[1]));
  expect(ring! + diamond!).toBeGreaterThan(3 * (cross! + bars!));
});

// accessibility.e2e.ts scans every lab in English.
test("the Turkish lab has no accessibility violations", async ({ page }) => {
  await open(page, "tr");
  await expect(stage(page, 3)).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
});
