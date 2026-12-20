import { defineConfig } from "vite";
import paths from "./scripts/rutas.cjs";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import istanbul from "vite-plugin-istanbul";
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    istanbul({
      include: "src/**/*",
      extension: [".js", ".jsx"],
      requireEnv: true,
    }),
  ],
  build: { outDir: paths.BUILD_DIR, emptyOutDir: true, sourcemap: true },
});
