#!/usr/bin/env bash
set -euo pipefail

stable='(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)'
latest=$(git tag --sort=-version:refname --list 'v*' | grep -E "^v${stable}$" | sed -n '1p') || {
  echo 'No stable vX.Y.Z tag found.' >&2
  exit 1
}
if ! git merge-base --is-ancestor "$latest" HEAD || [[ $(git rev-parse "$latest^{commit}") == "$(git rev-parse HEAD)" ]]; then
  echo "The selected commit must be newer than $latest on main." >&2
  exit 1
fi

IFS=. read -r major minor patch <<< "${latest#v}"
case "$1" in
  patch) next="$major.$minor.$((patch + 1))" ;;
  minor) next="$major.$((minor + 1)).0" ;;
  major) next="$((major + 1)).0.0" ;;
  *)
    next=$1
    if ! [[ "$next" =~ ^${stable}$ ]] || ! printf '%s\n' "${latest#v}" "$next" | sort -V -C -u; then
      echo "Choose patch, minor, major or a stable version higher than $latest." >&2
      exit 1
    fi
    ;;
esac
echo "$next"
