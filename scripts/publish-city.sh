#!/usr/bin/env bash
# Publishes city-page commits to the live site, and nothing else that is waiting on `main`.
# Usage: scripts/publish-city.sh <commit> [<commit> ...]   (oldest first)
# Copies the commits onto `production` in a temporary folder, runs every check on a production build,
# then pushes. Any failed check stops it before the push.
set -euo pipefail
[ $# -ge 1 ] || { echo "Give at least one commit"; exit 1; }
root=$(git rev-parse --show-toplevel); tmp=$(mktemp -d)
trap 'cd "$root"; git worktree remove --force "$tmp/w" 2>/dev/null || true' EXIT
git fetch -q origin production
git worktree add -q --detach "$tmp/w" origin/production
cd "$tmp/w"; ln -s "$root/node_modules" node_modules
git cherry-pick -x "$@"
export SITE_MODE=production
npm run -s build
npx astro check
npm run -s audit:seo
node scripts/city-overlap.mjs
node scripts/guard.mjs --target production
git add data/content-ledger.json data/changed-urls.json
git diff --cached --quiet || git commit -qm "Content ledger update for city page"
echo "Changes going live:"; git diff --stat origin/production HEAD
[ "${DRY_RUN:-}" = 1 ] && { echo "Dry run: nothing pushed."; exit 0; }
git push origin HEAD:production
