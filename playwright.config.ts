import { defineConfig } from "@playwright/test";
export default defineConfig({
  timeout: 120000,
  workers: 1,
  use: { channel: "chrome", baseURL: "http://127.0.0.1:5180" },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 5180",
    url: "http://127.0.0.1:5180",
    reuseExistingServer: true,
  },
});
