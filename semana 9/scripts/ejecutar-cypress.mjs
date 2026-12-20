import { spawn } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { createServer } from "node:net";
import cypress from "cypress";
import paths from "./rutas.cjs";
const { EVIDENCE_DIR, E2E_COVERAGE_DIR } = paths;

// Algunos editores heredan esta variable de Electron; Cypress necesita iniciar su aplicación.
delete process.env.ELECTRON_RUN_AS_NODE;
async function requireFreePort(port) {
  await new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", (error) =>
      reject(
        error.code === "EADDRINUSE"
          ? new Error(
              `El puerto ${port} está ocupado. Detén npm start o npm run preview con Ctrl+C antes de ejecutar las pruebas. Cypress necesita iniciar sus propios servidores para medir la cobertura.`,
            )
          : error,
      ),
    );
    probe.listen(port, "127.0.0.1", () => probe.close(resolve));
  });
}
// Comprueba los puertos antes de borrar evidencias o aceptar otro servidor como listo.
try {
  await Promise.all([requireFreePort(5179), requireFreePort(4189)]);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
const folder = `${EVIDENCE_DIR}/cypress`;
await mkdir(folder, { recursive: true });
await rm(`${folder}/capturas`, { recursive: true, force: true });
await rm(`${folder}/resultados.json`, { force: true });
await rm(E2E_COVERAGE_DIR, { recursive: true, force: true });
const servers = [];
let serverLog = "";
async function start(script, url) {
  const child = spawn("npm", ["run", script, "--", "--strictPort"], {
    env: { ...process.env, VITE_COVERAGE: script === "dev" ? "true" : "false" },
    detached: process.platform !== "win32",
    stdio: ["ignore", "pipe", "pipe"],
  });
  servers.push(child);
  child.stdout.on("data", (chunk) => {
    serverLog += chunk;
  });
  child.stderr.on("data", (chunk) => {
    serverLog += chunk;
  });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (child.exitCode !== null)
      throw new Error(`El servidor ${script} terminó: ${serverLog}`);
    let response;
    try {
      response = await fetch(url);
    } catch {
      /* Servidor iniciando. */
    }
    if (response?.ok) {
      if (script === "dev") {
        const coverage = await fetch(new URL("/__coverage__", url));
        if (
          !coverage.ok ||
          !coverage.headers.get("content-type")?.includes("application/json")
        )
          throw new Error("El servidor no tiene instrumentación de cobertura.");
      }
      return;
    }
    await delay(200);
  }
  throw new Error(`El servidor ${script} no respondió en ${url}`);
}
try {
  const build = spawn("npm", ["run", "build"], { stdio: "inherit" });
  await new Promise((resolve, reject) => {
    build.on("error", reject);
    build.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error("Falló la compilación")),
    );
  });
  await start("dev", "http://127.0.0.1:5179");
  await start("preview", "http://127.0.0.1:4189");
  // specPattern de cypress.config.js es la única fuente de selección de specs.
  const result = await cypress.run({
    browser: process.env.CYPRESS_BROWSER || "electron",
  });
  // Mantiene el informe por entorno usando los resultados de una sola ejecución.
  const runs = ["desarrollo", "produccion"].map((mode) => {
    const specs = (result.runs || []).filter(
      (run) =>
        run.spec.name.endsWith("produccion.cy.js") === (mode === "produccion"),
    );
    const total = (key) => specs.reduce((sum, run) => sum + run.stats[key], 0);
    return {
      mode,
      status: result.status,
      browserName: result.browserName,
      browserVersion: result.browserVersion,
      totalTests: total("tests"),
      totalPassed: total("passes"),
      totalFailed: total("failures"),
      totalPending: total("pending"),
      totalSkipped: total("skipped"),
      runs: specs,
    };
  });
  await writeFile(
    `${folder}/resultados.json`,
    JSON.stringify(runs, null, 2) + "\n",
  );
  if (
    result.status === "failed" ||
    runs.some(
      (run) =>
        !run.totalTests ||
        run.totalFailed ||
        run.totalPending ||
        run.totalSkipped,
    )
  )
    throw new Error(
      "Cypress terminó sin completar toda la suite correctamente",
    );
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  for (const child of servers) {
    if (child.exitCode === null) {
      if (process.platform === "win32") child.kill();
      else process.kill(-child.pid, "SIGTERM");
    }
  }
  await writeFile(`${folder}/servidores.txt`, serverLog);
}
