import crmArt from "../assets/art/fw-crm.webp";
import seleniumArt from "../assets/art/fw-selenium.webp";
import apiArt from "../assets/art/fw-api.webp";
import playwrightArt from "../assets/art/fw-playwright.webp";

export const featured = {
  name: "WhatsApp CRM automation",
  art: crmArt,
  alt: "A 3D phone with chat bubbles, a clock and a green check",
  about:
    "An end-to-end suite for the flows a CRM can't afford to get wrong: generating messages, scheduling them and following up.",
  where: "Case study: MiM-Essay",
  study: [
    [
      "What I automated",
      "Message generation, scheduling and follow-ups in Playwright. Page objects keep page details apart from test logic.",
    ],
    [
      "Behind the UI",
      "Postman checks on status codes, payloads and data consistency.",
    ],
    [
      "What I tested by hand",
      "AI-generated messages, through exploratory testing. The right answer isn't always the same one twice.",
    ],
    [
      "How I worked",
      "Test planning, estimation and defect tracking with developers and product, inside Agile sprints.",
    ],
  ],
  tools: ["Playwright", "JavaScript", "Page Object Model", "Postman"],
  result: ["45%", "less manual testing effort on critical CRM workflows"],
};

const repo = "https://github.com/harshitverma2103/Harshit_Portfolio";

// How this site itself is tested.
export const selfTest = [
  { label: "Test runs", href: `${repo}/actions/workflows/tests.yml` },
  { label: "Test plan", href: `${repo}/blob/main/docs/qa/test-plan.md` },
  { label: "Bug reports", href: `${repo}/blob/main/docs/qa/bug-reports.md` },
  { label: "Flaky test story", href: `${repo}/blob/main/docs/qa/flaky-test.md` },
];

// A card appears on the page only once its `repo` has an address.
export const frameworks = [
  {
    name: "Selenium framework",
    color: "#B49BFF",
    art: seleniumArt,
    alt: "A 3D browser window with a cursor and a green check",
    about: "UI regression testing in Java.",
    tools: ["Selenium WebDriver", "Java", "TestNG", "Maven"],
    repo: "",
  },
  {
    name: "API framework",
    color: "#FFC93C",
    art: apiArt,
    alt: "Two 3D servers passing messages along a cable",
    about: "Requests, responses and the failures in between.",
    tools: ["Playwright API", "JavaScript", "Postman"],
    repo: "",
  },
  {
    name: "Playwright framework",
    color: "#FF8A45",
    art: playwrightArt,
    alt: "Three 3D browser windows with a play button",
    about:
      "Browser tests for a practice shop: registration, login and category filtering, built on page objects.",
    tools: ["Playwright", "JavaScript", "Page Object Model"],
    repo: "https://github.com/harshitverma2103/playwright-e2e-framework",
  },
];
