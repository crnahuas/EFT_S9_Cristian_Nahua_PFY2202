import { defineConfig } from "cypress";
import paths from "./scripts/rutas.cjs";
const { EVIDENCE_DIR, E2E_COVERAGE_DIR } = paths;
import { mkdirSync, writeFileSync } from "node:fs";
import libCoverage from "istanbul-lib-coverage";
import libReport from "istanbul-lib-report";
import reports from "istanbul-reports";
let coverage = libCoverage.createCoverageMap({});
export default defineConfig({
  viewportWidth: 1440,
  viewportHeight: 1000,
  video: false,
  retries: 0,
  defaultCommandTimeout: 10000,
  screenshotsFolder: `${EVIDENCE_DIR}/cypress/capturas`,
  trashAssetsBeforeRuns: false,
  expose: { productionBaseUrl: "http://127.0.0.1:4189" },
  e2e: {
    baseUrl: "http://127.0.0.1:5179",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    testIsolation: true,
    setupNodeEvents(on) {
      on("before:browser:launch", (browser, options) => {
        if (browser.family === "chromium" && browser.name !== "electron")
          options.args.push("--window-size=1920,1200");
        return options;
      });
      on("before:run", () => {
        coverage = libCoverage.createCoverageMap({});
      });
      on("task", {
        "coverage:merge"(snapshot) {
          coverage.merge(JSON.parse(snapshot));
          return null;
        },
      });
      on("after:run", () => {
        if (!coverage.files().length)
          throw new Error(
            "No se obtuvo cobertura E2E: ejecuta npm run test:e2e con el servidor instrumentado.",
          );
        const dir = E2E_COVERAGE_DIR;
        mkdirSync(dir, { recursive: true });
        writeFileSync(
          `${dir}/coverage-final.json`,
          JSON.stringify(coverage.toJSON()),
        );
        const context = libReport.createContext({ dir, coverageMap: coverage });
        for (const name of ["html", "json-summary", "lcovonly", "text-summary"])
          reports.create(name).execute(context);
        const summary = coverage.getCoverageSummary().toJSON();
        for (const key of ["statements", "branches", "functions", "lines"])
          if (summary[key].pct <= 50)
            throw new Error(
              `Cobertura E2E ${key}: ${summary[key].pct}% debe ser superior al 50%`,
            );
      });
    },
  },
});
