import { expect, test, type Page } from "@playwright/test";

const open = async (page: Page, language: "en" | "tr", visited: string[] = []) => {
  await page.route("**/cloud.umami.is/**", (route) => route.abort());
  await page.addInitScript(
    ([language, visited]) => {
      if (localStorage.getItem("aiclub-labs-language")) return;
      localStorage.setItem("aiclub-labs-language", language);
      localStorage.setItem("aiclub-labs-visited", visited);
    },
    [language, JSON.stringify(visited)] as const,
  );
  await page.goto("/");
};
const after = (page: Page) => page.locator('nav[aria-labelledby="lab-next-heading"]');

test("a path leads from its card to its end, one lab after another", async ({ page }) => {
  await open(page, "en");
  await page.getByRole("link", { name: "Start this path: How language models begin" }).click();
  await expect(page).toHaveURL(/\/labs\/tokenization\/$/);

  await expect(after(page)).toContainText("How language models begin · 2 / 4");
  await after(page).locator('a[href="/labs/word-embeddings/"]').click();
  await expect(page).toHaveURL(/\/labs\/word-embeddings\/$/);

  // A reload and a change of language are not leaving the path.
  await page.reload();
  await expect(after(page)).toContainText("How language models begin · 3 / 4");
  await page.getByRole("button", { name: "TR", exact: true }).first().click();
  await expect(after(page)).toContainText("Dil modellerinin temelleri · 3 / 4");
  await after(page).locator('a[href="/tr/labs/attention/"]').click();
  await after(page).locator('a[href="/tr/labs/language-model/"]').click();

  await expect(after(page)).toContainText("Bu yolu tamamladın.");
  await expect(
    after(page).getByRole("link", { name: "Yapay zekâya sıfırdan başla" }),
  ).toHaveAttribute("href", "/tr/labs/generalization/");
});

test("a lab opened from the list keeps the collection's own order", async ({ page }) => {
  await open(page, "en");
  await page.locator('#labs a[href="/labs/tokenization/"]').click();
  await expect(after(page).locator('a[href="/labs/linear-regression/"]')).toBeVisible();
  await expect(after(page)).not.toContainText("2 / 4");
});

test("a path goes on from the first lab not opened yet", async ({ page }) => {
  await open(page, "tr", [
    "generalization",
    "tokenization",
    "word-embeddings",
    "attention",
    "language-model",
  ]);
  const paths = page.getByRole("region", { name: "Nereden başlamalı?" });
  await expect(paths.getByText("1 / 6 açıldı")).toBeVisible();
  await expect(
    paths.getByRole("link", { name: "Yola devam et: Yapay zekâya sıfırdan başla" }),
  ).toHaveAttribute("href", "/tr/labs/multilayer-perceptrons/");
  await expect(
    paths.getByRole("link", { name: "Yeniden başla: Dil modellerinin temelleri" }),
  ).toHaveAttribute("href", "/tr/labs/tokenization/");
});
