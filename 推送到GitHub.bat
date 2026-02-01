@echo off
chcp 65001 >nul
echo ========================================
echo   Eddie記憶學院 - GitHub推送工具
echo ========================================
echo.
echo 此工具將幫助你推送兩個版本到GitHub：
echo 1. master分支 - 快速記憶體驗版本
echo 2. nextjs-version分支 - Next.js完整版本
echo.
echo ========================================
echo.

REM 檢查是否已有遠程倉庫
git remote -v | findstr "origin" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ 已檢測到遠程倉庫：
    git remote -v
    echo.
    echo 是否要繼續推送？
    echo 1. 是，推送到現有倉庫
    echo 2. 否，我要設定新的倉庫
    echo.
    set /p choice="請選擇 (1 或 2): "
    
    if "!choice!"=="2" (
        echo.
        echo 移除現有遠程倉庫...
        git remote remove origin
        goto :setup_remote
    )
    goto :push_branches
) else (
    goto :setup_remote
)

:setup_remote
echo.
echo ========================================
echo   設定GitHub遠程倉庫
echo ========================================
echo.
echo 請先在GitHub上創建新倉庫：
echo 1. 前往 https://github.com/new
echo 2. 倉庫名稱：eddie-academy
echo 3. 不要勾選「Initialize with README」
echo 4. 點擊「Create repository」
echo.
echo 創建完成後，請輸入你的GitHub用戶名：
set /p username="GitHub用戶名: "

echo.
echo 正在設定遠程倉庫...
git remote add origin https://github.com/%username%/eddie-academy.git

if %errorlevel% neq 0 (
    echo.
    echo ✗ 設定遠程倉庫失敗！
    echo 請檢查用戶名是否正確。
    pause
    exit /b 1
)

echo ✓ 遠程倉庫設定成功！
echo.

:push_branches
echo ========================================
echo   開始推送分支
echo ========================================
echo.

echo [1/2] 推送 master 分支（快速記憶版本）...
git push -u origin master

if %errorlevel% neq 0 (
    echo.
    echo ✗ 推送master分支失敗！
    echo.
    echo 可能的原因：
    echo 1. 需要GitHub認證（請使用Personal Access Token）
    echo 2. 倉庫不存在或無權限
    echo.
    echo 如何獲取Personal Access Token：
    echo 1. 前往 https://github.com/settings/tokens
    echo 2. 點擊「Generate new token (classic)」
    echo 3. 勾選「repo」權限
    echo 4. 生成並複製token
    echo 5. 推送時用token作為密碼
    echo.
    pause
    exit /b 1
)

echo ✓ master分支推送成功！
echo.

echo [2/2] 推送 nextjs-version 分支（Next.js版本）...
git push -u origin nextjs-version

if %errorlevel% neq 0 (
    echo.
    echo ✗ 推送nextjs-version分支失敗！
    pause
    exit /b 1
)

echo ✓ nextjs-version分支推送成功！
echo.

echo ========================================
echo   🎉 推送完成！
echo ========================================
echo.
echo 兩個版本都已成功推送到GitHub：
echo.
echo 📦 master分支（快速記憶版本）
echo    - 純HTML/CSS/JS
echo    - 可直接部署到GitHub Pages
echo.
echo 📦 nextjs-version分支（Next.js版本）
echo    - 完整的Next.js應用
echo    - 包含資料庫和管理功能
echo.
echo 查看你的倉庫：
for /f "tokens=2" %%i in ('git remote get-url origin') do set repo_url=%%i
echo %repo_url%
echo.
echo ========================================
echo   部署到GitHub Pages（可選）
echo ========================================
echo.
echo 如果要讓快速記憶版本在網路上運行：
echo 1. 前往倉庫的 Settings → Pages
echo 2. Source選擇「Deploy from a branch」
echo 3. Branch選擇「master」
echo 4. 點擊Save
echo.
echo 幾分鐘後即可訪問你的網站！
echo.
pause
