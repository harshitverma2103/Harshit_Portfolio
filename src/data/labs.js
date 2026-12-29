import { skills } from "./skills";

export const testCode = {
  Playwright: {
    file: "portfolio.spec.js",
    code: `test('the portfolio holds up', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 }))
    .toHaveText("Hey, I'm Harshit!");

  // no menu link leads nowhere
  for (const link of await page.locator('nav a').all()) {
    const id = await link.getAttribute('href');
    await expect(page.locator(id)).toBeAttached();
  }
});`,
  },
  Selenium: {
    file: "PortfolioTest.java",
    code: `@Test
public void menuLinksResolve() {
  driver.get(baseUrl);
  String h1 = driver.findElement(By.tagName("h1")).getText();
  Assert.assertEquals(h1, "Hey, I'm Harshit!");

  // no menu link leads nowhere
  for (WebElement a : driver.findElements(By.cssSelector("nav a"))) {
    String id = a.getDomAttribute("href").substring(1);
    Assert.assertFalse(driver.findElements(By.id(id)).isEmpty());
  }
}`,
  },
};

const all = (selector) => [...document.querySelectorAll(selector)];

// Real checks against the live page. Each returns true or false.
export const pageChecks = [
  {
    name: "Headline is on the page",
    run: () => {
      const h1 = document.querySelector("h1");
      return h1.textContent === "Hey, I'm Harshit!" && h1.getClientRects().length > 0;
    },
  },
  {
    name: "Every menu link resolves",
    run: () => all("nav a").every((a) => document.querySelector(a.getAttribute("href"))),
  },
  { name: "Every image has alt text", run: () => all("img").every((i) => i.hasAttribute("alt")) },
  {
    name: "Every button has a name",
    run: () => all("button").every((b) => (b.getAttribute("aria-label") || b.textContent).trim()),
  },
  {
    name: "Every field has a label",
    run: () =>
      all("input:not([type=hidden]):not([name=botcheck]), select, textarea").every(
        (field) => field.labels.length > 0,
      ),
  },
  {
    name: "No sideways scrolling",
    run: () => document.documentElement.scrollWidth <= window.innerWidth,
  },
];

// Simulated API. The assertions are evaluated against these responses.
export const apiRequests = [
  {
    method: "GET",
    path: "/profile",
    status: 200,
    body: {
      name: "Harshit Verma",
      role: "QA Engineer",
      experienceYears: 2.5,
      location: "Delhi NCR, India",
    },
    asserts: [
      ["status is 200", (r) => r.status === 200],
      ["name is a string", (r) => typeof r.body.name === "string"],
    ],
  },
  {
    method: "GET",
    path: "/skills?area=API",
    status: 200,
    body: skills.filter((s) => s.area === "API").map(({ name, area }) => ({ name, area })),
    asserts: [
      ["status is 200", (r) => r.status === 200],
      ["every item matches the filter", (r) => r.body.every((s) => s.area === "API")],
    ],
  },
  {
    method: "GET",
    path: "/bugs/9999",
    status: 404,
    body: { error: "Bug not found", hint: "Probably already fixed" },
    asserts: [
      ["status is 404, not 200", (r) => r.status === 404],
      ["error message is present", (r) => Boolean(r.body.error)],
    ],
  },
  {
    method: "POST",
    path: "/team/members",
    status: 201,
    body: { added: "Harshit Verma", sideEffects: ["fewer surprises on release day"] },
    asserts: [
      ["status is 201", (r) => r.status === 201],
      ["side effects are positive", (r) => r.body.sideEffects.length > 0],
    ],
  },
];

const query = (question, areas) => {
  const one = areas.length === 1;
  const list = areas.map((a) => `'${a}'`).join(", ");
  return {
    question,
    SQL: `SELECT name, area\nFROM skills\nWHERE area ${one ? `= ${list}` : `IN (${list})`}\nORDER BY name;`,
    MongoDB: `db.skills\n  .find({ area: ${one ? list : `{ $in: [${list}] }`} })\n  .sort({ name: 1 })`,
    rows: skills.filter((s) => areas.includes(s.area)).sort((a, b) => a.name.localeCompare(b.name)),
  };
};

export const queries = [
  query("What's in the automation kit?", ["Automation"]),
  query("What do you use on APIs and data?", ["API", "Data"]),
  query("How does the work ship?", ["Workflow"]),
];
