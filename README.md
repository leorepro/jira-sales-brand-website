# GO JIRA｜新加坡商鈦坦科技 官方網站

新加坡商鈦坦科技 Atlassian 代理業務（GO JIRA）的官方網站。以 [Astro](https://astro.build/) 產生純靜態網站，放在 GitHub Pages，推送到 `main` 後由 GitHub Actions 自動上版。

- 線上網址（GitHub Pages 啟用後）：<https://leorepro.github.io/jira-sales-brand-website/>
- 內容來源：<https://www.titansoft.com/tw/go_jira> 及其延伸文章（Medium）

## 網站架構

| 路徑 | 頁面 | 說明 |
| --- | --- | --- |
| `/` | 首頁 | Hero、常見挑戰、解決方案、實戰回饋、成功案例、專題資源、技術文章、媒體報導、延伸閱讀 |
| `/solutions/` | 解決方案 | Jira、Confluence、Jira Service Management、Rovo 與一站式服務 |
| `/cases/` | 成功案例 | 列表與 `/cases/<slug>/` 內頁 |
| `/blog/` | 技術文章 | 列表（可依主題篩選）與 `/blog/<slug>/` 內頁 |
| `/press/` | 媒體報導 | 列表與 `/press/<slug>/` 內頁 |
| `/resources/` | 專題資源 | 專題網站（Rovo、Rovo 課程、Opsgenie 遷移、TWG CLI…）與社群頻道 |
| `/contact/` | 聯絡我們 | 電話與表單 |

每一頁底部都有相同的 CTA：「細節洽詢請來電 02-7723-6686 或填寫表單，將有專人與你聯繫」。

## 專案結構

```
src/
├── content/articles/<slug>/   每篇文章一個資料夾（index.md + 圖片）
├── content.config.ts          文章欄位定義
├── data/site.ts               導覽列、CTA、專題資源、社群連結（全站設定）
├── data/util.ts               連結與文章查詢的共用函式
├── components/                Header、Footer、CtaBand、ArticleCard…
├── layouts/Base.astro         共用版型（SEO meta、頁首頁尾）
├── pages/                     各頁面
├── assets/home/               首頁圖片與產品標誌
└── styles/global.css          Atlassian 風格的樣式
.github/workflows/
├── deploy.yml                 推送 main → 建置 → 部署到 GitHub Pages
└── ci.yml                     Pull Request 建置檢查
scripts/new-article.mjs        建立新文章骨架
```

## 本機開發

需要 Node.js 22 以上。

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 輸出到 dist/
npm run preview  # 預覽建置結果
```

## 新增文章

```bash
npm run new:article -- blog my-new-post "文章標題"
```

這會建立 `src/content/articles/my-new-post/index.md`。第一個參數是分類：

| 分類 | 會出現在 |
| --- | --- |
| `cases` | 成功案例 |
| `press` | 媒體報導 |
| `blog` | 技術文章 |

文章開頭的欄位：

```yaml
---
title: "文章標題"
description: "卡片與搜尋結果顯示的摘要"
category: blog            # cases | press | blog
date: 2026-12-08
cover: ./cover.webp       # 選填，封面圖（放在同一個資料夾）
tags: ["Jira", "雲端搬遷"]
author: "新加坡商鈦坦科技"
sourceUrl: "https://..."  # 選填，原始出處
lead: "前言"              # 選填，顯示在內文最前面
homeOrder: 1              # 選填，首頁排序（越小越前面）
draft: true               # 選填，true 時不會上架
---
```

內文用 Markdown 撰寫，圖片放在同一個資料夾並以相對路徑引用（`![說明](./image-01.webp)`），建置時會自動壓縮。連到站內其他文章請用相對路徑，例如 `../../cases/coco-jira-service-management/`。

## 常見維護工作

| 想做的事 | 修改位置 |
| --- | --- |
| 新增或調整專題網站 | `src/data/site.ts` 的 `resources`（會同步更新導覽列、首頁、專題資源頁與頁尾） |
| 預留專題位置 | 在 `resources` 加一筆 `status: 'coming-soon'` |
| 修改社群連結 | `src/data/site.ts` 的 `socials` |
| 修改電話或表單連結 | `src/data/site.ts` 的 `contact` |
| 修改導覽列 | `src/data/site.ts` 的 `nav` |
| 調整顏色與字體 | `src/styles/global.css` 開頭的 CSS 變數 |

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會自動：

1. 安裝相依套件（`npm ci`）
2. 建置網站（網址與路徑前綴由 GitHub Pages 設定自動帶入）
3. 部署到 GitHub Pages

也可以到 GitHub 的 Actions 頁面手動執行「Deploy to GitHub Pages」。

### 第一次啟用 GitHub Pages

到 repo 的 Settings → Pages，把 Source 設為「GitHub Actions」，再重新執行一次部署即可。

注意：私有 repo 要使用 GitHub Pages，帳號需要是 GitHub Pro、Team 或 Enterprise 方案；免費方案只有公開 repo 能使用。

### 換成自訂網域

到 repo 的 Settings → Pages 設定 Custom domain 即可，建置時會自動改用新網域，不需要修改程式。

## 聯絡資訊

細節洽詢請來電 02-7723-6686 或 [填寫表單](https://gotica.io/jira_contact)，將有專人與你聯繫。
