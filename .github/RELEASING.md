# Releasing angular-ecmascript-intl

## One-time setup

In the [npm package settings](https://www.npmjs.com/package/angular-ecmascript-intl/access),
configure a [trusted publisher](https://docs.npmjs.com/trusted-publishers/)
for GitHub Actions. Use owner `json-derulo`, repository
`angular-ecmascript-intl`, and workflow filename `release.yml`. Leave the
environment blank. The workflow uses OIDC and needs no npm token.

The repository must allow GitHub Actions to push the release commit to
`main`, create `v*` tags and publish GitHub releases. Check branch and tag
rules before the first run.

## Publish a stable version

1. Check that the changes you want are on `main` and CI is green.
2. Open [Actions → Release](https://github.com/json-derulo/angular-ecmascript-intl/actions/workflows/release.yml)
   and select **Run workflow** on `main`.
3. Enter `patch`, `minor`, `major` or a higher stable version such as `7.1.0`.
   Running the workflow publishes the package without a second prompt.

The workflow checks formatting and lint, runs the Chromium tests for both
Angular versions and bumps `libs/angular-ecmascript-intl/package.json`.
It builds the Angular 21 package in `dist/angular-ecmascript-intl` for
compatibility with both Angular versions. It publishes to npm with provenance,
pushes the release commit and annotated tag together, and creates a GitHub
release. The Angular changelog preset uses conventional commit titles such
as `feat:`, `fix:` and `perf:` and breaking change notes. Check the release
notes for changes with other commit titles.

## Preview locally

On a clean, up-to-date `main` with dependencies installed, run
`pnpm run release minor --ci --dry-run --no-github.release --no-npm.publish --no-git.push`.
This previews the version and changelog without building or publishing.

If a run fails after publishing, check npm, the remote tag and GitHub Releases
before retrying. An npm version cannot be published twice. Recover missing
Git or GitHub release steps for the same version separately.
