import { test, expect } from "@playwright/test";

test("the portfolio holds up", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 }))
    .toHaveText("Hey, I'm Harshit!");

  // no menu link leads nowhere
  const links = page.locator("nav a[href^='#']");
  await expect(links).not.toHaveCount(0);
  for (const link of await links.all()) {
    const id = await link.getAttribute("href");
    await expect(page.locator(id)).toBeAttached();
  }
});
