const path = require("node:path");
const PROJECT_ROOT = path.resolve(__dirname, "..");
const SUPPORT_ROOT = path.resolve(
  PROJECT_ROOT,
  process.env.EFT_APOYO_DIR || "../semana 9 - material de apoyo",
);
module.exports = {
  PROJECT_ROOT,
  SUPPORT_ROOT,
  EVIDENCE_DIR: path.join(PROJECT_ROOT, "evidencias"),
  COVERAGE_DIR: path.join(PROJECT_ROOT, "coverage"),
  E2E_COVERAGE_DIR: path.join(PROJECT_ROOT, "coverage-e2e"),
  BUILD_DIR: path.join(SUPPORT_ROOT, "dist"),
  DOCS_DIR: path.join(SUPPORT_ROOT, "docs"),
  DELIVERY_DIR: path.join(SUPPORT_ROOT, "entrega"),
  TEST_RESULTS_DIR: path.join(PROJECT_ROOT, "test-results"),
};
