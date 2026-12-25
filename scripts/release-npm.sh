#!/usr/bin/env bash
# Publish @dongocquy/create-agent-rules from this machine.
# npm only: no GitHub Release, no git tag is created or pushed.
#
#   bash scripts/release-npm.sh 2.0.0                   # builds from tag v2.0.0
#   DRY_RUN=1 REF=HEAD bash scripts/release-npm.sh 2.0.0 # test and pack only
set -euo pipefail

VERSION="${1:?usage: release-npm.sh <version, e.g. 2.0.0>}"
VERSION="${VERSION#v}"
REF="${REF:-v$VERSION}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PKG=@dongocquy/create-agent-rules
[[ "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "bad version: $VERSION" >&2; exit 1; }

# Build from a clean checkout of the ref, never from the working tree.
WORK="$(mktemp -d)"
cleanup() { cd "$ROOT"; git -C "$ROOT" worktree remove --force "$WORK/src" >/dev/null 2>&1 || true; rm -rf "$WORK"; }
trap cleanup EXIT
git -C "$ROOT" worktree add -q --detach "$WORK/src" "$REF"
cd "$WORK/src"
COMMIT="$(git rev-parse --short=7 HEAD)"
echo "== building $VERSION from $REF ($COMMIT)"

# Fail before the tests when not logged in.
if [ "${DRY_RUN:-}" != 1 ]; then
  if ! NPM_USER="$(npm whoami)"; then
    echo "npm login required: run 'npm login', then retry" >&2
    exit 1
  fi
  echo "npm user: $NPM_USER"
fi

npm ci --silent --no-audit --no-fund
npm test >"$WORK/test.log" 2>&1 || { cat "$WORK/test.log" >&2; exit 1; }
echo "ok: tests"

cd create-agent-rules
npm version "$VERSION" --no-git-tag-version --allow-same-version >/dev/null
npm pack --pack-destination "$WORK" >/dev/null
TARBALL="$WORK/dongocquy-create-agent-rules-$VERSION.tgz"
tar -tzf "$TARBALL"

# The packed installer must work in an empty project, twice.
mkdir "$WORK/unpacked" "$WORK/project"
tar -xzf "$TARBALL" -C "$WORK/unpacked"
(cd "$WORK/project" && node "$WORK/unpacked/package/index.js" >/dev/null && node "$WORK/unpacked/package/index.js" >/dev/null)
test -s "$WORK/project/.claude/skills/lgm-fix/SKILL.md"
test -s "$WORK/project/.agents/skills/lgm-fix/SKILL.md"
(cd "$WORK/project" && node .claude/skills/lgm-init/init.js --claude >/dev/null)
test -s "$WORK/project/AGENTS.md"
test -s "$WORK/project/.agent_rules/BASE_RULES.md"
echo "ok: install"

if [ "${DRY_RUN:-}" = 1 ]; then
  echo "DRY_RUN: nothing published"
  exit 0
fi

if [ "$(npm view "$PKG@$VERSION" version 2>/dev/null || true)" = "$VERSION" ]; then
  echo "$PKG@$VERSION already published, nothing to do"
  exit 0
fi
read -r -p "Publish $PKG $VERSION to npm? This cannot be undone. Type the version to confirm: " answer
[ "$answer" = "$VERSION" ] || { echo "aborted"; exit 1; }
npm publish "$TARBALL" --access public
echo "== done. The new version can take a while to reach every mirror; do not republish."
echo "$PKG: $(npm view "$PKG" version)"
