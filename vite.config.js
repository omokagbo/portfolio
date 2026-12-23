import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  // "/" for the custom domain. Set SITE_BASE=/portfolio/ only to build for the GitHub Pages subfolder.
  base: process.env.SITE_BASE || "/",
  root: "src",
  // Files here are copied to the build output unchanged (favicon, og-image, robots, sitemap).
  publicDir: "../public",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./src/index.html", import.meta.url)),
        notFound: fileURLToPath(new URL("./src/404.html", import.meta.url)),
      },
    },
  },
});
