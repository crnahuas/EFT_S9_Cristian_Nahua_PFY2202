import { defineConfig } from "@playwright/test";
import paths from "./scripts/rutas.cjs";
const { EVIDENCE_DIR, TEST_RESULTS_DIR } = paths;
export default defineConfig({
  testDir: "tests/browser",
  outputDir: TEST_RESULTS_DIR,
  workers: 1,
  timeout: 30000,
  reporter: [
    ["list"],
    ["json", { outputFile: `${EVIDENCE_DIR}/playwright-resultados.json` }],
  ],
  use: { baseURL: "http://127.0.0.1:4189", trace: "retain-on-failure" },
  projects: ["chromium", "firefox", "webkit"].map((browserName) => ({
    name: browserName,
    use: { browserName },
  })),
  webServer: [
    {
      command:
        "npm run preview -- --port 4198 --base /lecturas-para-todos/ --strictPort",
      url: "http://127.0.0.1:4198/lecturas-para-todos/",
      reuseExistingServer: false,
    },
    {
      command: "npm run preview -- --strictPort",
      url: "http://127.0.0.1:4189",
      reuseExistingServer: false,
    },
  ],
});
