# eslint-config

`@ethberry/eslint-config`: the shared ESLint 9 flat config of every EthBerry repository. A single public package, not a monorepo; plain source (`index.mjs`, `presets/`, `rules/`, `tests/`), no build.

## Place in the package levels

Below level 1: a development dependency of every package and application repository, with no `@ethberry/*` dependencies of its own. Released before anything that adopts a change in it.

## Layout

| Path                                             | Contents                                                                                     |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `index.mjs`                                      | the package entry                                                                            |
| `presets/js.mjs`, `jsx.mjs`, `ts.mjs`, `tsx.mjs` | the presets a consumer spreads into its `eslint.config.mjs`                                  |
| `rules/*.mjs`                                    | rule groups the presets combine (common, import, node, prettier, promise, react, typescript) |
| `tests/*.mjs`                                    | test-framework blocks (vitest, jest, mocha, playwright, testing-library)                     |

The presets are type-checked (`typescript-eslint`): a consumer adds the `parserOptions` block from `README.md`.

## Commands

- Base branch: `main`.
- Install: `npm ci`.
- Lint: `npm run lint` (`eslint . --fix`: it fixes by design, ADR 0001). Build: none (`build` is a no-op).
- Release: `gh workflow run manual.yml --repo ethberry/eslint-config --ref main -f bump=patch|minor` (required; never a major, a breaking change ships as a minor). The workflow runs `npm version` and publishes to GitHub Packages and to npmjs (public).

## Gotchas

- The 5.x line stays on ESLint 9: 6.x is ESLint 10, which `eslint-plugin-react` does not support yet. A fix ships as a 5.x patch (`versions` rule).
- Every repository of the organisation lints with this config: a stricter rule is a change in all of them.
- Dependency versions change only through Renovate.

## Docs

Usage is in `README.md`; notes in `docs/README.md` (publishing). Rules are in `.claude/rules/`, synced from the shared agent kit.
