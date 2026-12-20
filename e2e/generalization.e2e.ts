import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const open = async (page: Page, language: "en" | "tr") => {
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.addInitScript(
    (language) => localStorage.setItem("aiclub-labs-language", language),
    language,
  );
  await page.goto(`${language === "tr" ? "/tr" : ""}/labs/generalization/`);
};
const stage = (page: Page, index: number) => page.locator("[data-stage]").nth(index);
const figures = (page: Page, index: number) =>
  stage(page, index).locator('[data-stage-part="figures"]');

// The first section's own rules are held by journey.e2e.ts.
test("new points prefer a middle k, and the training score does not say which", async ({
  page,
}) => {
  await open(page, "en");
  const k = stage(page, 1).getByRole("slider");
  await expect(figures(page, 1)).toHaveText(/100%.*73%.*highest: 79%, at k = 9/s);
  await k.fill("9");
  await expect(figures(page, 1)).toHaveText(/79%.*79%/s);
  await k.fill("95");
  await expect(figures(page, 1)).toHaveText(/60%.*59%/s);
});

test("more data lifts k = 15 past k = 1", async ({ page }) => {
  await open(page, "en");
  await page.locator("details.lab-deeper > summary").click();
  const data = stage(page, 2);
  await data.getByRole("slider").fill("6");
  await expect(figures(page, 2)).toContainText("73%");
  await data.getByText("k = 15", { exact: true }).click();
  await expect(figures(page, 2)).toContainText("83%");
});

test("the five parts are added up only after each has had its turn", async ({ page }) => {
  await open(page, "en");
  const folds = stage(page, 3);
  const scores = folds.locator("ol li");
  await expect(scores).toHaveText([
    "Part 1: 3/8",
    "Part 2: —",
    "Part 3: —",
    "Part 4: —",
    "Part 5: —",
  ]);
  for (let turn = 0; turn < 4; turn++) {
    await expect(figures(page, 3)).not.toContainText("26/40");
    await folds.getByRole("button", { name: "Hold out the next part" }).click();
  }
  await expect(scores.last()).toHaveText("Part 5: 5/8");
  await expect(figures(page, 3)).toContainText("26/40");
});

test("the best of a thousand guessers falls back to a half", async ({ page }) => {
  await open(page, "tr");
  const guess = stage(page, 4);
  await guess.getByRole("slider").fill("9");
  await expect(figures(page, 4)).toContainText("17/20; beklenen: yaklaşık 16,9");
  const test = guess.getByRole("button", { name: "En iyisini 200 yeni noktada test et" });
  await test.click();
  await expect(test).toBeDisabled();
  await expect(figures(page, 4)).toContainText("/200");
  // A different crowd is a different choice, so its test starts over.
  await guess.getByRole("slider").fill("3");
  await expect(test).toBeEnabled();
});

// accessibility.e2e.ts scans every lab in English, with its optional section closed.
test("the Turkish lab has no accessibility violations, optional section included", async ({
  page,
}) => {
  await open(page, "tr");
  await page.locator("details.lab-deeper > summary").click();
  await expect(stage(page, 2)).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
});
