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
rem  与 push.bat 相同：经代理访问 GitHub 时 HTTP/2 会握手失败，
rem  统一使用 HTTP/1.1，保证两台机器行为一致。
rem ============================================================
set "GITOPT=-c http.version=HTTP/1.1 -c http.sslBackend=openssl -c http.proxy=http://127.0.0.1:7897 -c https.proxy=http://127.0.0.1:7897"

title CM Crafts - 拉取

where git >nul 2>&1
if errorlevel 1 goto :fail_nogit

echo ============================================
echo     CM Crafts and Gifts - 从 GitHub 拉取
echo ============================================
echo.

echo [1/2] 拉取 origin/main 最新提交 ...
rem  同 push.bat：代理偶发 TLS 断连，最多尝试 3 次。
set /a PULL_TRY=0
:pull_retry
git %GITOPT% pull --rebase origin main
if not errorlevel 1 goto :pull_done
set /a PULL_TRY+=1
if !PULL_TRY! GEQ 3 goto :fail_pull
echo.
echo 拉取中断（代理偶发断连），2 秒后重试 !PULL_TRY!/3 ...
ping -n 3 127.0.0.1 >nul
goto :pull_retry
:pull_done

echo.
echo [2/2] 当前状态：
echo --------------------------------------------
git status --short
echo --------------------------------------------
echo.
echo 已是最新，可以开始工作。

rem --- readme.md / PAGE_INDEX.md / agent.md 都在本仓库内，无需额外同步 ---

:done
echo.
pause
endlocal
exit /b 0

:fail_nogit
echo.
echo 失败：找不到 git 命令。
echo 请先安装 Git for Windows，或在系统 PATH 中加入 git。
exit /b 1

:fail_pull
echo.
echo 失败：拉取未完成，请查看上方报错。
echo.
echo 若提示有未提交的改动，先运行 push.bat 提交，再重新运行本脚本。
echo 若提示 schannel 或 SSL 握手失败，请确认代理端口 7897 正在运行。
pause
endlocal
exit /b 1
