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
  [1440, "side by side"],
  [1024, "side by side"],
  [820, "side by side"],
  [390, "stacked"],
]) {
  test(`TC-18 the hero is laid out ${layout} at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const box = (selector) => page.locator(selector).boundingBox();
    const robot = await box(".stage");
    const button = await box(".hero .btn");
    if (layout === "stacked") {
      expect(robot.y).toBeGreaterThan(button.y + button.height);
    } else {
      // The robot shares the text's rows, and stands to the right of all of it.
      expect(robot.y).toBeLessThan(button.y);
      for (const part of [".role", ".exp", ".stack", ".hero .btn"]) {
        const text = await box(part);
        expect(text.x + text.width, part).toBeLessThan(robot.x + robot.width / 2);
      }
    }
    // The loose bug can be caught without getting in the way of the About Me button.
    const bug = await box(".hero .bug");
    expect(bug.x).toBeGreaterThanOrEqual(0);
    expect(bug.x + bug.width).toBeLessThanOrEqual(width);
    const apart = bug.x >= button.x + button.width || bug.y >= button.y + button.height;
    expect(apart).toBe(true);
  });
}

test("TC-32 the hero button leads to About me", async ({ page }) => {
  await page.goto("/");
  await page.locator("#home").getByRole("link", { name: "About Me" }).click();
  await expect(page.locator("#about h2")).toBeInViewport();
});

test("TC-33 the resume button sinks when pointed at", async ({ page, isMobile }) => {
  test.skip(isMobile, "no pointer to hover with");
  await page.goto("/");
  const button = page.locator(".nav-resume");
  const rest = (await button.boundingBox()).y;
  await button.hover();
  await expect.poll(async () => (await button.boundingBox()).y).toBeGreaterThan(rest);
});

test("TC-20 every menu link can be reached on a phone held sideways", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  const last = page.locator("nav li a:visible").last();
  await last.evaluate((e) => e.scrollIntoView({ block: "nearest" }));
  await expect(last).toBeInViewport({ ratio: 1 });
});

for (const [width, height] of [
  [1000, 700],
  [1280, 600],
  [1280, 720],
  [1408, 762],
  [1920, 1080],
]) {
  test(`TC-31 the first screen makes the whole case at ${width} by ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const box = (selector) => page.locator(selector).boundingBox();
    const proof = await box(".proof");
    expect(proof.y + proof.height).toBeLessThanOrEqual(height);
    await expect(page.locator(".proof li")).toHaveCount(profile.proof.length);

    // Top to bottom, each part starts after the one before it ends.
    let floor = (await box(".nav > div")).y + (await box(".nav > div")).height;
    for (const part of [".avail", ".hero h1", ".role", ".exp", ".stack", ".hero .btn"]) {
      const { y, height: tall } = await box(part);
      expect(y, part).toBeGreaterThanOrEqual(floor);
      floor = y + tall;
    }
    expect(floor).toBeLessThanOrEqual(proof.y);
  });
}
