import pluginPromise from "eslint-plugin-promise";

export default [
  pluginPromise.configs["flat/recommended"],
  {
    rules: {
      "promise/always-return": "off",
    },
  },
  {
    // it takes every method named then / catch / finally for a Promise's (`super.catch(exception, host)` of a Nest
    // ExceptionFilter); in TypeScript the compiler checks the arguments of a real Promise
    files: ["**/*.{ts,tsx,mts,cts}"],
    rules: {
      "promise/valid-params": "off",
    },
  },
];
