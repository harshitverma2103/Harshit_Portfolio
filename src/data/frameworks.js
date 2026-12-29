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
  points: [
    "Page Object Model keeps page details apart from test logic.",
    "Postman checks status codes, payloads and data consistency behind the UI.",
  ],
  tools: ["Playwright", "JavaScript", "Page Object Model", "Postman"],
  result: ["45%", "less manual testing effort on critical CRM workflows"],
};

// Paste a repository address into `repo` and its "View repository" button appears.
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
    about: "End-to-end testing in JavaScript.",
    tools: ["Playwright", "JavaScript"],
    repo: "",
  },
];
