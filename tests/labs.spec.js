import { test, expect } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/"));

test("TC-11 the in-page checks all pass", async ({ page }) => {
  await page.getByRole("button", { name: "Run the tests" }).click();
  await expect(page.locator(".auto .out")).toContainText("6 of 6 passed");
});

test("TC-12 the API station shows each status with passing assertions", async ({ page }) => {
  const station = page.locator(".apir");
  for (const [request, status] of [
    ["GET /profile", 200],
    ["GET /skills?area=API", 200],
    ["GET /bugs/9999", 404],
    ["POST /team/members", 201],
  ]) {
    await station.getByRole("button", { name: request }).click();
    await expect(station.locator(".stat")).toContainText(`Status ${status}`);
    await expect(station.locator(".stat .pass")).toHaveCount(2);
    await expect(station.locator(".stat .fail")).toHaveCount(0);
  }
});

test("TC-13 the database lab says that no database is running (BUG-003)", async ({ page }) => {
  await expect(page.locator(".dbr")).toContainText("no database runs behind this page");
});
