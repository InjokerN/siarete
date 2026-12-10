@echo off
chcp 936 >nul 2>&1
cd /d "%~dp0"
setlocal enabledelayedexpansion
set NO_COLOR=1

rem ============================================================
rem  编码约定：本文件为 GBK / cp936，勿另存为 UTF-8。
rem  代理：优先 GIT_PROXY_PORT，否则探测 7897 / 10809 / 54777，均未监听则直连。
rem  错误分类：只有网络类错误才重试；确定性错误立即退出，避免误导。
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
echo     SIARETE - 推送到 GitHub
echo ============================================
echo.

rem ---------- 1. 前置检查 ----------
echo [1/5] 前置检查 ...
set "CUR_BRANCH="
for /f "delims=" %%B in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "CUR_BRANCH=%%B"
if not defined CUR_BRANCH (
  echo 失败：无法读取当前分支，请确认在 Git 仓库目录运行。
  goto :fail_precheck
)
if "!CUR_BRANCH!"=="HEAD" (
  echo 失败：当前处于 detached HEAD，请先 git checkout main。
  goto :fail_precheck
)
git remote get-url origin >nul 2>&1
if errorlevel 1 (
  echo 失败：未配置 origin 远端。
  goto :fail_precheck
)
echo 通过：当前分支 !CUR_BRANCH!。

rem ---------- 2. fetch + 分支确认/自愈 ----------
echo.
echo [2/5] 获取远端引用并确认分支 ...
set /a FETCH_TRY=0
:fetch_retry
git %GITOPT% fetch origin > "%TEMP%\siarete-fetch.log" 2>&1
set "RC=!ERRORLEVEL!"
type "%TEMP%\siarete-fetch.log"
if "!RC!"=="0" goto :fetch_done
call :is_network_error "%TEMP%\siarete-fetch.log"
if "!NETWORK_ERR!"=="0" (
  echo 获取失败（非网络问题），不再重试。
  goto :fail_fetch
)
set /a FETCH_TRY+=1
if !FETCH_TRY! GEQ 3 goto :fail_fetch
echo 获取中断（疑似网络），2 秒后重试 !FETCH_TRY!/3 ...
ping -n 3 127.0.0.1 >nul
goto :fetch_retry
:fetch_done

git show-ref --verify --quiet "refs/remotes/origin/!CUR_BRANCH!"
if not errorlevel 1 (
  echo 分支 !CUR_BRANCH! 在远端存在。
  goto :branch_ready
)
echo 当前分支 !CUR_BRANCH! 在远端不存在（旧分支已删除），自动切换到 main ...
git show-ref --verify --quiet "refs/remotes/origin/main"
if errorlevel 1 (
  echo 失败：远端也没有 main 分支，无法自动切换。
  goto :fail_precheck
)
git show-ref --verify --quiet "refs/heads/main"
if not errorlevel 1 (
  git checkout main
) else (
  git checkout -b main origin/main
)
if errorlevel 1 (
  echo 失败：自动切换到 main 失败，请手动处理未提交改动后重试。
  goto :fail_precheck
)
set "CUR_BRANCH=main"
echo 已切换到 main，未提交改动已带过来。
:branch_ready

rem ---------- 3. 当前改动 + 提交说明 ----------
echo.
echo [3/5] 当前改动：
echo --------------------------------------------
git status --short
echo --------------------------------------------
echo.
set "COMMIT_MSG="
set /p "COMMIT_MSG=提交说明（留空回车 = 按改动文件自动生成）： "

echo.
echo [4/5] 构建并提交 ...
call npm run build > "%TEMP%\siarete-build.log" 2>&1
if errorlevel 1 goto :fail_build
findstr /i /c:"page(s) built" "%TEMP%\siarete-build.log"
git add -A

rem racy 状态下 diff 会误报，用 status --porcelain 判断是否真有改动
set "HAS_CHANGES="
for /f "delims=" %%F in ('git status --porcelain') do set "HAS_CHANGES=1"
if not defined HAS_CHANGES (
  echo 没有需要提交的改动，直接进入同步。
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
  echo 自动生成的提交说明：!COMMIT_MSG!
)
git commit -m "!COMMIT_MSG!"
if errorlevel 1 goto :fail_commit

