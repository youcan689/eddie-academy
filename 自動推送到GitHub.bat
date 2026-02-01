@echo off
chcp 65001 >nul
echo ========================================
echo   Eddie記憶學院 - GitHub 推送工具
echo ========================================
echo.

echo 📋 準備推送兩個版本到 GitHub...
echo.
echo ✅ master 分支 = 快速記憶體驗版本
echo ✅ nextjs-version 分支 = Next.js 完整版本
echo.

echo ========================================
echo 步驟 1: 檢查 Git 狀態
echo ========================================
git status
echo.

echo ========================================
echo 步驟 2: 推送 master 分支（快速記憶版本）
echo ========================================
echo 正在推送 master 分支...
git push -u origin master
if %errorlevel% neq 0 (
    echo.
    echo ❌ 推送失敗！
    echo.
    echo 可能的原因：
    echo 1. GitHub 倉庫還未創建
    echo 2. 需要登入 GitHub 帳號
    echo 3. 網路連線問題
    echo.
    echo 📖 請查看「創建GitHub倉庫步驟.md」了解如何創建倉庫
    echo.
    pause
    exit /b 1
)
echo ✅ master 分支推送成功！
echo.

echo ========================================
echo 步驟 3: 推送 nextjs-version 分支（Next.js 版本）
echo ========================================
echo 正在推送 nextjs-version 分支...
git push -u origin nextjs-version
if %errorlevel% neq 0 (
    echo ❌ nextjs-version 分支推送失敗！
    pause
    exit /b 1
)
echo ✅ nextjs-version 分支推送成功！
echo.

echo ========================================
echo 🎉 推送完成！
echo ========================================
echo.
echo 兩個版本都已成功推送到 GitHub：
echo.
echo 📦 倉庫地址：
echo    https://github.com/youcan689/eddie-academy
echo.
echo 🌿 master 分支（快速記憶版本）：
echo    https://github.com/youcan689/eddie-academy/tree/master
echo.
echo 🌿 nextjs-version 分支（Next.js 版本）：
echo    https://github.com/youcan689/eddie-academy/tree/nextjs-version
echo.
echo 🚀 下一步：
echo    1. 訪問 GitHub 查看代碼
echo    2. 啟用 GitHub Pages 部署 master 分支
echo    3. 部署 nextjs-version 到 Vercel
echo.
pause
