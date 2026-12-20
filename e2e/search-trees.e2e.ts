import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const open = async (page: Page, language: "en" | "tr") => {
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.addInitScript(
    (language) => localStorage.setItem("aiclub-labs-language", language),
    language,
  );
  await page.goto(`${language === "tr" ? "/tr" : ""}/labs/search-trees/`);
};
const stage = (page: Page, index: number) => page.locator("[data-stage]").nth(index);
const figures = (page: Page, index: number) =>
  stage(page, index).locator('[data-stage-part="figures"]');

test("the search path follows the slider, and a missing number can be added where it ended", async ({
  page,
}) => {
  await open(page, "en");
  const find = stage(page, 0);
  const steps = find.locator("ol li");
  await expect(steps).toHaveText([
    "66 > 52: go right",
    "66 < 74: go left",
    "66 > 61: go right",
    "66 = 66: found",
  ]);
  const add = find.getByRole("button", { name: "Add this number" });
  await expect(find.getByRole("button", { name: "Already in the tree" })).toBeDisabled();
  await find.getByRole("slider", { name: "Number to find" }).fill("40");
  await expect(steps.last()).toHaveText("40 > 38: nothing on the right");
  await add.click();
  await expect(steps.last()).toHaveText("40 = 40: found");
  await find.getByRole("button", { name: "Back to the first tree" }).click();
  await expect(steps.last()).toHaveText("40 > 38: nothing on the right");
});

test("a press on the tree picks the nearest number", async ({ page }) => {
  await open(page, "en");
  const root = stage(page, 0).locator("svg text", { hasText: /^52$/ });
  await root.scrollIntoViewIfNeeded();
  const box = (await root.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2 + 6, box.y - 6);
  await expect(stage(page, 0).getByRole("slider")).toHaveValue("52");
});

test("the same numbers make a list or a low tree, by order of arrival", async ({ page }) => {
  await open(page, "tr");
  const order = stage(page, 1);
  await order.getByText("Küçükten büyüğe", { exact: true }).click();
  await expect(figures(page, 1)).toHaveText(/15.*8,0/s);
  await order.getByText("Önce ortadaki", { exact: true }).click();
  await expect(figures(page, 1)).toHaveText(/4.*3,3/s);
});

test("four rotations bring the line of seven to height 3, by keyboard", async ({ page }) => {
  await open(page, "en");
  const turn = stage(page, 3);
  await expect(turn.getByRole("button", { name: "1, the root" })).toBeVisible();
  for (const name of [
    "Lift 2 into the place of 1",
    "Lift 4 into the place of 3",
    "Lift 6 into the place of 5",
    "Lift 4 into the place of 2",
  ])
    await turn.getByRole("button", { name }).press("Enter");
  await expect(turn.locator('[data-stage-part="readout"]')).toContainText(
    "left to right: 1 2 3 4 5 6 7",
  );
  await expect(turn.locator('[data-stage-part="readout"]')).toContainText(
    "Height 3. Seven numbers do not fit in a lower tree. It cannot be done in fewer rotations.",
  );
});

test("the AVL tree stays low while the plain tree grows with every sorted number", async ({
  page,
}) => {
  await open(page, "en");
  const balance = stage(page, 4);
  await balance.getByRole("button", { name: "Add the next number" }).click();
  await expect(balance.locator('[data-stage-part="viewport"]')).toContainText(
    "Added: 7. The sides of 5 differed by 2. Rotations: 1.",
  );
  await balance.getByRole("slider").fill("15");
  await expect(figures(page, 4)).toHaveText(/4.*15.*11/s);
  await expect(balance.getByRole("button", { name: "All added" })).toBeDisabled();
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
