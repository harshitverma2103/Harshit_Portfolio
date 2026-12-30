import { defineConfig, devices } from "@playwright/test";

// BASE_URL points the suite at a deployed site. Without it, the tests build and serve this code.
const baseURL = process.env.BASE_URL || "http://localhost:4173";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    // Without a GPU the 3D hero starves parallel tests of CPU. See docs/qa/flaky-test.md.
    // scene.spec.js turns motion back on to test the scene itself.
    contextOptions: { reducedMotion: "reduce" },
  },
  projects: [
    {
      name: "desktop-chrome",
      testIgnore: "scene.spec.js",
      use: { ...devices["Desktop Chrome"] },
    },
    { name: "mobile-safari", testIgnore: "scene.spec.js", use: { ...devices["iPhone 13"] } },
    {
      name: "3d-scene",
      testMatch: "scene.spec.js",
      dependencies: ["desktop-chrome", "mobile-safari"],
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm run build && npm run preview -- --port 4173 --strictPort",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});
