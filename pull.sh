#!/usr/bin/env bash
# 拉取当前版本分支的最新代码（在家 / 公司之间同步）
set -euo pipefail

cd "$(dirname "$0")"

branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$branch" = "HEAD" ]; then
  echo "错误：当前处于 detached HEAD，请先 checkout 版本分支。" >&2
  exit 1
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "错误：未配置 origin 远端。" >&2
  exit 1
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "错误：工作区有未提交改动。请先运行 ./push.sh \"说明\" 或手动 stash。" >&2
  exit 1
fi

git fetch origin
if ! git show-ref --verify --quiet "refs/remotes/origin/$branch"; then
  echo "错误：远端没有分支 $branch。确认分支名，或先在另一台机器推送该分支。" >&2
  exit 1
fi

git pull --rebase origin "$branch"
echo "已同步 origin/$branch"
