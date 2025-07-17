// @ts-check
import svelte from "@astrojs/svelte"
import { defineConfig } from "astro/config"
import tsconfigPaths from "vite-tsconfig-paths"

export default defineConfig({
  output: "static",
  trailingSlash: "always",

  server: {
    host: true,
    port: 3000,
  },

  prefetch: {
    prefetchAll: true,
  },

  integrations: [svelte()],

  vite: {
    plugins: [tsconfigPaths()],
  },
})
