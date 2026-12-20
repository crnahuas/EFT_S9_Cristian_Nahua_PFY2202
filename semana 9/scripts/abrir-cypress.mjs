import cypress from "cypress";
delete process.env.ELECTRON_RUN_AS_NODE;
await cypress.open({
  e2e: true,
  browser: process.env.CYPRESS_BROWSER || "chrome",
});
