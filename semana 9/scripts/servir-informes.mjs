import { createServer } from "vite";
import paths from "./rutas.cjs";
const server = await createServer({
  configFile: false,
  clearScreen: false,
  root: paths.PROJECT_ROOT,
  cacheDir: `${paths.PROJECT_ROOT}/tmp/vite-informes`,
  optimizeDeps: { noDiscovery: true },
  server: {
    host: "127.0.0.1",
    port: 4188,
    strictPort: true,
    hmr: false,
    watch: {
      ignored: ["**/tmp/**", "**/archivo/**", "**/dist/**", "**/entrega/**"],
    },
  },
});
await server.listen();
console.log("Informe: http://127.0.0.1:4188/evidencias/informe.html");
server.printUrls();
