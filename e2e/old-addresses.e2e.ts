import { expect, test } from "@playwright/test";
import { RENAMED } from "../src/labs/renamed";

// The build writes a forwarding page at every old address, in both languages.
for (const [old, next] of Object.entries(RENAMED)) {
  test(`/labs/${old}/ leads to ${next} in both languages`, async ({ page, request }) => {
    await page.route("**/cloud.umami.is/**", (route) => route.abort());
    for (const root of ["/labs/", "/tr/labs/"]) {
      // The page itself forwards: it does not lean on the server's fallback.
      const served = await (await request.get(`${root}${old}/`)).text();
      expect(served).toContain(`content="0; url=${root}${next}/"`);
      await page.goto(`${root}${old}/?from=old`);
      await expect(page).toHaveURL(`${root}${next}/?from=old`);
      await expect(page.locator("h1")).toBeVisible();
    }
  });
}
