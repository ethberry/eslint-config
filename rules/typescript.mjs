import tsEslint from "typescript-eslint";
import stylistic from "@stylistic/eslint-plugin";

export default [
  // base
  ...tsEslint.configs.recommendedTypeChecked,
  ...tsEslint.configs.stylisticTypeChecked,

  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    ...tsEslint.configs.disableTypeChecked,
  },

  // overrides
  {
    files: ["**/*.{ts,tsx,mtsx}"],
    rules: {
      "@typescript-eslint/no-empty-function": "warn",
      "@typescript-eslint/no-unsafe-return": "warn",
      "@typescript-eslint/no-unsafe-call": "warn",
      "@typescript-eslint/no-misused-promises": "warn",
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/array-type": [
        "error",
        {
          default: "array-simple",
        },
      ],
      "@typescript-eslint/prefer-nullish-coalescing": [
        "error",
        {
          ignoreConditionalTests: true,
          ignoreMixedLogicalExpressions: true,
        },
      ],
      "@typescript-eslint/unbound-method": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          varsIgnorePattern: "^_|NodeJS|ProcessEnv",
          argsIgnorePattern: "^_",
          args: "after-used",
          vars: "all",
        },
      ],
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "interface",
          format: ["PascalCase"],
          prefix: ["I"],
          // third-party interfaces a module augmentation (`declare module "…" { interface X {} }`) must name as they
          // are: NodeJS ProcessEnv, the DOM Window, vitest's ProvidedContext (provide / inject). The rule has no selector
          // for "inside declare module", so the names are listed.
          filter: {
            match: false,
            regex: "^(ProcessEnv|Window|ProvidedContext)$",
          },
        },
      ],
    },
  },

  // stylistic
  {
    plugins: {
      "@stylistic": stylistic,
    },
  },
];
