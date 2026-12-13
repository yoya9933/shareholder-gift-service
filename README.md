# 大倉代領股東紀念品服務網站

![大倉代領股東紀念品服務網站](https://yoya9933.page/assets/projects/shareholder-cms.webp)

為「大倉代領」實際營運的股東紀念品代領服務網站：公開前台展示服務方案與紀念品圖庫，管理後台（CMS）讓營運者不寫程式就能更新公告與商品。

**正式網站：https://sharegift.tw/**

<div align="center">

![Vue 3](https://img.shields.io/badge/Vue-3.x-4FC08D?logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-06B6D4?logo=tailwindcss&logoColor=white)

</div>

## 功能

### 前台
- 響應式設計，手機／平板／電腦皆可瀏覽
- 服務方案展示、紀念品產品圖庫（放大查看）
- LINE／電話一鍵聯繫、線上預約與聯絡表單
- 業務招募專區、Facebook 社團整合
- 完整 SEO：JSON-LD 結構化數據（9 種 Schema.org 類型）、自動 Sitemap、Google Rich Results

### 管理後台（CMS）
- Supabase 認證（Email／密碼）與 Row Level Security 資料保護
- 公告管理：新增／編輯／刪除、三種類型、標籤分類、匯出匯入備份
- 商品管理：圖片上傳、價格與分類、一鍵上架／下架
- 雲端圖片儲存（Supabase Storage），更新即時同步、免重新部署

### 效能
- 響應式圖片與現代格式（AVIF／WebP，自動回退 JPEG）
- 資源預載與 CDN 加速

## 技術棧

| 層 | 技術 |
|---|---|
| 前端 | Vue 3 · TypeScript · Vite · Tailwind CSS |
| 後端服務 | Supabase（PostgreSQL 資料庫、認證、Storage） |
| 部署 | GitHub Actions CI/CD 自動部署 |

## 本地執行

```bash
npm install
npm run dev      # 開發模式
npm run build    # 生產建置
npm run preview  # 預覽建置結果
```

管理後台位於 `/admin`，以 Supabase 帳號登入。後台操作說明見 [ADMIN_PANEL_GUIDE.md](ADMIN_PANEL_GUIDE.md)。

## 作者

王祥宇（Sean）— [作品集](https://yoya9933.page)
