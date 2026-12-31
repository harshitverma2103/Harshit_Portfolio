import { test, expect } from "@playwright/test";
import { navLinks, profile } from "../src/data/profile.js";
import { results } from "../src/data/results.js";

test.beforeEach(({ page }) => page.goto("/"));

test("TC-02 the hero states role, experience and notice period", async ({ page }) => {
  const hero = page.locator("#home");
  await expect(hero).toContainText(profile.role);
  await expect(hero).toContainText(profile.experience);
  await expect(hero).toContainText(profile.availability);
});

test("TC-03 sections appear in the same order as the menu", async ({ page }) => {
  const tops = [];
  for (const { id } of navLinks) {
    tops.push(await page.locator(`#${id}`).evaluate((e) => e.getBoundingClientRect().top));
  }
  expect(tops).toEqual([...tops].sort((a, b) => a - b));
});

test("TC-04 the resume and every project repository open", async ({ page, request }) => {
  const repos = await page.locator(".fw a").evaluateAll((links) => links.map((a) => a.href));
  expect(repos.length).toBeGreaterThan(0);
  for (const url of [profile.resumeUrl, ...repos]) {
    expect((await request.get(url)).status(), url).toBe(200);
  }
});

const company = (page, name) =>
  page.locator("#journey").getByRole("button", { name: new RegExp(`^${name}`) });

test("TC-22 no job card shows until a company is chosen", async ({ page }) => {
  await expect(company(page, "MiM-Essay")).toBeVisible();
  await expect(page.locator(".job")).toHaveCount(0);
});

test("TC-23 only the chosen company's card shows", async ({ page }) => {
  await company(page, "MiM-Essay").click();
  await expect(page.locator(".job")).toHaveCount(1);
  await expect(page.locator(".job")).toContainText("70+ critical defects");

  await company(page, "iDreamCareer").click();
  await expect(page.locator(".job")).toHaveCount(1);
  await expect(page.locator(".job")).toContainText("assessment module");
});

test("TC-24 a card closes from its company, its close button and the keyboard", async ({ page }) => {
  const mim = company(page, "MiM-Essay");
  await mim.click();
  await mim.click();
  await expect(page.locator(".job")).toHaveCount(0);

  await mim.focus();
  await page.keyboard.press("Enter");
  await page.locator(".job").getByRole("button", { name: "Close" }).press("Enter");
  await expect(page.locator(".job")).toHaveCount(0);
  await expect(mim).toBeFocused();
});

test("TC-34 every result is shown under its company, role and dates", async ({ page }) => {
  await expect(page.locator(".results > div")).toHaveCount(results.length);
  for (const { what, where } of results) {
    const group = page.locator(".role-results").filter({ hasText: what });
    await expect(group.getByRole("heading")).toHaveText(where);
    await expect(group.locator(".from")).toContainText(/QA Engineer.*20\d\d to/);
  }
});

test("TC-30 a shared link has a title, a description and a picture", async ({ page, request }) => {
  const meta = (name) =>
    page.locator(`meta[property="${name}"], meta[name="${name}"]`).getAttribute("content");
  await expect(page).toHaveTitle(`${profile.name} | ${profile.role}`);
  expect(await meta("og:title")).toBe(await page.title());
  expect(await meta("og:description")).toBeTruthy();
  expect(await meta("twitter:card")).toBe("summary_large_image");
  const picture = new URL(await meta("og:image"));
  const response = await request.get(picture.pathname);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/");
});
