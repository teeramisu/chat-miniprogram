@echo off
chcp 65001 >nul
cd /d "%~dp0"

where git >nul 2>&1
if errorlevel 1 (
  echo [错误] 未找到 git。请先安装 Git for Windows: https://git-scm.com/download/win
  echo 安装时勾选 "Git from the command line"，装好后重新打开终端再运行本脚本。
  pause
  exit /b 1
)

git init
git add -A
git status
git commit -m "feat: 微信大厅聊天小程序 + FastAPI WebSocket 后端"
if errorlevel 1 (
  echo 若无变更可提交，可忽略 commit 报错。
)

git branch -M main 2>nul
git remote remove origin 2>nul
git remote add origin https://github.com/teeramisu/chat-miniprogram.git
echo.
echo 即将推送到 GitHub，可能需要浏览器登录或输入 Personal Access Token。
git push -u origin main
if errorlevel 1 (
  echo.
  echo 若提示仓库不存在，请先在 https://github.com/new 创建空仓库 chat-miniprogram（用户 teeramisu）。
  pause
  exit /b 1
)

echo.
echo 完成: https://github.com/teeramisu/chat-miniprogram
pause
