# GO Jira｜新加坡商鈦坦科技 官方網站

新加坡商鈦坦科技 Atlassian 代理業務（GO Jira）的官方網站。鈦坦科技是 Atlassian 黃金級合作夥伴。網站以 [Astro](https://astro.build/) 產生純靜態頁面，放在 GitHub Pages，推送到 `main` 後由 GitHub Actions 自動上版。

- 線上網址：<https://jira.titansoft.com.tw/>
- 沒有後端程式：聯絡表單與資料索取表單都連到外部服務（見「資料索取流程」）

## 網站架構

| 路徑 | 頁面 | 說明 |
| --- | --- | --- |
| `/` | 首頁 | Hero、合作客戶、最新公告、常見挑戰、組合方案、實戰回饋、專題資源、社群 |
| `/products/` | 產品 | 產品總覽與 `/products/<key>/` 單一產品頁（Jira、Confluence、JSM、JPD、Loom、Bitbucket、Trello、Guard、CSM） |
| `/products/jira/…` | Jira 延伸頁 | 範本（`templates/`）、依團隊（`teams/`）、依產業（`industries/`）、三門實戰課（`training/`、`premium-training/`、`confluence-training/`） |
| `/products/confluence/…` | Confluence 延伸頁 | 範本（`templates/`）、功能指南（`guides/`）、實戰課（`training/`） |
| `/ai/` | AI | Rovo 與 AI 總覽、`/ai/rovo-agent-workshop/` 工作坊、`/ai/amp/` |
| `/solutions/` | 解決方案 | 依情境介紹產品組合 |
| `/collections/<key>/` | 組合方案 | Teamwork、Service、Strategy、Software Collection |
| `/cases/`、`/blog/`、`/press/`、`/news/` | 文章 | 成功案例、技術文章、媒體報導、最新公告的列表與內頁 |
| `/resources/` | 專題資源 | 專題網站與社群頻道 |
| `/training/` | 教育訓練資源 | 可索取的課程簡報與白皮書 |
| `/sales-kit/` | 服務方案簡介 | 銷售簡報的介紹頁 |
| `/download-center/<key>/` | 下載頁 | 每份資料各一頁，只給索取信件裡的連結使用（不被搜尋引擎收錄） |
| `/pricing-calculator/` | 價格試算 | Atlassian Cloud 授權費用試算 |
| `/cloud-roadmap/`、`/data-center/`、`/trust/` | 專題頁 | Cloud 發展藍圖、Data Center、信任與合規 |
| `/contact/` | 聯絡我們 | 電話與表單 |

另外會產生 `sitemap-index.xml`、`rss.xml`、`robots.txt` 與 `llms.txt`。

## 專案結構

```
src/
├── content/articles/<slug>/   每篇文章一個資料夾（index.md + 圖片）
├── content.config.ts          文章欄位定義
├── data/
│   ├── site.ts                全站設定：導覽列、聯絡方式、專題資源、社群、組合方案、客戶、活動
│   ├── downloads.ts           可索取的資料清單（簡報、白皮書）
│   ├── products/<key>.ts      各產品頁的內容，每個產品一個檔案
│   ├── jira-solutions/        Jira 範本、依團隊、依產業
│   ├── confluence-solutions/  Confluence 範本與功能指南
│   ├── collection-pages.ts    組合方案專屬頁的內容
│   ├── ai-pages.ts            AI 相關頁的內容
│   ├── cloud-pricing.ts       價格試算的價目
│   ├── cloud-roadmap.ts       Cloud 發展藍圖
│   └── util.ts                連結與文章查詢的共用函式
├── components/                Header、Footer、CtaBand、各種卡片、ProductIcon…
├── layouts/Base.astro         共用版型（SEO meta、頁首頁尾、同意橫幅、GA 追蹤）
├── pages/                     各頁面
├── assets/                    圖片（建置時自動壓縮）
└── styles/global.css          樣式與 CSS 變數
public/
├── downloads/                 可下載的 PDF 與 PowerPoint
└── product-media/、confluence-media/   產品與功能指南的短片
.github/workflows/
├── deploy.yml                 推送 main → 建置 → 部署到 GitHub Pages
└── ci.yml                     Pull Request 建置檢查
scripts/new-article.mjs        建立新文章骨架
tools/rovo-workshop-slides/    產生 Rovo agent 工作坊簡報的腳本
```

圖片、影片與 PDF 都存放在這個 repo，不直接連到外部網站的檔案。

## 本機開發

需要 Node.js 22 以上（CI 使用 24）。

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
| `news` | 首頁「最新公告」與 `/news/` |

文章開頭的欄位：

```yaml
---
title: "文章標題"
seoTitle: "搜尋結果標題"  # 選填，沒填就用 title
description: "卡片與搜尋結果顯示的摘要"
category: blog            # cases | press | blog | news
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

## 資料索取流程

簡報與白皮書不能直接下載，訪客要先填表，系統再把下載連結寄到信箱，用來收集潛在客戶資料。

1. 訪客在介紹頁按「索取」按鈕，前往 Jira Service Management「聯絡鈦坦」入口網站的「索取資料下載」表單。連結由 `downloadForm(資料名稱)` 產生，資料名稱會帶進表單的「想索取的資料」欄位。
2. 訪客送出後，JSM 的 Automation 規則「3-Sales Kit 索取：寄送下載連結」會把工單標題改成「【資料名稱下載】公司名稱」，並寄出 `/download-center/?m=資料名稱` 的連結。信箱是免費信箱（Gmail、Yahoo 等）時改寄「請改用公司信箱」的通知，不附連結。
3. `/download-center/` 依資料名稱轉到 `/download-center/<key>/`，這一頁只提供那一份資料。

### 新增一份可索取的資料

1. 把檔案放進 `public/downloads/`。
2. 在 `src/data/downloads.ts` 加一筆（`key`、`name`、`title`、`files`…）。下載頁會自動產生，JSM 不用改。
3. 在介紹頁放索取按鈕：`href={downloadForm(name)}`，並加上 `data-download-form={name}`，GA 才會記錄是哪份資料。

資料名稱（`name`）的限制：

- 不要是既有名稱的一部分，也不要包含既有名稱（轉址先找完全相同的名稱，找不到才找包含的）。
- 保持簡短的一行；避免 `<`、`>`、`&`、引號、「／」與「【」「】」。

注意：PDF 與下載頁的網址是公開的，知道網址就能下載，填表只是引導，不是權限控管。

## 流量追蹤

追蹤程式集中在 `src/layouts/Base.astro`，載入 GA4（`G-JHRJ9TFSQY`）與 Google Tag Manager（`GTM-M8G6MFMT`），只在正式網域 `jira.titansoft.com.tw` 上載入，本機開發不會送出資料。同意橫幅採 Google Consent Mode v2：分析預設開啟，訪客選「僅必要」就關閉；廣告相關預設拒絕，訪客選「接受全部」才開啟。全站的連結與按鈕點擊會自動送出事件，不需要逐頁加程式。

| 事件 | 觸發時機 |
| --- | --- |
| `cta_form_click`、`cta_phone_click`、`cta_email_click` | 點聯絡表單、電話、Email |
| `download_form_click` | 點索取按鈕前往表單（`material` 參數是資料名稱） |
| `file_download` | 在下載頁下載 PDF 或 PowerPoint |
| `social_click`、`outbound_click` | 點社群連結、其他站外連結 |
| `nav_click`、`internal_click` | 點頁首頁尾、內文與卡片的站內連結 |
| `faq_open`、`filter_click`、`pagination_click`、`carousel_click`、`menu_click`、`tab_click` | 各種互動元件 |
| `search` | Scope 字典頁（`/blog/atlassian-api-token-scopes/`）的搜尋框，停止輸入 1.2 秒後送出，參數 `search_term`（GA4 的建議事件，`search_term` 對應報表裡的「搜尋字詞」維度） |
| `scroll_depth`、`scroll_50` | 捲動到 25 / 50 / 75 / 100% |
| `page_read` | 讀完：捲到 75%（文章內頁看內文的 75%） |
| `contact_copy`、`page_not_found` | 複製電話號碼、進到 404 頁 |

每筆點擊事件都帶 `click_text`、`click_url`、`click_area`、`page_path`。卡片類連結可以用 `data-track` 指定乾淨的名稱；不想被記錄的元素加 `data-notrack`。新增可點擊的區塊時，請一併確認事件有送出，新的事件或參數也要到 GA4 後台登記。

## 內容安全政策（CSP）

`astro.config.mjs` 的 `security.csp` 會在每頁輸出 CSP，只放行 Astro 產生雜湊的 script。因此：

- 頁面內的 script 請用一般的 `<script>`，不要用 `<script is:inline>`（會被瀏覽器擋下）；要傳資料給 script 時放在 `data-` 屬性。
- 要嵌入新的外部資源（影片、追蹤碼、表單）時，先在 `security.csp` 加上對應的來源。

## 常見維護工作

| 想做的事 | 修改位置 |
| --- | --- |
| 新增或調整專題網站 | `src/data/site.ts` 的 `resources`（會同步更新導覽列、首頁、專題資源頁與頁尾） |
| 預留專題位置 | 在 `resources` 加一筆 `status: 'coming-soon'` |
| 修改社群連結 | `src/data/site.ts` 的 `socials` |
| 修改電話、聯絡表單或索取表單連結 | `src/data/site.ts` 的 `contact` |
| 修改導覽列 | `src/data/site.ts` 的 `nav` |
| 發布最新公告 | `npm run new:article -- news <slug>` |
| 新增可索取的簡報或白皮書 | 見「資料索取流程」 |
| 調整組合方案分頁 | `src/data/site.ts` 的 `collections`；專屬頁內容在 `src/data/collection-pages.ts` |
| 調整客戶跑馬燈 | `src/data/site.ts` 的 `customers`，logo 檔放在 `src/assets/customers/` |
| 新增活動資訊 | `src/data/site.ts` 的 `events`，圖片放在 `src/assets/events/` |
| 調整連接器圖示跑馬燈 | `src/data/site.ts` 的 `connectors`，圖檔放 `src/assets/connectors/` |
| 解決方案頁的情境照片與文案 | `src/pages/solutions.astro` 最上方的 `products` |
| 單一產品頁的內容 | `src/data/products/<key>.ts`，只影響該產品頁 |
| 產品頁的圖片與影片 | 圖片放 `src/assets/product-media/<key>/`，在該產品檔的 `media` 填檔名；短片放 `public/product-media/` |
| 新增產品、調整產品順序 | `src/data/products/index.ts`；版型共用 `src/pages/products/[key].astro` |
| Jira 範本、團隊、產業頁 | `src/data/jira-solutions/` |
| Confluence 範本、功能指南 | `src/data/confluence-solutions/` |
| 價格試算的價目 | `src/data/cloud-pricing.ts` |
| Atlassian 產品圖示 | `src/assets/products/<icon>.svg`（取自官方 `@atlaskit/logo`），請使用官方圖示，不自行繪製 |
| 鈦坦科技標誌、合作夥伴徽章 | `src/components/TitansoftLogo.astro`、`PartnerBadge.astro` |
| 讓某一頁不被搜尋引擎收錄 | 版型加上 `noindex`，並在 `astro.config.mjs` 的 sitemap `filter` 排除 |
| 調整顏色與字體 | `src/styles/global.css` 開頭的 CSS 變數 |

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會自動：

1. 安裝相依套件（`npm ci`）
2. 建置網站（網址與路徑前綴由 GitHub Pages 設定自動帶入）
3. 部署到 GitHub Pages

也可以到 GitHub 的 Actions 頁面手動執行「Deploy to GitHub Pages」。Pull Request 會先由 `ci.yml` 確認可以成功建置。

GitHub Pages 的 Source 為「GitHub Actions」，自訂網域 `jira.titansoft.com.tw` 設定在 repo 的 Settings → Pages。這個 repo 是公開的，因為免費方案只有公開 repo 能使用 GitHub Pages；若要改回私有，帳號需要升級為 GitHub Pro、Team 或 Enterprise。

## 聯絡資訊

細節洽詢請來電 02-7723-6686 或 [填寫表單](https://gotica.io/jira_contact)，將有專人與你聯繫。
