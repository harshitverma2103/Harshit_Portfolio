import { test, expect } from "@playwright/test";

// Drawing the 3D scene takes most of the CPU, so these run alone, after everything else.
test.describe.configure({ mode: "serial", timeout: 60_000 });
test.use({ contextOptions: { reducedMotion: "no-preference" } });

test("TC-16 the 3D scene replaces the picture on desktop", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".stage")).toHaveClass(/\bon\b/, { timeout: 40_000 });
  await expect(page.locator(".stage canvas")).toBeVisible();
});

test("TC-16 phones keep the picture", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".stage > img")).toBeVisible();
  await page.waitForLoadState("networkidle");
  await expect(page.locator(".stage canvas")).toHaveCount(0);
});