rem ---------- 4. 同步 ----------
:sync
echo.
echo 同步远端 origin/!CUR_BRANCH! ...
set /a PULL_TRY=0
:sync_retry
git %GITOPT% pull --rebase origin !CUR_BRANCH! > "%TEMP%\siarete-sync.log" 2>&1
set "RC=!ERRORLEVEL!"
type "%TEMP%\siarete-sync.log"
if "!RC!"=="0" goto :sync_done
call :is_network_error "%TEMP%\siarete-sync.log"
if "!NETWORK_ERR!"=="0" (
  echo 同步失败（非网络问题，如冲突），不再重试。
  goto :fail_pull
)
set /a PULL_TRY+=1
if !PULL_TRY! GEQ 3 goto :fail_pull
echo 同步中断（疑似网络），2 秒后重试 !PULL_TRY!/3 ...
ping -n 3 127.0.0.1 >nul
goto :sync_retry
:sync_done

rem ---------- 5. 推送 ----------
echo.
echo [5/5] 推送到 origin/!CUR_BRANCH! ...
rem 优先用 gh 登录凭据直连，避免 Windows 凭据管理器弹窗挂起。
set "PUSH_TARGET=origin !CUR_BRANCH!"
for /f "delims=" %%T in ('gh auth token 2^>nul') do set "PUSH_TARGET=https://x-access-token:%%T@github.com/InjokerN/siarete.git !CUR_BRANCH!"
set /a PUSH_TRY=0
:push_retry
git %GITOPT% push %PUSH_TARGET% > "%TEMP%\siarete-push.log" 2>&1
set "RC=!ERRORLEVEL!"
type "%TEMP%\siarete-push.log"
if "!RC!"=="0" goto :push_done
call :is_network_error "%TEMP%\siarete-push.log"
if "!NETWORK_ERR!"=="0" (
  echo 推送失败（非网络问题，如凭据失效/远端拒绝），不再重试。
  goto :fail_push
)
set /a PUSH_TRY+=1
if !PUSH_TRY! GEQ 3 goto :fail_push
echo 推送中断（疑似网络），2 秒后重试 !PUSH_TRY!/3 ...
ping -n 3 127.0.0.1 >nul
goto :push_retry
:push_done

rem 用 URL 推送不会更新本地 remote-tracking 引用，补一次 fetch
git %GITOPT% fetch origin !CUR_BRANCH! >nul 2>&1

echo.
echo ============================================
echo  成功：源码已推送到 GitHub !CUR_BRANCH! 分支。
echo ============================================
echo.
echo 提示：GitHub Actions 会自动构建并部署到 Pages。
echo       推送后可在 https://github.com/InjokerN/siarete/actions 查看部署状态。
goto :end

rem ========== 子程序：判断是否网络类错误 ==========
:is_network_error
set "NETWORK_ERR=0"
findstr /i /c:"SSL" /c:"TLS" /c:"handshake" /c:"timed out" /c:"timeout" /c:"connection reset" /c:"Failed to connect" /c:"Recv failure" /c:"RPC failed" /c:"early EOF" /c:"Could not resolve proxy" /c:"curl" /c:"network" /c:"proxy" "%~1" >nul 2>&1
if not errorlevel 1 set "NETWORK_ERR=1"
exit /b 0

rem ========== 失败出口 ==========
:fail_nogit
echo.
echo 失败：找不到 git 命令。请先安装 Git for Windows。
goto :done_fail
:fail_precheck
echo.
echo 前置检查未通过，未执行推送。
goto :done_fail
:fail_build
echo.
echo 失败：npm run build 未通过。没有提交、也没有推送，工作区保持原样。
echo 构建日志：%TEMP%\siarete-build.log
goto :done_fail
:fail_commit
echo.
echo 失败：git commit 未成功，没有推送。请查看上方报错。
goto :done_fail
:fail_fetch
echo.
echo 失败：获取远端引用未完成。疑似代理问题可设置 GIT_PROXY_PORT。
goto :done_fail
:fail_pull
echo.
echo 失败：同步远端未完成。若是冲突，请解决后重跑；本地提交不会丢失。
goto :done_fail
:fail_push
echo.
echo 失败：推送未完成。本地提交已保存在本机，稍后重跑即可。
echo 常见原因：凭据失效、远端拒绝、代理掉线。
goto :done_fail

:end
echo.
pause
endlocal
exit /b 0

:done_fail
echo.
pause
endlocal
exit /b 1
