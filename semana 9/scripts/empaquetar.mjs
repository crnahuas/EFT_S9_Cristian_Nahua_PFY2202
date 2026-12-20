import { spawn } from "node:child_process";
import {
  readFile,
  mkdir,
  readdir,
  stat,
  writeFile,
  rm,
  rename,
  cp,
  mkdtemp,
} from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import paths from "./rutas.cjs";
const { PROJECT_ROOT, EVIDENCE_DIR, DELIVERY_DIR } = paths;
const projectContent = JSON.parse(
  await readFile(
    path.join(PROJECT_ROOT, "scripts/material-publicable.json"),
    "utf8",
  ),
);
const summary = JSON.parse(
  await readFile(path.join(EVIDENCE_DIR, "resumen.json"), "utf8"),
);
if (!summary.ok)
  throw new Error("Regenera evidencias correctas antes de empaquetar.");
await stat(path.join(EVIDENCE_DIR, "Cristian_Nahuas_PFY2202_EFT_Capturas.pdf"));
await mkdir(DELIVERY_DIR, { recursive: true });
await mkdir(path.join(PROJECT_ROOT, "tmp"), { recursive: true });
const stage = await mkdtemp(path.join(PROJECT_ROOT, "tmp", "entrega-"));
const projectName = "EFT_S9_Cristian_Nahua_PFY2202";
const project = path.join(stage, projectName);
await mkdir(project);
const allowed = (source) =>
  ![".DS_Store", "__pycache__", "modernize"].includes(path.basename(source));
const target = path.join(
  DELIVERY_DIR,
  "Cristian_Nahuas_PFY2202_EFT_Semana9.zip",
);
const temporary = `${target}.tmp.zip`;
try {
  for (const dir of [
    "src",
    "public",
    "tests",
    "cypress",
    "scripts",
    "evidencias",
    "coverage",
    "coverage-e2e",
  ])
    await cp(path.join(PROJECT_ROOT, dir), path.join(project, dir), {
      recursive: true,
      filter: allowed,
    });
  for (const dir of [".vscode", ".github"]) {
    const source = path.join(PROJECT_ROOT, dir);
    try {
      await stat(source);
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    await cp(source, path.join(project, dir), {
      recursive: true,
      filter: allowed,
    });
  }
  for (const entry of await readdir(PROJECT_ROOT, { withFileTypes: true }))
    if (
      entry.isFile() &&
      /(?:\.(?:json|js|cjs|html)|^\.gitignore)$/.test(entry.name)
    )
      await cp(
        path.join(PROJECT_ROOT, entry.name),
        path.join(project, entry.name),
      );
  for (const name of projectContent) {
    await mkdir(path.dirname(path.join(project, name)), { recursive: true });
    await cp(path.join(PROJECT_ROOT, name), path.join(project, name), {
      filter: allowed,
    });
  }
  await rm(temporary, { force: true });
  const archive = spawn("zip", ["-qr", temporary, projectName], {
    cwd: stage,
    stdio: "inherit",
  });
  await new Promise((resolve, reject) => {
    archive.on("error", reject);
    archive.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error("Falló el comprimido")),
    );
  });
  await rename(temporary, target);
  const data = await readFile(target);
  const hash = createHash("sha256").update(data).digest("hex");
  await writeFile(`${target}.sha256`, `${hash}  ${path.basename(target)}\n`);
  console.log(
    `Preparado: ${target} (${(data.length / 1024 / 1024).toFixed(1)} MB; proyecto y evidencias)`,
  );
} finally {
  await rm(stage, { recursive: true, force: true });
}
