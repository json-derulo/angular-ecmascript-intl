# Releasing angular-ecmascript-intl

Stable Git tags (`vX.Y.Z`) determine the version. The library source manifest
uses `0.0.0` for local builds. Only the package under `dist/angular-ecmascript-intl`
gets the release version. Releases create no commits or pull requests.

## One-time setup

Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)
for GitHub Actions, repository `json-derulo/angular-ecmascript-intl` and
workflow `release.yml`. Leave the environment blank and enable **npm publish**.
Staging permission alone does not allow direct publication. The workflow
uses OIDC and needs no npm token. Allow GitHub Actions to create `v*` tags
and GitHub releases. Keep branch protection on `main`.

## Publish

1. Check that CI is green and the intended commit is at the tip of `main`.
   To preview a version locally with all tags fetched, run
   `bash .github/scripts/next-version.sh minor` on that commit.
2. Open [Actions → Release](https://github.com/json-derulo/angular-ecmascript-intl/actions/workflows/release.yml)
   and select **Run workflow** on `main`.
3. Choose `patch`, `minor`, `major` or a higher stable version such as `7.2.0`.
   **Running the workflow publishes without another prompt.**

The workflow checks lint, formatting and Chromium tests for both Angular
versions, builds the Angular 21 package, and publishes to npm with provenance.
GitHub creates the tag at the selected commit and generates the
[release notes](https://github.com/json-derulo/angular-ecmascript-intl/releases)
from merged pull requests. Edit the notes on GitHub if needed.

## Recovery

If npm succeeds but GitHub release creation fails, rerun the same job while
the commit is still the tip of `main` and the tag is absent. The workflow
skips publication only when the tarball matches npm's integrity hash.
If the branch has advanced or the tag already exists, verify the published
package and create the missing GitHub release at the original workflow SHA.
Never move a published tag or reuse a version for different contents.
