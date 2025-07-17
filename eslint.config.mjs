import tsEslint from "@typescript-eslint/eslint-plugin"
import tsEslintParser from "@typescript-eslint/parser"
import astroPlugin from "eslint-plugin-astro"
import svelteParser from "svelte-eslint-parser"
import svelteConfig from "./svelte.config.js"

/**
 * @type {import('eslint').Linter.Config[]}
 */
export default [
  {
    ignores: ["**/.astro/**", "**/backup/**", "**/dist/**", "**/node_modules/**"],
  },
  ...astroPlugin.configs["flat/recommended"],
  {
    files: ["**/*.svelte(.{js,ts})?"],
    languageOptions: {
      parser: svelteParser,
      parserOptions: {
        svelteConfig,
        project: "./tsconfig.json",
        tsconfigRootDir: ".",
      },
    },
    plugins: {
      "@typescript-eslint": tsEslint,
    },
  },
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
