import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const open = async (page: Page, language: "en" | "tr") => {
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.addInitScript(
    (language) => localStorage.setItem("aiclub-labs-language", language),
    language,
  );
  await page.goto(`${language === "tr" ? "/tr" : ""}/labs/linear-regression/`);
};
const stage = (page: Page, index: number) => page.locator("[data-stage]").nth(index);

test("raising the slope shrinks the squares, and the best line is the smallest", async ({
  page,
}) => {
  await open(page, "en");
  const fit = stage(page, 0);
  const figures = fit.locator('[data-stage-part="figures"]');
  await expect(figures).toContainText("3,867");
  await fit.getByRole("slider", { name: "Slope (b)" }).fill("5");
  await fit.getByRole("slider", { name: "Intercept (a)" }).fill("40");
  await expect(figures).toContainText("212");
  await fit.getByRole("button", { name: "Show the best line" }).click();
  await expect(figures).toContainText("210");
});

test("the student at the mean cannot turn the line; the one at the edge can", async ({ page }) => {
  await open(page, "tr");
  const pull = stage(page, 1);
  const figures = pull.locator('[data-stage-part="figures"]');
  const score = pull.getByRole("slider", { name: "Öğrencinin notu" });
  await score.fill("0");
  await expect(figures).toContainText("5,02 → 5,02");
  await pull.getByText("9 saat", { exact: true }).click();
  await score.fill("0");
  await expect(figures).toContainText("5,02 → −0,85");
});

test("the four sets share their figures", async ({ page }) => {
  await open(page, "tr");
  const quartet = stage(page, 2);
  for (const id of ["I", "II", "III", "IV"]) {
    await quartet.getByText(id, { exact: true }).click();
    const figures = quartet.locator('[data-stage-part="figures"]');
    for (const value of ["0,50", "3,00", "0,67"]) await expect(figures).toContainText(value);
  }
});

test("the dot on the error map can be dragged, and sent to the lowest point", async ({ page }) => {
  await open(page, "en");
  const map = stage(page, 4);
  const surface = map.locator("svg").first();
  await surface.scrollIntoViewIfNeeded();
  const box = (await surface.boundingBox())!;
  const slope = map.getByRole("slider", { name: "Slope (b)" });
  await expect(slope).toHaveValue("0");
  await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.4);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.4, { steps: 4 });
  await page.mouse.up();
  expect(Number(await slope.inputValue())).toBeGreaterThan(3);
  await map.getByRole("button", { name: "Go to the lowest point" }).click();
  await expect(map.locator('[data-stage-part="figures"]')).toHaveText(/210.*210/s);
});

// accessibility.e2e.ts scans every lab in English, with its optional section closed.
test("the Turkish lab has no accessibility violations, optional section included", async ({
  page,
}) => {
  await open(page, "tr");
  await page.locator("details.lab-deeper > summary").click();
  await expect(stage(page, 3)).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
});
