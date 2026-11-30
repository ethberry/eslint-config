# Publishing

How `@ethberry/eslint-config` is versioned and released.

## What is published

- Plain source, no build step (`build` is a no-op): `index.mjs`, `presets/*.mjs`, `rules/*.mjs`, `tests/*.mjs`, each listed in `exports`. There is no `files` field, so everything not ignored by git goes into the tarball.
- Every release of the 5.x line goes out under the dist-tag `5x` on both registries, never `latest` (`latest` is the 6.x line). `publishConfig.tag` is `5x`, and both `JS-DevTools/npm-publish` steps pass `tag: "5x"` explicitly, since the action's own default is `latest`.
- The package's ESLint, plugins, Prettier and TypeScript are ordinary `dependencies` with exact versions: a consumer installs only this package and its own `eslint.config.mjs`.
- `engines.node` is the organisation's runtime (Node 26).

## Rules that report in consumers

A stricter rule reports in every repository that adopts the release. Before such a release, the hits are counted in
the consumers (the rule alone, read-only), and a rule with many hits starts as a warning, turned into an error by a
later patch once the consumers have fixed theirs. `react-hooks/exhaustive-deps` is such a warning.

## Versions

- The 5.x line is ESLint 9. 6.x is ESLint 10, which `eslint-plugin-react` does not support yet; a fix to the shared config ships as a 5.x patch.
- Every release names its bump: `patch` or `minor`. A breaking change (a stricter rule every consumer must fix, a dropped preset, a raised `engines`) is a minor; a major only with the user's explicit yes for that release.

## Release

`gh workflow run manual.yml --repo ethberry/eslint-config --ref main -f bump=patch|minor`. The input `bump` is required and offers only `patch` and `minor`. The workflow:

1. installs (`npm ci`) on Node 26 and runs the no-op build;
2. authenticates to GitHub Packages, runs `npm version <bump>` with the commit message `[Manual release] [skip ci] <version>` and a `v<version>` tag;
3. publishes to GitHub Packages, then to npmjs (public);
4. pushes the version commit and the tag to `main`;
5. checks the dist-tags on both registries: `5x` must be the new version and `latest` must not be; otherwise the run fails, and the tags are fixed by hand (`npm dist-tag add` / `rm`).

Secrets the workflow reads: `GITHUBTOKEN`, `GITHUBUSER`, `GITHUBEMAIL` (GitHub Packages and git), `NPM_TOKEN`, `NPM_USER`, `NPM_EMAIL` (npmjs).

## Adopting a release

Every package and application repository has this package as a development dependency, pinned exactly; Renovate raises it. A new rule that reports in a consumer is fixed there in the PR that adopts the release.
