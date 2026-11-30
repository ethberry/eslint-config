# 0001. `npm run lint` fixes by design

Status: accepted
Date: 2026-11-30

## Context

`package.json` has `"lint": "eslint . --fix"`. The organisation's other repositories lint with `eslint .` (no `--fix`),
so a separate check-only `lint` and a `lint:fix` were proposed here (#301). In this repository lint runs only by hand
on the developer's machine; a check run followed by a fixing run lints twice, and the fixing run is the one always
used.

## Decision

`lint` stays `eslint . --fix`: it fixes what it can and fails on what is left. There is no separate check-only or
`lint:fix` script.

## Alternatives

- `lint` = `eslint .` plus `lint:fix` = `eslint . --fix`, as in the other repositories: rejected by the user
  (2026-11-30), it doubles the time for no gain here.

## Consequences

- A lint run may rewrite files; review the working tree after it.
- Do not "fix" the script to `eslint .` without revisiting this ADR.
