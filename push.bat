@echo off
chcp 936 >nul 2>&1
cd /d "%~dp0"
setlocal enabledelayedexpansion
set NO_COLOR=1

rem ============================================================
rem  编码约定：本文件为 GBK / cp936。
rem  cmd.exe 解析 UTF-8 批处理时中文行会被截断成乱码命令，
rem  因此这里统一用 GBK，勿另存为 UTF-8。
rem ============================================================
rem  经代理访问 GitHub 时 HTTP/2 会握手失败，统一降为 HTTP/1.1。
rem  代理端口自动探测：优先环境变量 GIT_PROXY_PORT，否则依次尝试
rem  常见端口 7897 / 10809 / 54777，均未监听则直连。
rem ============================================================
set "PROXY_PORT="
if defined GIT_PROXY_PORT set "PROXY_PORT=%GIT_PROXY_PORT%"
if not defined PROXY_PORT (
  for %%P in (7897 10809 54777) do (
    if not defined PROXY_PORT (
      netstat -ano | findstr /r /c:"LISTENING" | findstr /c:":%%P " >nul 2>&1 && set "PROXY_PORT=%%P"
    )
  )
)

set "PROXY_OPT="
if defined PROXY_PORT (
  set "PROXY_OPT=-c http.proxy=http://127.0.0.1:!PROXY_PORT! -c https.proxy=http://127.0.0.1:!PROXY_PORT!"
  echo 使用代理端口 !PROXY_PORT!
) else (
  echo 未检测到代理端口，尝试直连。
)
set "GITOPT=-c http.version=HTTP/1.1 -c http.sslBackend=openssl !PROXY_OPT!"

title SIARETE - 推送

where git >nul 2>&1
if errorlevel 1 goto :fail_nogit

echo ============================================
echo     SIARETE - 推送到 GitHub (main)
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
call npm run build >"%TEMP%\siarete-build.log" 2>&1
if errorlevel 1 goto :fail_build
findstr /i /c:"page(s) built" "%TEMP%\siarete-build.log"
git add -A

rem 用 status --porcelain 判断，比 diff --cached --quiet 稳：
rem racy 状态下 diff 会误报「有改动」，随后空提交失败、脚本误报成功。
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
echo [3/4] 同步远端 main 最新提交 ...
rem 代理偶发 TLS 断连，最多尝试 3 次。
set /a PULL_TRY=0
:sync_retry
git %GITOPT% pull --rebase origin main
if not errorlevel 1 goto :sync_done
set /a PULL_TRY+=1
if !PULL_TRY! GEQ 3 goto :fail_pull
echo.
echo 同步中断，2 秒后重试 !PULL_TRY!/3 ...
ping -n 3 127.0.0.1 >nul
goto :sync_retry
:sync_done

echo.
echo [4/4] 推送到 origin/main ...
rem 优先用 gh 登录凭据直连，避免 Windows 凭据管理器弹窗挂起。
set "PUSH_TARGET=origin main"
for /f "delims=" %%T in ('gh auth token 2^>nul') do set "PUSH_TARGET=https://x-access-token:%%T@github.com/InjokerN/siarete.git main"
rem 代理偶发 TLS 断连，最多尝试 3 次。
set /a PUSH_TRY=0
:push_retry
git %GITOPT% push %PUSH_TARGET%
if not errorlevel 1 goto :push_done
set /a PUSH_TRY+=1
if !PUSH_TRY! GEQ 3 goto :fail_push
echo.
echo 推送中断，2 秒后重试 !PUSH_TRY!/3 ...
ping -n 3 127.0.0.1 >nul
goto :push_retry
:push_done

rem 用 URL 推送不会更新本地 remote-tracking 引用，补一次 fetch 保持状态一致。
git %GITOPT% fetch origin main

echo.
echo ============================================
echo  成功：源码已推送到 GitHub main 分支。
echo ============================================
echo.
echo 提示：本脚本只推送源码；GitHub Actions 会自动构建并部署到 Pages。
echo       推送后可在 https://github.com/InjokerN/siarete/actions 查看部署状态。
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
echo 构建日志：%TEMP%\siarete-build.log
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
echo 若是 SSL 握手失败：可设置环境变量 GIT_PROXY_PORT 指定代理端口。
goto :end

:fail_push
echo.
echo 失败：git push 未成功。
echo 本地提交已保存在本机，稍后重新运行本脚本即可。
echo.
echo 常见原因：代理掉线、远端有新提交未同步、账号凭据失效。
echo 可用 set GIT_PROXY_PORT=端口 指定代理端口。
goto :end

:end
echo.
pause
endlocal
