#!/usr/bin/env bash
# ソフトウェアファクトリーを1サイクル実行する（cron から呼ぶ想定）。
#   使い方: scripts/factory/run.sh
#   ログ:   .factory/logs/YYYYmmdd-HHMMSS.log
#
# 課金について: Claude のサブスクリプションでログインした Claude Code を使う。
# API の従量課金を避けるため、ANTHROPIC_API_KEY は必ず外して実行する。
set -euo pipefail

REPO_DIR="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$REPO_DIR"

# cron は PATH がほぼ空なので、node（nvm）と claude の場所を通す
export PATH="$HOME/.local/bin:$HOME/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
if [ -s "$HOME/.nvm/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "$HOME/.nvm/nvm.sh"
  nvm use --silent >/dev/null 2>&1 || true
fi

unset ANTHROPIC_API_KEY ANTHROPIC_AUTH_TOKEN

# GitHub 操作には、このリポジトリだけに権限を絞った fine-grained token を使う。
# gh も git（credential helper が gh）も GH_TOKEN を優先するので、
# ~/.config/gh の全権トークンは使われない。
FACTORY_GH_TOKEN_FILE="${FACTORY_GH_TOKEN_FILE:-$HOME/.config/factory/gh-token}"
if [ ! -s "$FACTORY_GH_TOKEN_FILE" ]; then
  echo "$(date '+%F %T') $FACTORY_GH_TOKEN_FILE が見つからないため中止します" >&2
  exit 1
fi
GH_TOKEN="$(cat "$FACTORY_GH_TOKEN_FILE")"
export GH_TOKEN

# 同時に2つ動かないようにする（前回がまだ実行中ならスキップ）
LOCK_FILE="${XDG_RUNTIME_DIR:-/tmp}/software-factory-$(basename "$REPO_DIR").lock"
exec 9>"$LOCK_FILE"
if ! flock -n 9; then
  echo "$(date '+%F %T') 前回の実行が終わっていないためスキップします"
  exit 0
fi

LOG_DIR="$REPO_DIR/.factory/logs"
mkdir -p "$LOG_DIR"
LOG_FILE="$LOG_DIR/$(date '+%Y%m%d-%H%M%S').log"

# 古いログは30日で削除
find "$LOG_DIR" -name '*.log' -mtime +30 -delete 2>/dev/null || true

ALLOWED_TOOLS=(
  "Read" "Edit" "Write" "Glob" "Grep" "Agent"
  "Bash(git:*)" "Bash(gh:*)" "Bash(npm:*)" "Bash(npx:*)"
)

{
  echo "=== factory start: $(date '+%F %T') ==="
  # 暴走防止のため最長2時間で打ち切る
  status=0
  timeout 2h claude -p "/factory" \
    --permission-mode acceptEdits \
    --allowedTools "${ALLOWED_TOOLS[@]}" || status=$?
  echo "=== factory end: $(date '+%F %T') (exit $status) ==="
} >>"$LOG_FILE" 2>&1 || true
