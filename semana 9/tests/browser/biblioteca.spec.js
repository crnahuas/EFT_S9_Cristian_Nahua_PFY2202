import { test, expect } from "@playwright/test";
import paths from "../../scripts/rutas.cjs";
const { EVIDENCE_DIR } = paths;
for (const [device, width, height] of [
  ["escritorio", 1440, 1000],
  ["tablet", 820, 1180],
  ["movil", 390, 844],
]) {
  test(`consulta coherente en ${device}`, async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Explora por género" }),
    ).toBeVisible();
    if (testInfo.project.name === "chromium" && device === "escritorio")
      await page
        .locator(".hero")
        .screenshot({ path: `${EVIDENCE_DIR}/capturas/documento-inicio.png` });
    await page.screenshot({
      path: `${EVIDENCE_DIR}/capturas/${testInfo.project.name}-${device}-inicio.png`,
      fullPage: true,
    });
    await page
      .getByRole("link", { name: "Explorar catálogo", exact: true })
      .click();
    await page
      .getByRole("searchbox", { name: "Buscar por título, autor o ISBN" })
      .fill("orgullo");
    await expect(page.getByTestId("book-card")).toHaveCount(1);
    if (testInfo.project.name === "chromium" && device === "escritorio")
      await page.locator(".catalog-layout").screenshot({
        path: `${EVIDENCE_DIR}/capturas/documento-catalogo.png`,
      });
    await page.screenshot({
      path: `${EVIDENCE_DIR}/capturas/${testInfo.project.name}-${device}-catalogo.png`,
      fullPage: true,
    });
    await page
      .getByRole("link", { name: "Ver libro: Orgullo y prejuicio" })
      .click();
    await expect(page.getByText("2 préstamos activos")).toBeVisible();
    if (testInfo.project.name === "chromium")
      await page
        .locator(device === "escritorio" ? ".book-detail-grid" : ".detail-copy")
        .screenshot({
          path: `${EVIDENCE_DIR}/capturas/documento-libro-${device}.png`,
        });
    await page.screenshot({
      path: `${EVIDENCE_DIR}/capturas/${testInfo.project.name}-${device}-libro.png`,
      fullPage: true,
    });
    await page.getByRole("link", { name: "Camila Rojas", exact: true }).click();
    await expect(
      page
        .getByRole("region", { name: "Préstamos activos" })
        .getByTestId("loan-row"),
    ).toHaveCount(3);
    if (testInfo.project.name === "chromium" && device === "escritorio") {
      await page.getByRole("region", { name: "Préstamos activos" }).screenshot({
        path: `${EVIDENCE_DIR}/capturas/documento-prestamos.png`,
      });
      await page.getByRole("region", { name: "Libros devueltos" }).screenshot({
        path: `${EVIDENCE_DIR}/capturas/documento-devueltos.png`,
      });
    }
    await page.screenshot({
      path: `${EVIDENCE_DIR}/capturas/${testInfo.project.name}-${device}-usuario.png`,
      fullPage: true,
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    expect(errors).toEqual([]);
  });
}

test("acceso directo y recarga desde un subdirectorio", async ({ page }) => {
  await page.goto(
    "http://127.0.0.1:4198/lecturas-para-todos/#/libros/orgullo-y-prejuicio",
  );
  await expect(
    page.getByRole("heading", { name: "Orgullo y prejuicio", level: 1 }),
  ).toBeVisible();
  await page.reload();
  await expect(page.getByText("2 préstamos activos")).toBeVisible();
  await page.getByRole("link", { name: "Camila Rojas", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Camila Rojas", level: 1 }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".loan-cover img")
        .first()
        .evaluate((img) => img.complete && img.naturalWidth > 0),
    )
    .toBe(true);
});
