/** @type {import("prettier").Config} */
const config = {
  plugins: [
    "prettier-plugin-astro",
    "prettier-plugin-svelte",
    "prettier-plugin-packagejson",
    "prettier-plugin-tailwindcss",
  ],
  printWidth: 120,
  semi: false,
  singleAttributePerLine: true,
  bracketSameLine: false,
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
    {
      files: "*.svelte",
      options: {
        parser: "svelte",
      },
    },
  ],
  tailwindStylesheet: "./src/styles/global.css",
  tailwindFunctions: ["clsx", "cn", "cva", "tw", "twMerge"],
}

export default config
