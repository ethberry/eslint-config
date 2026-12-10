import vitestPlugin from "@vitest/eslint-plugin";

export default [
  {
    // both suffixes are in use: a package decides between *.spec.* and *.test.*
    files: ["**/*.{spec,test}.{ts,tsx,js,jsx}"],
    plugins: {
      vitest: vitestPlugin,
    },
    rules: {
      ...vitestPlugin.configs.recommended.rules,
      "vitest/no-focused-tests": "error",
      "vitest/valid-expect": "error",
      // backend e2e assert through make*Request helpers (makeRequest, makePostRequest, makeSignRequest …), which call
      // supertest's .expect(status)
      "vitest/expect-expect": [
        "error",
        { assertFunctionNames: ["expect", "make*Request"] },
      ],
    },
  },
];
