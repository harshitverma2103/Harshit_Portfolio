import { test, expect } from "@playwright/test";

const API = "https://api.web3forms.com/submit";

// The form service is always mocked, so a test run never sends a real message.
async function mockApi(page, respond) {
  const requests = [];
  await page.route(API, async (route) => {
    requests.push(route.request().postDataBuffer()?.toString() ?? "");
    await respond(route);
  });
  return requests;
}

const accept = (route) => route.fulfill({ json: { success: true } });

async function fillForm(page) {
  await page.getByLabel("Name").fill("Test Recruiter");
  await page.getByLabel("Email").fill("recruiter@example.com");
  await page.getByLabel("Message").fill("Can we talk on Monday?");
}

test.beforeEach(({ page }) => page.goto("/"));

test("TC-05 a valid message is sent and the form clears", async ({ page }) => {
  const requests = await mockApi(page, accept);
  await fillForm(page);
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.locator(".contact-form .status")).toContainText("Thank you");
  await expect(page.getByLabel("Message")).toHaveValue("");
  expect(requests).toHaveLength(1);
});

test("TC-06 an empty form is not sent", async ({ page }) => {
  const requests = await mockApi(page, accept);
  await page.getByRole("button", { name: "Send message" }).click();

  expect(await page.getByLabel("Name").evaluate((e) => e.validity.valueMissing)).toBe(true);
  await expect(page.locator(".contact-form .status")).toBeEmpty();
  expect(requests).toHaveLength(0);
});

test("TC-07 a malformed email is not sent", async ({ page }) => {
  const requests = await mockApi(page, accept);
  await fillForm(page);
  await page.getByLabel("Email").fill("recruiter.example.com");
  await page.getByRole("button", { name: "Send message" }).click();

  expect(await page.getByLabel("Email").evaluate((e) => e.validity.typeMismatch)).toBe(true);
  expect(requests).toHaveLength(0);
});

for (const [name, respond] of [
  ["the service rejects the message", (route) => route.fulfill({ json: { success: false } })],
  ["the network drops", (route) => route.abort()],
]) {
  test(`TC-08 the visitor sees an error and keeps their text when ${name}`, async ({ page }) => {
    await mockApi(page, respond);
    await fillForm(page);
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.locator(".contact-form .status")).toContainText("Something went wrong");
    await expect(page.getByLabel("Message")).toHaveValue("Can we talk on Monday?");
  });
}

test("TC-09 two submits in the same instant send one message", async ({ page }) => {
  const requests = await mockApi(page, accept);
  await fillForm(page);
  await page.locator(".contact-form").evaluate((form) => {
    form.requestSubmit();
    form.requestSubmit();
  });

  await expect(page.locator(".contact-form .status")).toContainText("Thank you");
  expect(requests).toHaveLength(1);
});

test("TC-10 a bug report fills the contact message", async ({ page }) => {
  await page.getByRole("button", { name: "Report a bug" }).click();
  await page.getByLabel("What went wrong?").fill("Button does nothing");
  await page.getByRole("button", { name: "File it" }).click();

  await expect(page.locator("dialog.report")).toBeHidden();
  await expect(page.locator("#message")).toHaveValue(/^Bug report: Button does nothing\n/);
});
