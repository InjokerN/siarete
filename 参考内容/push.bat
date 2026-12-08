@echo off
chcp 936 >nul 2>&1
cd /d "%~dp0"
setlocal enabledelayedexpansion
set NO_COLOR=1

rem ============================================================
rem  编码约定：本文件为 GBK / cp936。
rem  cmd.exe 解析 UTF-8 批处理时存在字节错位问题，中文行会
rem  被截断成乱码命令，因此这里统一用 GBK，勿另存为 UTF-8。
rem ============================================================
rem ============================================================
rem  本机经代理访问 GitHub 时，git 默认的 HTTP/2 会触发
rem  "schannel: failed to receive handshake"，统一降为 HTTP/1.1。
rem  这一行同时保证另一台机器拉取本脚本后行为一致。
rem ============================================================
set "GITOPT=-c http.version=HTTP/1.1 -c http.sslBackend=openssl -c http.proxy=http://127.0.0.1:7897 -c https.proxy=http://127.0.0.1:7897"

title CM Crafts - 推送

where git >nul 2>&1
if errorlevel 1 goto :fail_nogit

echo ============================================
echo     CM Crafts and Gifts - 推送到 GitHub
echo ============================================
echo.

echo [1/4] 当前改动：
echo --------------------------------------------
git status --short
echo --------------------------------------------
echo.

set "COMMIT_MSG="
set /p "COMMIT_MSG=提交说明（留空回车 = 按改动文件自动生成）： "

echo.
echo [2/4] 构建并提交 ...
call npm run build >"%TEMP%\cmweb-build.log" 2>&1
if errorlevel 1 goto :fail_build
findstr /i /c:"page(s) built" "%TEMP%\cmweb-build.log"
git add -A

rem  用 status --porcelain 判断，比 diff --cached --quiet 稳：
rem  racy 状态下 diff 会误报「有改动」，随后空提交失败、脚本误报成功。
set "HAS_CHANGES="
for /f "usebackq delims=" %%F in (`git status --porcelain`) do set "HAS_CHANGES=1"
if not defined HAS_CHANGES (
  echo.
  echo 没有需要提交的改动，直接进入同步步骤。
  goto :sync
)

if not defined COMMIT_MSG (
  set "FILE_COUNT=0"
  set "FILE_LIST="
  for /f "usebackq delims=" %%F in (`git diff --cached --name-only`) do (
    set /a FILE_COUNT+=1
    if !FILE_COUNT! LEQ 3 (
      if defined FILE_LIST (
        set "FILE_LIST=!FILE_LIST!, %%F"
      ) else (
        set "FILE_LIST=%%F"
      )
    )
  )
  if !FILE_COUNT! GTR 3 (
    set /a OTHERS=!FILE_COUNT!-3
    set "COMMIT_MSG=Update !FILE_COUNT! files: !FILE_LIST! +!OTHERS! more"
  ) else (
    set "COMMIT_MSG=Update !FILE_COUNT! file(s): !FILE_LIST!"
  )
  echo.
  echo 自动生成的提交说明：!COMMIT_MSG!
)

git commit -m "!COMMIT_MSG!"
if errorlevel 1 (
  git status --porcelain | findstr /r "." >nul
  if errorlevel 1 (
    echo 没有实际改动可提交，继续同步。
    goto :sync
  )
  goto :fail_commit
)
goto :sync

:sync
echo.
echo [3/4] 同步远端最新提交 ...
rem  同拉取脚本：代理偶发 TLS 断连，最多尝试 3 次。
set /a PULL_TRY=0
:sync_retry
git %GITOPT% pull --rebase origin main
if not errorlevel 1 goto :sync_done
set /a PULL_TRY+=1
if !PULL_TRY! GEQ 3 goto :fail_pull
echo.
echo 同步中断（代理偶发断连），2 秒后重试 !PULL_TRY!/3 ...
ping -n 3 127.0.0.1 >nul
goto :sync_retry
:sync_done

echo.
echo [4/4] 推送到 origin/main ...
rem  经代理时偶发 TLS 断连（unexpected eof / handshake failed），
rem  重试一两次基本都能过，因此这里最多尝试 3 次。
set /a PUSH_TRY=0
:push_retry
git %GITOPT% push origin main
if not errorlevel 1 goto :push_done
set /a PUSH_TRY+=1
if !PUSH_TRY! GEQ 3 goto :fail_push
echo.
echo 推送中断（代理偶发断连），2 秒后重试 !PUSH_TRY!/3 ...
ping -n 3 127.0.0.1 >nul
goto :push_retry
:push_done

echo.
echo ============================================
echo  成功：已推送到 GitHub。
echo  Cloudflare 将在 1-2 分钟内重新构建。
echo ============================================
echo.
echo 提示：上线后可用 check-host.net 验证，不要用国内网络直接判断。
goto :end

:fail_nogit
echo.
echo 失败：找不到 git 命令。
echo 请先安装 Git for Windows，或在系统 PATH 中加入 git。
goto :end

:fail_build
echo.
echo 失败：npm run build 未通过。
echo 没有提交、也没有推送，工作区保持原样。
echo 构建日志：%TEMP%\cmweb-build.log
goto :end

:fail_commit
echo.
echo 失败：git commit 未成功。
echo 没有推送。请查看上方报错。
goto :end

:fail_pull
echo.
echo 失败：git pull --rebase 未完成。
echo 本地提交已保存在本机，不会丢失。
echo.
echo 若是冲突：先解决冲突，再运行一次本脚本。
echo 若是 schannel 或 SSL 握手失败：确认代理端口 7897 正在运行，
echo 并检查 git config http.proxy 是否仍指向该端口。
goto :end

:fail_push
echo.
echo 失败：git push 未成功。
echo 本地提交已保存在本机，稍后重新运行本脚本即可。
echo.
echo 常见原因：代理掉线、远端有新提交未同步、账号凭据失效。
goto :end

:end
echo.
pause
endlocal
