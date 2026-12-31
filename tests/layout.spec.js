import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

const overlaps = (a, b) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

for (const width of [320, 390, 820, 1440]) {
  test(`TC-14 no sideways scrolling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await expect(page.locator("#contact")).toBeAttached();
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(width);
  });
}

test("TC-15 no detectable accessibility violations", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#contact")).toBeAttached();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test("TC-25 an open job card has no detectable accessibility violations", async ({ page }) => {
  await page.goto("/");
  await page
    .locator("#journey")
    .getByRole("button", { name: /^iDreamCareer/ })
    .click();
  await expect(page.locator(".job")).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include("#journey").analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test("BUG-001 the report button stays clear of the job card at 1440px", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page
    .locator("#journey")
    .getByRole("button", { name: /^iDreamCareer/ })
    .click();
  const button = await page.getByRole("button", { name: "Report a bug" }).boundingBox();
  const card = await page.locator(".job").boundingBox();
  expect(button.x).toBeGreaterThanOrEqual(card.x + card.width);
});

test("BUG-002 nothing in the menu bar covers the name at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  await expect(page.locator(".logo")).toBeVisible();
  const name = await page.locator(".logo").evaluate((e) => {
    const range = document.createRange();
    range.selectNodeContents(e);
    return range.getBoundingClientRect().toJSON();
  });
  for (const item of await page.locator(".nav-resume, .menu-btn").all()) {
    const box = await item.boundingBox();
    if (box) expect(overlaps(name, box)).toBe(false);
  }
});

for (const [width, height] of [
  [1280, 720],
  [1408, 767],
  [1440, 900],
]) {
  test(`TC-21 the whole skills board fits on a ${width} by ${height} screen`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.locator("#toolbox").evaluate((e) => e.scrollIntoView());
    const bar = await page.locator(".nav > div").boundingBox();
    const heading = await page.locator("#toolbox h2").boundingBox();
    const board = await page.locator(".kb").boundingBox();
    expect(heading.y).toBeGreaterThan(bar.y + bar.height);
    expect(board.y + board.height).toBeLessThanOrEqual(height);
  });
}

for (const [width, height] of [
  [1408, 762],
  [1280, 720],
]) {
  test(`TC-26 the work history fills one screen at ${width} by ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.locator("#journey").evaluate((e) => e.scrollIntoView());
    const panel = await page.locator(".trip").boundingBox();
    expect(panel.y + panel.height).toBeLessThanOrEqual(height);
    // With nothing open it fills the screen, and it does again once the details close.
    expect(height - (panel.y + panel.height)).toBeLessThan(50);
    const company = page.locator(".stop").first();
    await company.click();
    await expect(page.locator(".job")).toBeVisible();
    await company.click();
    expect((await page.locator(".trip").boundingBox()).height).toBeCloseTo(panel.height, 0);
  });

  test(`TC-27 open details never cover or move a company at ${width} by ${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    // If fonts swap in mid-click, Playwright scrolls to re-aim and the page looks as if it jumped.
    await page.evaluate(() => document.fonts.ready);
    await page.locator("#journey").evaluate((e) => e.scrollIntoView());
    const before = await page.evaluate(() => window.scrollY);
    // Forwards, then back again: going back is where the old map got stuck.
    const there = [...(await page.locator(".stop").all()).keys()];
    expect(there.length).toBeGreaterThan(1);
    for (const i of [...there, ...there.slice(0, -1).reverse()]) {
      const stop = page.locator(".stop").nth(i);
      await stop.locator("img").click();
      await expect(stop).toHaveAttribute("aria-expanded", "true");
      const card = await page.locator(".job").boundingBox();
      expect(card.y + card.height, `details ${i + 1} run off the screen`).toBeLessThanOrEqual(
        height,
      );
      for (const other of await page.locator(".stop").all()) {
        const box = await other.boundingBox();
        expect(box.y + box.height).toBeLessThanOrEqual(card.y + 1);
      }
    }
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
  });
}

test("TC-28 every section shares one heading size and carries its menu name", async ({ page }) => {
  await page.goto("/");
  const sizes = await page
    .locator("section h2:not(.kick)")
    .evaluateAll((all) => all.map((h) => getComputedStyle(h).fontSize));
  expect(sizes.length).toBeGreaterThan(5);
  expect(new Set(sizes).size, sizes.join(", ")).toBe(1);

  for (const link of await page.locator('.nav ul a[href^="#"]').all()) {
    const id = await link.getAttribute("href");
    const name = await link.textContent();
    const section = id === "#automation" ? page.locator(".auto") : page.locator(id);
    await expect(section.locator(".kick")).toContainText(name);
  }
});

test("TC-29 menu links land with the section label just below the menu bar", async ({ page }) => {
  await page.setViewportSize({ width: 1408, height: 762 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const bar = await page.locator(".nav > div").boundingBox();
  for (const id of ["about", "journey", "projects", "toolbox", "log", "contact"]) {
    await page.locator(`#${id}`).evaluate((e) => e.scrollIntoView());
    const label = await page.locator(`#${id} .kick`).boundingBox();
    const gap = label.y - (bar.y + bar.height);
    expect(gap, id).toBeGreaterThan(20);
    expect(gap, id).toBeLessThan(90);
  }
});

