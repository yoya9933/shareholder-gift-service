<div align="center">

# 大倉代領股東紀念品服務網站

**實際營運中的股東紀念品代領服務平台 — 整合響應式前台展示、完整 SEO 與 Supabase 即時管理後台（CMS）**

[![Live Site](https://img.shields.io/badge/Live%20Site-stockgift.com.tw-10b981?style=for-the-badge&logo=googlechrome&logoColor=white)](https://stockgift.com.tw/)
![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20Storage-3ECF8E?style=flat-square&logo=supabase&logoColor=white)

<br />

![大倉代領股東紀念品服務網站](https://yoya9933.page/assets/projects/shareholder-cms.webp)

</div>

---

## 核心功能

### 公開前台
- **響應式跨裝置體驗**：針對手機、平板與桌機最佳化，提供服務方案、紀念品商品圖庫（支援放大檢視）與配送實拍展示。
- **即時轉換與社群整合**：內建 LINE／電話一鍵聯繫、線上預約與上傳表單、常見問題（FAQ）、業務招募專區與 Facebook 社團入口。
- **完整 SEO 架構**：內建 JSON-LD 結構化資料（多種 Schema.org 類型）、建置前自動產生 Sitemap（`scripts/generate-seo-files.js`）與動態 Meta 標籤管理。

### 管理後台（CMS · `/admin`）
- **認證與權限保護**：採用 Supabase Email／密碼認證與 PostgreSQL Row Level Security（RLS）保護資料寫入。
- **公告管理**：支援新增／編輯／刪除、三種公告類型、標籤分類與備份匯出入。
- **商品與配送實拍管理**：支援圖片上傳至 Supabase Storage、價格與分類編輯、一鍵上架／下架，變更即時同步前台且免重新部署。

### 效能最佳化
- **現代圖片格式**：響應式圖片載入（AVIF／WebP，自動回退 JPEG）與關鍵資源預載。
- **清單與套件優化**：虛擬捲動（`useVirtualList`）搭配 Rollup Bundle Visualizer 分析建置體積。

---

## 技術棧

| 層級 | 技術 |
| --- | --- |
| 前端框架 | Vue 3 · TypeScript · Vue Router · Reka UI · Lucide Vue |
| 樣式與建置 | Tailwind CSS 4 · Vite 7 · VueUse (`@vueuse/core`, `@vueuse/head`) |
| 後端服務 | Supabase（PostgreSQL、Auth、Storage、RLS） |
| CI/CD 部署 | GitHub Actions 自動建置與部署 |

---

## 專案結構

```text
shareholder-gift-service/
├── src/
│   ├── views/           # 頁面路由視圖（首頁、方案、商品、公告、圖庫、招募、聯絡、管理後台）
│   ├── components/      # 前台區塊元件、UI 元件庫與 AdminPanel CMS 介面
│   ├── composables/     # Supabase 資料管理、認證、SEO、JSON-LD、響應式圖片與虛擬捲動 Hooks
│   ├── data/            # 靜態預設資料、導覽與 SEO 設定
│   ├── lib/             # Supabase 客戶端與資料庫型別定義
│   └── router/          # Vue Router 路由配置
├── supabase/            # PostgreSQL Schema 與配送實拍資料表 SQL
├── scripts/             # SEO 檔案自動生成與 Windows 穩定建置腳本
├── .github/workflows/   # CI 驗證與自動部署工作流程
└── public/              # 靜態圖檔與公開資源
```

---

## 本地開發與部署

### 1. 環境設定
複製 `.env.example` 為 `.env` 並填入 Supabase 專案設定（詳見 [`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md)）。

### 2. 啟動與建置

```bash
# 安裝依賴
npm install

# 啟動本地開發伺服器
npm run dev

# 建置生產版本（prebuild 會自動生成 SEO 檔案）
npm run build

# Windows 環境穩定建置
npm run build:windows

# 本地預覽建置結果
npm run preview

# 分析打包體積
npm run analyze
```

管理後台位於 `/admin`，以 Supabase 帳號登入；完整操作說明請參考 [`ADMIN_PANEL_GUIDE.md`](./ADMIN_PANEL_GUIDE.md)。

---

## 作者

Sean — [作品集](https://yoya9933.page)
