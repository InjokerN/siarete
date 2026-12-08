#!/usr/bin/env bash
# 提交当前改动并推送到远端版本分支。
# 保护：禁止在 master 上操作、禁止 force push / amend；新版本请手动 checkout -b vN。
set -euo pipefail

cd "$(dirname "$0")"

branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$branch" = "HEAD" ]; then
  echo "错误：当前处于 detached HEAD，请先 checkout 版本分支。" >&2
  exit 1
fi
if [ "$branch" = "master" ]; then
  echo "错误：master 是第一版备份，禁止推送。请先 checkout 版本分支（如 v3）。" >&2
  exit 1
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "错误：未配置 origin 远端。" >&2
  exit 1
fi

if [ -z "$(git status --porcelain)" ]; then
  echo "没有需要提交的改动。"
  exit 0
fi

msg="${1:-}"
if [ -z "$msg" ]; then
  msg="update $(date '+%Y-%m-%d %H:%M')"
fi

git add -A
git commit -m "$msg"
git push -u origin "$branch"
echo "已推送到 origin/$branch"
