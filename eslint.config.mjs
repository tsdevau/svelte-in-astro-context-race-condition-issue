import tsEslint from "@typescript-eslint/eslint-plugin"
import tsEslintParser from "@typescript-eslint/parser"
import astroPlugin from "eslint-plugin-astro"
// import svelte from "eslint-plugin-svelte"
// import svelteConfig from "./svelte.config.js"

/**
 * @type {import('eslint').Linter.Config[]}
 */
export default [
  {
    ignores: [
      "**/.astro/**",
      "**/backup/**",
      "**/dist/**",
      "**/node_modules/**",
      "**/public/pagefind/**",
      "**/public/scripts/**",
    ],
  },
  ...astroPlugin.configs["flat/recommended"],
  // ...svelte.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parser: tsEslintParser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        project: "./tsconfig.json",
        tsconfigRootDir: ".",
      },
    },
    plugins: {
      "@typescript-eslint": tsEslint,
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "no-extra-boolean-cast": "off",
    },
    settings: {},
  },
  // {
  //   files: ["**/*.svelte(.{js,ts})?"],
  //   languageOptions: {
  //     parserOptions: {
  //       svelteConfig,
  //     },
  //   },
  // },
  {
    files: ["**/*.{mjs,js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parser: tsEslintParser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      "@typescript-eslint": tsEslint,
    },
  },
]
