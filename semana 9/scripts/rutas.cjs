const path = require("node:path");
const PROJECT_ROOT = path.resolve(__dirname, "..");
module.exports = {
  PROJECT_ROOT,
  EVIDENCE_DIR: path.join(PROJECT_ROOT, "evidencias"),
  COVERAGE_DIR: path.join(PROJECT_ROOT, "coverage"),
  E2E_COVERAGE_DIR: path.join(PROJECT_ROOT, "coverage-e2e"),
  BUILD_DIR: path.join(PROJECT_ROOT, "dist"),
  DOCS_DIR: path.join(PROJECT_ROOT, "docs"),
  DELIVERY_DIR: path.join(PROJECT_ROOT, "entrega"),
  TEST_RESULTS_DIR: path.join(PROJECT_ROOT, "test-results"),
};
