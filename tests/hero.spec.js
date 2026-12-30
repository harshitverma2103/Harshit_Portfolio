import { test, expect } from "@playwright/test";
import { navLinks, profile } from "../src/data/profile.js";

test("TC-17 the menu marks the section on screen", async ({ page }) => {
  await page.goto("/");
  for (const { id } of navLinks) {
    await page.evaluate((id) => document.getElementById(id).scrollIntoView(), id);
    await expect(page.locator("nav a.on")).toHaveAttribute("href", `#${id}`);
  }
});

for (const width of [390, 820, 1440]) {
  test(`TC-19 the menu bar offers the resume at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    if (width === 390) await page.getByRole("button", { name: "Menu" }).click();
    const link = page.locator("nav").getByRole("link", { name: "Resume" });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", profile.resumeUrl);
  });
}

for (const [width, layout] of [
  [1440, "columns"],
  [1024, "columns"],
  [820, "pair"],
  [390, "stacked"],
]) {
  test(`TC-18 the hero is laid out as ${layout} at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const intro = await page.locator(".hero .role").boundingBox();
    const stack = await page.locator(".hero .stack").boundingBox();
    const robot = await page.locator(".stage").boundingBox();
    const middle = robot.x + robot.width / 2;
    if (layout === "stacked") {
      expect(stack.y).toBeGreaterThan(intro.y + intro.height);
    } else {
      expect(intro.x + intro.width).toBeLessThan(middle);
      expect(stack.x).toBeGreaterThan(middle);
    }
    // Only on desktop does the robot share a row with the text.
    expect(robot.y < stack.y).toBe(layout === "columns");
  });
}

test("TC-20 every menu link can be reached on a phone held sideways", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  const last = page.locator("nav li a:visible").last();
  await last.evaluate((e) => e.scrollIntoView({ block: "nearest" }));
  await expect(last).toBeInViewport({ ratio: 1 });
});
