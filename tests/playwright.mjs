import playwright from "eslint-plugin-playwright";

export default [
  {
    // end-to-end specs live under test/; a repository with another layout overrides `files` in its own config
    files: ["test/**/*.{spec,test}.{ts,tsx,js,jsx}"],
    ...playwright.configs["flat/recommended"],
    rules: {
      ...playwright.configs["flat/recommended"].rules,
      "playwright/no-focused-test": "error",
    },
  },
];
