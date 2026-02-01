# 創建 GitHub 倉庫步驟

## 🎯 目標
創建 `eddie-academy` GitHub 倉庫，並推送兩個版本：
1. **master 分支**：快速記憶體驗版本
2. **nextjs-version 分支**：Next.js 完整版本

---

## 📋 步驟一：在 GitHub 創建倉庫

### 方法 1：通過網頁創建（推薦）

1. **登入 GitHub**
   - 前往 https://github.com
   - 使用你的帳號 `youcan689` 登入

2. **創建新倉庫**
   - 點擊右上角的 `+` 號
   - 選擇 `New repository`

3. **填寫倉庫資訊**
   ```
   Repository name: eddie-academy
   Description: Eddie記憶學院 - 7倍速記憶法互動體驗網站
   
   ⚠️ 重要設定：
   ✅ Public（公開）
   ❌ 不要勾選 "Add a README file"
   ❌ 不要勾選 "Add .gitignore"
   ❌ 不要勾選 "Choose a license"
   ```

4. **點擊 Create repository**

---

## 📋 步驟二：推送本地代碼到 GitHub

### 創建倉庫後，GitHub 會顯示指令，但我們已經有本地倉庫了，所以執行：

```powershell
# 1. 確認當前在 master 分支
git branch

# 2. 推送 master 分支（快速記憶版本）
git push -u origin master

# 3. 推送 nextjs-version 分支（Next.js 版本）
git push -u origin nextjs-version
```

---

## 📋 步驟三：設定分支標籤（可選）

在 GitHub 網頁上：

1. **為 master 分支添加標籤**
   - 進入倉庫頁面
   - 點擊 `Releases` → `Create a new release`
   - Tag: `v1.0-quick-memory`
   - Title: `快速記憶體驗版本 v1.0`
   - Description: `純 HTML/CSS/JS 互動式記憶力挑戰網站`

2. **為 nextjs-version 分支添加標籤**
   - 切換到 `nextjs-version` 分支
   - 點擊 `Releases` → `Create a new release`
   - Tag: `v1.0-nextjs`
   - Title: `Next.js 完整版本 v1.0`
   - Description: `企業級 Next.js + Prisma 完整功能網站`

---

## 🚀 完成後的倉庫結構

```
https://github.com/youcan689/eddie-academy
│
├── 🌿 master 分支
│   └── 快速記憶體驗版本（HTML/CSS/JS）
│
└── 🌿 nextjs-version 分支
    └── Next.js 完整版本
```

---

## ✅ 驗證推送成功

1. 訪問 https://github.com/youcan689/eddie-academy
2. 應該看到 `master` 分支的內容
3. 點擊分支選擇器，切換到 `nextjs-version`
4. 應該看到 Next.js 版本的內容

---

## 🎨 可選：啟用 GitHub Pages（部署快速記憶版本）

1. 進入倉庫 Settings
2. 左側選單找到 `Pages`
3. Source 選擇 `master` 分支
4. 點擊 Save
5. 等待幾分鐘後，網站會部署到：
   ```
   https://youcan689.github.io/eddie-academy/
   ```

---

## 📞 如果遇到問題

### 問題 1：推送時要求輸入帳號密碼
**解決方案**：GitHub 已不支援密碼推送，需要使用 Personal Access Token

1. 前往 GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. 點擊 `Generate new token (classic)`
3. 勾選 `repo` 權限
4. 生成後複製 token
5. 推送時，帳號輸入 `youcan689`，密碼輸入剛才的 token

### 問題 2：推送被拒絕
**解決方案**：
```powershell
git pull origin master --rebase
git push origin master
```

---

## 🎯 下一步

推送成功後，你可以：
1. ✅ 在 GitHub 上查看兩個版本的代碼
2. ✅ 部署 master 分支到 GitHub Pages（免費）
3. ✅ 部署 nextjs-version 到 Vercel（免費）
4. ✅ 分享網站給朋友體驗

---

**準備好了嗎？現在就去 GitHub 創建倉庫吧！** 🚀
