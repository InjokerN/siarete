@echo off
chcp 936 >nul 2>&1
cd /d "%~dp0"
setlocal enabledelayedexpansion
set NO_COLOR=1

rem ============================================================
rem  编码约定：本文件为 GBK / cp936，勿另存为 UTF-8。
rem  代理：优先 GIT_PROXY_PORT，否则探测 7897 / 10809 / 54777，均未监听则直连。
rem  错误分类：只有网络类错误才重试；确定性错误立即退出，避免误导。
rem
rem  作用：把本地被改动的文件还原成 GitHub 上的版本。
rem  流程：探测改动 -> 确认 -> 存一份 stash -> reset --hard
rem  说明：未跟踪的新文件不会被删除，只在报告里列出来。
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

title SIARETE - 还原

where git >nul 2>&1
if errorlevel 1 goto :fail_nogit

echo ============================================
echo     SIARETE - 还原为 GitHub 版本
echo ============================================
echo.

rem ---------- 1. 前置检查 ----------
echo [1/4] 前置检查 ...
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

rem ---------- 2. fetch ----------
echo.
echo [2/4] 获取远端引用 ...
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

set "TARGET=origin/!CUR_BRANCH!"
git rev-parse --verify --quiet "!TARGET!" >nul 2>&1
if errorlevel 1 (
  echo 失败：远端没有 !TARGET! 分支。
  goto :fail_precheck
)
set "TARGET_SHA="
for /f "delims=" %%S in ('git rev-parse --short "!TARGET!" 2^>nul') do set "TARGET_SHA=%%S"
echo 还原目标：!TARGET!  !TARGET_SHA!

rem ---------- 3. 探测改动 ----------
echo.
echo [3/4] 探测本地被改动的文件 ...
echo --------------------------------------------
set /a DIRTY_N=0
for /f "usebackq delims=" %%F in (`git status --porcelain -uall`) do set /a DIRTY_N+=1
set /a DIFF_N=0
for /f "usebackq delims=" %%F in (`git diff --name-only "!TARGET!" 2^>nul`) do set /a DIFF_N+=1

if !DIFF_N! GTR 0 (
  echo 将被覆盖的文件 !DIFF_N! 个：
  git diff --stat "!TARGET!"
) else (
  echo 与 !TARGET! 无差异。
)
echo.
if !DIRTY_N! GTR 0 (
  echo 当前工作区状态 !DIRTY_N! 项：
  git status --short
) else (
  echo 工作区干净。
)
echo --------------------------------------------

if !DIFF_N! EQU 0 (
  echo.
  echo 本地已与 !TARGET! 一致，无需还原。
  goto :done
)

echo.
echo 即将用 !TARGET! 覆盖上述文件，本地改动会先存入 stash。
echo 未跟踪的新文件不会被删除。
echo 确认请输入 YES，其他任意输入将取消：
set "ANS="
set /p "ANS=  > "
if /i not "!ANS!"=="YES" (
  echo 已取消，未做任何修改。
  goto :done
)

rem ---------- 4. 备份 + 还原 ----------
echo.
echo [4/4] 还原 ...
if !DIRTY_N! GTR 0 (
  git stash push -m "siarete-restore-backup" > "%TEMP%\siarete-stash.log" 2>&1
  if errorlevel 1 (
    type "%TEMP%\siarete-stash.log"
    echo 失败：stash 未成功，已中止，工作区保持原样。
    goto :fail_restore
  )
  echo 本地改动已存入 stash。
)
git reset --hard "!TARGET!" > "%TEMP%\siarete-restore.log" 2>&1
if errorlevel 1 (
  type "%TEMP%\siarete-restore.log"
  echo 失败：reset --hard 未成功。改动仍在 stash 中。
  goto :fail_restore
)
type "%TEMP%\siarete-restore.log"

echo.
echo 还原后状态：
echo --------------------------------------------
git status --short
echo --------------------------------------------
echo.
if !DIRTY_N! GTR 0 (
  echo 提示：被丢弃的改动可用 git stash list 查看，git stash apply stash@{0} 找回。
)
echo ============================================
echo  成功：本地已还原为 !TARGET!  !TARGET_SHA!
echo ============================================
goto :done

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
echo 前置检查未通过，未执行还原。
goto :done_fail
:fail_fetch
echo.
echo 失败：获取远端引用未完成，本地代码未被修改。
echo 疑似代理问题可设置环境变量 GIT_PROXY_PORT=端口。
goto :done_fail
:fail_restore
echo.
echo 还原未完成，请按上方提示处理。
goto :done_fail

:done
echo.
pause
endlocal
exit /b 0

:done_fail
echo.
pause
endlocal
exit /b 1