for (const [width, height] of [
  [320, 640],
  [390, 844],
  [820, 1180],
]) {
  test(`BUG-004 every loose bug is fully on screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    for (const bug of await page.locator("button.bug").all()) {
      const box = await bug.boundingBox();
      const name = await bug.getAttribute("aria-label");
      expect(box.x, name).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, name).toBeLessThanOrEqual(width);
    }
  });

  test(`BUG-005 the open menu lines up with the menu bar at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    const bar = await page.locator(".nav > div").boundingBox();
    const menu = await page.locator("#nav-links").boundingBox();
    expect(Math.abs(menu.x - bar.x)).toBeLessThan(1);
    expect(Math.abs(menu.width - bar.width)).toBeLessThan(1);
  });
}

for (const [width, height] of [
  [1000, 900],
  [1000, 940],
  [1408, 762],
  [1440, 900],
  [1920, 940],
]) {
  test(`BUG-006 no lab slides under the next one unread at ${width} by ${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.getByRole("button", { name: "Run the tests" }).click();
    await expect(page.locator(".out")).toContainText("6 of 6 passed");
    // A lab that sticks to the top has to fit below the menu bar, or its end is never seen.
    const hidden = await page.locator(".room").evaluateAll((rooms) =>
      rooms
        .filter((room) => getComputedStyle(room).position === "sticky")
        .map((room) => room.offsetHeight + parseFloat(getComputedStyle(room).top) - innerHeight),
    );
    for (const px of hidden) expect(px).toBeLessThanOrEqual(0);
  });
}

for (const [width, height] of [
  [1100, 700],
  [1280, 720],
  [1408, 762],
]) {
  test(`BUG-007 the whole bug log fits on a ${width} by ${height} screen`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.locator("#log").evaluate((e) => e.scrollIntoView());
    const panel = await page.locator("#log").boundingBox();
    expect(panel.y + panel.height).toBeLessThanOrEqual(height);
  });
}

for (const [width, height] of [
  [1280, 720],
  [1408, 762],
  [1440, 900],
]) {
  test(`BUG-008 the whole case study fits on a ${width} by ${height} screen`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.locator("#projects").evaluate((e) => e.scrollIntoView());
    const card = await page.locator(".feat").boundingBox();
    expect(card.y + card.height).toBeLessThanOrEqual(height);
  });
}

for (const [width, height] of [
  [1280, 720],
  [1366, 768],
  [1408, 762],
  [1440, 900],
]) {
  test(`TC-35 all the results fit on a ${width} by ${height} screen`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const title = await page.locator(".results-title").boundingBox();
    const panel = await page.locator(".test-run").boundingBox();
    const bar = await page.locator(".nav > div").boundingBox();
    expect(panel.y + panel.height - title.y).toBeLessThanOrEqual(height - bar.y - bar.height);
  });
}
