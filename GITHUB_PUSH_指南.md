# 推送到GitHub指南

## 📦 已準備好的Git倉庫

你的專案已經準備好兩個版本：

### ✅ 已完成的Git提交

1. **`master` 分支** - 快速記憶體驗版本
   - 純HTML/CSS/JS互動式網站
   - 包含記憶力挑戰功能
   - 提交訊息：「feat: 新增快速記憶體驗版本 - 互動式記憶力挑戰網站」

2. **`nextjs-version` 分支** - Next.js完整版本
   - 完整的Next.js應用
   - 包含資料庫、API、管理後台
   - 提交訊息：「feat: Next.js完整版本 - Eddie記憶學院網站」

---

## 🚀 推送到GitHub的步驟

### 步驟1：在GitHub上創建新倉庫

1. 前往 https://github.com/new
2. 倉庫名稱輸入：`eddie-academy` 或 `eddie-memory-academy`
3. **不要**勾選「Initialize this repository with a README」
4. 點擊「Create repository」

### 步驟2：連接到GitHub倉庫

在終端機執行以下命令（請替換 `YOUR_USERNAME` 為你的GitHub用戶名）：

```bash
cd d:/oocoding/eddie-academy

# 添加遠程倉庫
git remote add origin https://github.com/YOUR_USERNAME/eddie-academy.git

# 或使用SSH（如果你有設定SSH金鑰）
# git remote add origin git@github.com:YOUR_USERNAME/eddie-academy.git
```

### 步驟3：推送兩個分支

```bash
# 推送主分支（快速記憶版本）
git push -u origin master

# 推送Next.js版本分支
git push -u origin nextjs-version
```

### 步驟4：設定分支說明（可選）

在GitHub網站上：
1. 進入你的倉庫
2. 點擊「Settings」→「Branches」
3. 可以設定 `master` 為預設分支（快速記憶版本）

---

## 📋 快速命令參考

### 一次性推送所有分支

```bash
cd d:/oocoding/eddie-academy
git remote add origin https://github.com/YOUR_USERNAME/eddie-academy.git
git push -u origin master
git push -u origin nextjs-version
```

### 查看當前狀態

```bash
# 查看所有分支
git branch -a

# 查看遠程倉庫
git remote -v

# 查看提交歷史
git log --oneline --all --graph
```

### 切換分支

```bash
# 切換到快速記憶版本
git checkout master

# 切換到Next.js版本
git checkout nextjs-version
```

---

## 🌐 GitHub Pages部署（可選）

如果你想要讓快速記憶版本直接在網路上運行：

### 部署master分支到GitHub Pages

1. 在GitHub倉庫頁面，點擊「Settings」
2. 左側選單點擊「Pages」
3. Source選擇「Deploy from a branch」
4. Branch選擇「master」，資料夾選擇「/ (root)」
5. 點擊「Save」

幾分鐘後，你的網站會發布在：
```
https://YOUR_USERNAME.github.io/eddie-academy/
```

---

## 📝 兩個版本的說明

### Master分支 - 快速記憶體驗版本
**檔案：**
- `index.html` - 主頁面
- `styles.css` - 樣式
- `script.js` - 互動功能
- `開啟網站.bat` - 快速啟動工具
- `README.md` - 使用說明

**特點：**
- ✅ 無需安裝任何依賴
- ✅ 雙擊index.html即可使用
- ✅ 適合快速展示和分享
- ✅ 可直接部署到GitHub Pages

**適用場景：**
- 快速展示給客戶
- 分享給朋友體驗
- 作為行銷落地頁

### nextjs-version分支 - Next.js完整版本
**檔案：**
- `app/` - Next.js應用頁面
- `src/` - API路由和工具函數
- `prisma/` - 資料庫架構和遷移
- `package.json` - 依賴管理

**特點：**
- ✅ 完整的後端功能
- ✅ 資料庫整合
- ✅ 學員管理系統
- ✅ 課程預約功能

**適用場景：**
- 正式營運的網站
- 需要管理學員資料
- 需要預約和報名功能

---

## 🔐 認證設定

如果推送時需要輸入帳號密碼：

### 使用Personal Access Token（推薦）

1. 前往 https://github.com/settings/tokens
2. 點擊「Generate new token」→「Generate new token (classic)」
3. 勾選 `repo` 權限
4. 生成token並複製
5. 推送時，用戶名輸入你的GitHub用戶名，密碼輸入token

### 或設定SSH金鑰

參考：https://docs.github.com/en/authentication/connecting-to-github-with-ssh

---

## 📊 倉庫結構預覽

```
eddie-academy/
├── master 分支（快速記憶版本）
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── 開啟網站.bat
│   └── README.md
│
└── nextjs-version 分支（Next.js版本）
    ├── app/
    ├── src/
    ├── prisma/
    ├── package.json
    └── 所有Next.js相關檔案
```

---

## ✅ 檢查清單

推送前確認：
- [ ] 已在GitHub創建新倉庫
- [ ] 已複製倉庫URL
- [ ] 已執行 `git remote add origin`
- [ ] 已執行 `git push -u origin master`
- [ ] 已執行 `git push -u origin nextjs-version`
- [ ] 在GitHub上確認兩個分支都存在

---

## 🆘 常見問題

### Q: 推送時出現 "Permission denied"
A: 檢查你的GitHub認證設定，使用Personal Access Token或SSH金鑰

### Q: 推送時出現 "remote origin already exists"
A: 執行 `git remote remove origin` 然後重新添加

### Q: 想要修改提交訊息
A: 如果還沒推送，可以用 `git commit --amend -m "新訊息"`

### Q: 想要在兩個分支之間同步某些檔案
A: 使用 `git checkout nextjs-version -- 檔案名稱`

---

## 📞 需要協助？

如果遇到任何問題，請告訴我你的：
1. GitHub用戶名
2. 遇到的錯誤訊息
3. 執行的命令

我會幫你解決！

---

**準備好了嗎？開始推送到GitHub吧！** 🚀
