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

title SIARETE - 拉取

where git >nul 2>&1
if errorlevel 1 goto :fail_nogit

echo ============================================
echo     SIARETE - 从 GitHub 拉取
echo ============================================
echo.

rem ---------- 1. 前置检查（恢复原 pull.sh 的保护）----------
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
set "IS_DIRTY="
for /f "delims=" %%F in ('git status --porcelain') do set "IS_DIRTY=1"
if defined IS_DIRTY (
  echo 失败：工作区有未提交改动，拉取已中止（不会重试）。
  echo 请先运行 push.bat 提交，或手动 stash 后再拉取。
  git status --short
  goto :fail_precheck
)
echo 通过：当前分支 !CUR_BRANCH!，工作区干净。

rem ---------- 2. fetch + 分支确认/自愈 ----------
echo.
echo [2/4] 获取远端引用并确认分支 ...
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
  echo 失败：自动切换到 main 失败，请手动执行 git checkout main。
  goto :fail_precheck
)
set "CUR_BRANCH=main"
echo 已切换到 main。
:branch_ready

rem ---------- 3. pull --rebase ----------
echo.
echo [3/4] 拉取并 rebase origin/!CUR_BRANCH! ...
set /a PULL_TRY=0
:pull_retry
git %GITOPT% pull --rebase origin !CUR_BRANCH! > "%TEMP%\siarete-pull.log" 2>&1
set "RC=!ERRORLEVEL!"
type "%TEMP%\siarete-pull.log"
if "!RC!"=="0" goto :pull_done
call :is_network_error "%TEMP%\siarete-pull.log"
if "!NETWORK_ERR!"=="0" (
  echo 拉取失败（非网络问题，如冲突），不再重试。
  goto :fail_pull
)
set /a PULL_TRY+=1
if !PULL_TRY! GEQ 3 goto :fail_pull
echo 拉取中断（疑似网络），2 秒后重试 !PULL_TRY!/3 ...
ping -n 3 127.0.0.1 >nul
goto :pull_retry
:pull_done

rem ---------- 4. 状态 ----------
echo.
echo [4/4] 当前状态：
echo --------------------------------------------
git status --short
echo --------------------------------------------
echo.
echo 已同步 origin/!CUR_BRANCH!，可以开始工作。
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
echo 前置检查未通过，未执行拉取。
goto :done_fail
:fail_fetch
echo.
echo 失败：获取远端引用未完成，本地代码未被修改。
echo 疑似代理问题可设置环境变量 GIT_PROXY_PORT=端口。
goto :done_fail
:fail_pull
echo.
echo 失败：拉取未完成。若是 rebase 冲突，请解决后重跑；本地提交不会丢失。
echo 疑似代理问题可设置环境变量 GIT_PROXY_PORT=端口。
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
