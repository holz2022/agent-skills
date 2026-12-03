#!/usr/bin/env bash
# Cloud-first sync for macOS & Linux:
# Pulls latest holz2022/agent-skills and mirrors all cloud-managed skills into
# detected local AI terminal skill directories without touching local-only private skills.
#
# Usage:
#   ./scripts/sync_from_cloud.sh
#   ./scripts/sync_from_cloud.sh --dry-run
#   ./scripts/sync_from_cloud.sh --skip-pull
#   ./scripts/sync_from_cloud.sh --install-cron

set -euo pipefail
export GIT_TERMINAL_PROMPT=0

DRY_RUN=0
SKIP_PULL=0
INSTALL_CRON=0

for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --skip-pull) SKIP_PULL=1 ;;
    --install-cron) INSTALL_CRON=1 ;;
    *)
      echo "Unknown flag: $arg" >&2
      exit 2
      ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
REGISTRY_PATH="$REPO_ROOT/registry.json"
SKILLS_SRC="$REPO_ROOT/skills"

if [ ! -f "$REGISTRY_PATH" ]; then
  echo "ERROR: registry.json not found under $REPO_ROOT" >&2
  exit 1
fi

if [ "$INSTALL_CRON" -eq 1 ]; then
  CRON_TAG="# holz-agent-skills-cloud-sync"
  CRON_LINE="30 10 * * * \"$SCRIPT_DIR/sync_from_cloud.sh\" >/tmp/holz-agent-skills-sync.log 2>&1 $CRON_TAG"
  EXISTING="$(crontab -l 2>/dev/null | grep -v "$CRON_TAG" || true)"
  printf "%s\n%s\n" "$EXISTING" "$CRON_LINE" | sed '/^$/d' | crontab -
  echo "CRON_INSTALLED dailyAt=10:30 script=$SCRIPT_DIR/sync_from_cloud.sh"
  exit 0
fi

if [ "$SKIP_PULL" -eq 0 ]; then
  echo "[1/3] Pulling latest cloud skills & algorithm logs from origin/main..."
  if [ "$DRY_RUN" -eq 0 ]; then
    git -C "$REPO_ROOT" pull --ff-only origin main
  else
    echo "  [dry-run] git -C $REPO_ROOT pull --ff-only origin main"
  fi
fi

# Extract cloud-managed skill names from registry.json using node or python3
if command -v node >/dev/null 2>&1; then
  SKILL_NAMES="$(node -e "const r=require(process.argv[1]); console.log(r.skills.map(s=>s.name).join('\n'));" "$REGISTRY_PATH")"
elif command -v python3 >/dev/null 2>&1; then
  SKILL_NAMES="$(python3 -c "import json,sys; d=json.load(open(sys.argv[1],encoding='utf-8')); print('\n'.join(s['name'] for s in d['skills']))" "$REGISTRY_PATH")"
else
  echo "ERROR: node or python3 is required to parse registry.json" >&2
  exit 1
fi

SKILL_COUNT="$(printf "%s\n" "$SKILL_NAMES" | grep -c . || true)"
echo "[2/3] Loaded $SKILL_COUNT cloud-managed skills from registry.json (cloud-first override enabled)."

CANDIDATE_DIRS=(
  "$HOME/.codex/skills"
  "$HOME/.gemini/config/skills"
  "$HOME/.agents/skills"
  "$HOME/Library/Application Support/kimi-desktop/daimon-share/daimon/skills"
  "$HOME/.config/kimi-desktop/daimon-share/daimon/skills"
  "$HOME/.workbuddy/skills"
  "$HOME/.hermes/skills"
)

ACTIVE_DIRS=()
for d in "${CANDIDATE_DIRS[@]}"; do
  if [ -d "$d" ]; then
    ACTIVE_DIRS+=("$d")
  fi
done

echo "[3/3] Syncing to ${#ACTIVE_DIRS[@]} detected local platform directories (preserving local-only private skills):"

TOTAL_MIRRORED=0
for target in "${ACTIVE_DIRS[@]}"; do
  PLAT_COUNT=0
  while IFS= read -r skill_name; do
    [ -z "$skill_name" ] && continue
    src="$SKILLS_SRC/$skill_name"
    [ ! -d "$src" ] && continue
    dst="$target/$skill_name"
    if [ "$DRY_RUN" -eq 0 ]; then
      mkdir -p "$dst"
      if command -v rsync >/dev/null 2>&1; then
        rsync -a --delete "$src/" "$dst/"
      else
        rm -rf "$dst"
        cp -R "$src" "$dst"
      fi
    fi
    PLAT_COUNT=$((PLAT_COUNT + 1))
  done <<< "$SKILL_NAMES"
  TOTAL_MIRRORED=$((TOTAL_MIRRORED + PLAT_COUNT))
  echo "  OK -> $PLAT_COUNT skills mirrored ($target)"
done

MODE="live"
[ "$DRY_RUN" -eq 1 ] && MODE="dry-run"
echo "CLOUD_SYNC_COMPLETE mode=$MODE platforms=${#ACTIVE_DIRS[@]} totalMirrored=$TOTAL_MIRRORED"
