@echo off
chcp 65001 >nul
echo ========================================
echo   準備網站檔案供 Netlify 部署
echo ========================================
echo.

echo 📦 正在打包網站檔案...
echo.

REM 創建部署資料夾
if exist "netlify-deploy" rmdir /s /q "netlify-deploy"
mkdir "netlify-deploy"

REM 複製必要檔案
echo ✅ 複製 index.html
copy "index.html" "netlify-deploy\" >nul

echo ✅ 複製 styles.css
copy "styles.css" "netlify-deploy\" >nul

echo ✅ 複製 script.js
copy "script.js" "netlify-deploy\" >nul

echo.
echo ========================================
echo 🎉 打包完成！
echo ========================================
echo.
echo 📁 部署檔案位置：
echo    %CD%\netlify-deploy
echo.
echo 📋 下一步：
echo.
echo 1. 打開瀏覽器，前往：
echo    👉 https://app.netlify.com/drop
echo.
echo 2. 將整個 netlify-deploy 資料夾拖曳到網頁上
echo.
echo 3. 等待上傳完成（約10秒）
echo.
echo 4. 獲得分享連結！
echo    格式：https://random-name.netlify.app
echo.
echo 5. （可選）自訂網址：
echo    - 點擊 Site settings
echo    - 點擊 Change site name
echo    - 改成：eddie-memory-academy
echo    - 最終網址：https://eddie-memory-academy.netlify.app
echo.
echo ========================================
echo.

REM 自動打開資料夾
explorer "netlify-deploy"

echo 📂 已自動打開 netlify-deploy 資料夾
echo.
pause
