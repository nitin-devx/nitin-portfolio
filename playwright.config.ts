import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  reporter: "html",

  use: {
    baseURL: "http://localhost:3000",
    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "Desktop",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "Mobile",
      use: { ...devices["Pixel 7"] },
    },
  ],

  webServer: {
    command: "npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: false,
    timeout: 120000,
  },
});