import { vitePreprocess } from "@astrojs/svelte"
import { pagefind } from "vite-plugin-pagefind"

export default {
  preprocess: vitePreprocess(),
  plugins: [
    pagefind({
      assetsDirectory: "public",
      buildScript: "pnpm build",
      developStrategy: "eager",
      outputDirectory: "dist",
    }),
  ],
}
