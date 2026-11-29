import reactPlugin from "eslint-plugin-react";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import globals from "globals";

export default [
  // config
  {
    files: ["**/*.{jsx,mjsx,tsx,mtsx}"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.serviceworker,
      },
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },

  // base
  {
    files: ["**/*.{jsx,mjsx,tsx,mtsx}"],
    ...reactPlugin.configs.flat.recommended,
  },

  // overrides
  {
    files: ["**/*.{jsx,mjsx,tsx,mtsx}"],
    rules: {
      "react/react-in-jsx-scope": "off",
      "react/display-name": "off",
      "react/prop-types": "off",
    },
  },

  // hooks: only the two classic rules, on the React files. A hook called conditionally or outside a component is an
  // error; an incomplete dependency list is a warning until the consumers have fixed theirs. Not on .ts files: the
  // tsx preset also lints Nest backends, where `useContainer` and Playwright's `use` are not React hooks.
  {
    files: ["**/*.{jsx,mjsx,tsx,mtsx}"],
    plugins: {
      "react-hooks": reactHooksPlugin,
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
];
