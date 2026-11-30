# eslint-config docs

Usage of the config is in the repository's `README.md`. The session files (`now`, `plan`, `questions`, `missing`) are local only: this repository is public.

## Notes

- [Publishing](publishing.md) — what is published, versions (5.x = ESLint 9, no major), the release workflow with its required `bump`

## ADRs

- [0001](adr/0001-lint-fixes-by-design.md) — `npm run lint` is `eslint . --fix` by design; no check-only script
