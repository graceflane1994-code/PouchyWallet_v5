# 守財倉鼠記帳

手機優先的簡單記帳 Web App。核心玩法是按住首頁中央的倉鼠，向上拖記支出、向下拖記收入，拖到分類後放手輸入金額。

這個版本是純前端初期實用版，適合放到 GitHub Pages 或手機瀏覽器試用。

## 主要功能

- 上拖支出 / 下拖收入的快速記帳
- 輕點倉鼠開快速分類面板
- 收入、支出、轉帳記錄
- 現金 / 銀行 / 信用卡 / 自訂帳戶
- 分類管理和最多 5 個快捷分類
- 月度收入、支出、淨額和分類統計
- 月曆查看每日明細
- 儲錢目標管理
- 首次使用設定流程
- 備份匯出 / 匯入還原
- 手機版 PWA 基本設定

## 使用方式

最簡單可以直接打開：

```text
index.html
```

如果要測試 PWA、離線快取或接近 GitHub Pages 的效果，建議用本地伺服器開啟：

```bash
python3 -m http.server 8000
```

然後打開：

```text
http://localhost:8000
```

## GitHub Pages

可以把以下正式檔案放到 GitHub repository 根目錄：

```text
index.html
styles.css
app.js
manifest.json
sw.js
assets/
README.md
.gitignore
.nojekyll
```

然後在 GitHub repository 設定中啟用 GitHub Pages，選擇從 `main` branch / root 發佈。

不需要上傳：

```text
tmp/
tests/
.DS_Store
nav-button-preview.html
```

## 資料儲存

目前資料儲存在瀏覽器 `localStorage`。

代表：

- 不需要登入或後端
- 換手機或清除瀏覽器資料會失去記錄
- 建議定期使用「匯出備份」
- 如要換裝置使用，可用「匯入還原」

## 目前限制

- 未有雲端同步
- 未有多人帳戶或登入
- 未有正式資料庫
- 不同瀏覽器之間資料不會自動共用
- 私密瀏覽模式可能不會長期保留資料

## 開發檢查

這個專案有一批簡單的 Node.js 檢查腳本，放在 `tests/`。

可用以下方式執行：

```bash
node --check app.js
for test in tests/*.js; do node "$test" || exit 1; done
```

## 專案方向

這個 App 的核心不是傳統表格式記帳，而是「陪你儲錢的小倉鼠」：

- 可愛
- 單手快速完成
- 低摩擦
- 有陪伴感
- 用拖動分類降低記帳壓力

後續如果要升級，可以考慮：

- 更完整的 PWA 安裝流程
- 資料加密或雲端同步
- iOS / Android WebView 打包
- Flutter 或 React Native 版本
