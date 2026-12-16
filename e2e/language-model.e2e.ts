import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const open = async (page: Page, language: "en" | "tr") => {
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.addInitScript(
    (language) => localStorage.setItem("aiclub-labs-language", language),
    language,
  );
  await page.goto(`${language === "tr" ? "/tr" : ""}/labs/language-model/`);
};
const stage = (page: Page, index: number) => page.locator("[data-stage]").nth(index);

test("a sentence is written by pressing words, and told apart from a copy", async ({ page }) => {
  await open(page, "en");
  const write = stage(page, 0);
  for (const word of ["cat", "sat", "on", "the", "wall", ". (full stop)"]) {
    await write
      .getByRole("button", { name: new RegExp(`^${word.replace(/[.()]/g, "\\$&")}`) })
      .click();
  }
  await expect(write).toContainText("the cat sat on the wall.");
  await expect(write).toContainText("word for word");

  // One step back and another way on: joined from two sentences it has read.
  await write.getByRole("button", { name: "New sentence" }).click();
  for (const word of ["bird", "sat", "on", "the", "chair", ". (full stop)"]) {
    await write
      .getByRole("button", { name: new RegExp(`^${word.replace(/[.()]/g, "\\$&")}`) })
      .click();
  }
  await expect(write).toContainText("nowhere in the model's text");
});

test("words that never stand together make the model look at fewer", async ({ page }) => {
  await open(page, "tr");
  const count = stage(page, 1);
  await count.getByText("son 3", { exact: true }).click();
  await expect(count).toContainText("Model son 3 kelimeye bakıyor.");
  await count.getByText("fare bahçede bir", { exact: true }).last().click();
  await expect(count).toContainText("Model bu yüzden son 2 kelimeye bakıyor.");
});

test("a low temperature writes nearly the same sentence every time", async ({ page }) => {
  await open(page, "tr");
  const heat = stage(page, 2);
  const different = async () => {
    const texts = await heat.locator("ol li > span:last-child").allInnerTexts();
    expect(texts).toHaveLength(8);
    return new Set(texts).size;
  };
  await expect(heat.locator("ol li")).toHaveCount(8);
  expect(await different()).toBeGreaterThanOrEqual(6);
  await heat.getByRole("slider").press("Home");
  await expect.poll(different).toBeLessThanOrEqual(2);
});

// accessibility.e2e.ts scans every lab in English; the Turkish model is another text.
test("the Turkish lab has no accessibility violations", async ({ page }) => {
  await open(page, "tr");
  await expect(stage(page, 2)).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
});
