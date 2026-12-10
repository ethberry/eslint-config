# ESLint config

This is sharable ESLint config which we use across of all our repositories. It is amazing.

### Requirements

- **ESLint 9** (flat config) and **Node.js** `>=26` (see `engines` in `package.json`).
- **Flat config only** — use `eslint.config.mjs` (or `.js` / `.cjs`). Legacy `.eslintrc` is not supported by this preset layout.

### Prettier at lint time

Presets include [`eslint-plugin-prettier`](https://github.com/prettier/eslint-plugin-prettier) via its **recommended** preset (runs `prettier/prettier` as an ESLint rule) together with [`eslint-config-prettier`](https://github.com/prettier/eslint-config-prettier) so other style rules do not fight Prettier. Run **`eslint --fix`** (this repo’s `npm run lint`) to apply Prettier’s output. Add a [Prettier config](https://prettier.io/docs/configuration) in consuming projects when you need options beyond defaults.

Import and plugin order in TS presets puts **`import` rules before `prettier`**, so formatting wins on overlaps.

### Type-checked TypeScript

These presets use `typescript-eslint` **type-checked** configs. Merge a block that sets parser options for your project root, for example:

```js
import { defineConfig } from "eslint/config";
import typescriptRules from "./presets/ts.mjs";

export default defineConfig([
  ...typescriptRules,
  {
    files: ["**/*.{ts,mts,tsx,mtsx}"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

### Import resolution

The TS presets resolve imports with `eslint-import-resolver-typescript` (then node), so ESM imports ending in `.js` and
packages with only `exports` resolve. A repository with several tsconfigs sets
`settings["import/resolver"].typescript.project` in its own config.

### React hooks

The `jsx` and `tsx` presets check React hooks on `.jsx` / `.tsx` files with `eslint-plugin-react-hooks`:
`react-hooks/rules-of-hooks` is an error (a hook after an early return, in a condition, or outside a component or a
custom hook) and `react-hooks/exhaustive-deps` a warning (an incomplete dependency list of `useEffect`, `useMemo`,
`useCallback`). `.ts` files are not checked: the `tsx` preset also lints Nest backends, whose `useContainer` and
Playwright's `use` are not React hooks.

### Test presets

One block per test runner the organization uses; a committed `.only` fails lint in each.

In `tests/vitest.mjs`, `vitest/expect-expect` counts a call to `expect` or to a `make*Request` helper (`makeRequest`,
`makePostRequest`, `makeSignRequest` …: backend e2e helpers that run supertest's `.expect(status)`) as the test's
assertion.

| Block                       | Runner                                                                                       | Files                                                          |
| --------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `tests/vitest.mjs`          | Vitest (unit tests); no globals: specs import `describe`, `it`, `expect`, `vi` from `vitest` | `*.spec.*`, `*.test.*`                                         |
| `tests/jest.mjs`            | Jest, only while a repository moves to Vitest                                                | `*.spec.*`, `*.test.*`                                         |
| `tests/mocha.mjs`           | Mocha, also Hardhat 3 (`hardhat test mocha`)                                                 | see the block                                                  |
| `tests/playwright.mjs`      | Playwright end-to-end specs                                                                  | `test/**/*.{spec,test}.*`; override `files` for another layout |
| `tests/testing-library.mjs` | React Testing Library queries, next to the unit-test block                                   | `*.spec.*`, `*.test.*`                                         |

### Usage

`eslint.config.mjs`

```js
import { defineConfig } from "eslint/config";
import typescriptRules from "./presets/tsx.mjs";

export default defineConfig([...typescriptRules]);
```
