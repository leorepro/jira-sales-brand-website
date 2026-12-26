---
title: "Rovo Dev 將結束獨立產品服務，功能併入 Jira 與 Teamwork Collection"
seoTitle: "Rovo Dev 結束獨立產品：時程、Code Reviewer 點數與訂閱處理"
description: "Atlassian 公告 Rovo Dev 將結束作為獨立產品的服務，功能併入符合資格的 Jira 與 Teamwork Collection 訂閱。整理時程、Code Reviewer 改用 Rovo credits 計量的影響，以及現有訂閱該怎麼處理。"
category: news
cover: ./cover.webp
date: 2026-12-26
tags: ["Rovo", "Rovo Dev CLI", "Jira", "Teamwork Collection"]
author: "新加坡商鈦坦科技"
---

Atlassian 公告，Rovo Dev 將結束作為獨立產品的服務（End of Life），原本的開發者 AI 功能會併入符合資格的 Jira 與 Teamwork Collection 訂閱。原廠表示，最終的終止日期尚未確定，會在至少 60 天前通知，並在需要客戶採取行動之前公布確切日期。

過渡期間，現有的 Rovo Dev 功能與 Pull Request 自動審查都照常運作，不會中斷。不過有一件事已經生效：<strong>2026 年 12 月 3 日起，Code Reviewer 的用量改以 Rovo credits 計量</strong>。已經開啟自動審查的團隊，建議現在就檢查點數用量。

## 時程

<div class="hz-timeline" role="group" aria-label="Rovo Dev 轉換時程">
<ol>
<li class="is-done"><span class="hz-timeline__date">2026 年 10 月 1 日</span><strong>所有工具維持可用</strong><span class="hz-timeline__text">包含 Code Reviewer 在內，全部工具照常運作。</span></li>
<li class="is-done"><span class="hz-timeline__date">2026 年 12 月 3 日</span><strong>Code Reviewer 改用點數計量</strong><span class="hz-timeline__text">以 Rovo credits 計量，不是 Rovo Dev 的終止日。</span></li>
<li><span class="hz-timeline__date">日期待公布</span><strong>Rovo CLI 遷移</strong><span class="hz-timeline__text">原廠提供遷移指南，改用統一的 Rovo CLI。</span></li>
<li><span class="hz-timeline__date">日期待公布</span><strong>IDE 功能退役</strong><span class="hz-timeline__text">獨立的 IDE 功能停用前會提前通知。</span></li>
<li class="is-end"><span class="hz-timeline__date">日期待公布</span><strong>Rovo Dev 終止服務</strong><span class="hz-timeline__text">至少 60 天前通知。</span></li>
</ol>
</div>

各階段的說明：

- **2026 年 10 月 1 日**：包含 Code Reviewer 在內，所有 Rovo Dev 工具維持可用，客戶不需要立即採取行動。
- **2026 年 12 月 3 日**：Code Reviewer 開始依 Atlassian 的用量計價（Usage-Based Pricing）運作，每次審查會從組織的 Rovo credits 額度扣點。原廠特別說明，這一天是 Code Reviewer 開始計量的日期，不是 Rovo Dev 的終止日。在這之前，已經可以在 Jira 使用 Code Reviewer 的客戶不計點數。
- **Rovo CLI 遷移（日期待公布）**：原廠會提供逐步的遷移文件、前置條件，以及一段轉換期，之後才會停用舊的 Rovo Dev CLI。
- **IDE 功能退役（日期待公布）**：獨立的 Rovo Dev IDE 功能會在未來幾個月內退役，原廠承諾停用前會提前通知。
- **Rovo Dev 終止服務（日期待公布）**：最終終止日期確定後，原廠會以 email 通知主要帳戶聯絡人，並更新公告頁面。

Code Reviewer 隨符合資格的 Jira／Teamwork Collection 訂閱提供的確切時間，原廠公告頁同樣列為待公布；原廠表示功能對你的組織開放時會另行通知。

## 各項功能的去向

| 功能 | 去向 | 現在該做什麼 |
| --- | --- | --- |
| Code Reviewer | 併入付費的 Jira／Teamwork Collection 訂閱，不需要另外的 Rovo Dev 授權，以 Rovo credits 計量 | 檢查觸發設定與點數用量 |
| Rovo Dev CLI | 改為統一的 Atlassian Rovo CLI，轉換後採用量計價 | 繼續使用，等原廠的遷移文件 |
| Rovo Dev IDE 功能 | 退役 | 繼續使用，等原廠的退役通知 |
| AtlasCode 與程式碼庫（SCM）連線 | 不受影響，持續支援 | 不需要處理 |
| 一般的 Bitbucket Pipelines（建置、測試、部署） | 不受影響 | 不需要處理 |
| 以 Rovo Dev CLI 執行的 agentic pipelines | Rovo CLI 推出後提供轉換方式，在那之前 Rovo Dev CLI 持續支援 | 先盤點哪些 pipeline 用到 |

## Code Reviewer 有什麼變化

對開發人員來說，審查體驗不變：Code Reviewer 一樣會在 Pull Request 上審查並提供回饋。現有的程式碼庫連線、審查規則、自訂指示與設定都會保留。

對管理員來說，設定的位置有調整：

- Jira 管理員可以在 Jira 設定中管理 Code Reviewer，包含啟用哪些程式碼庫與觸發條件。
- 使用 GitHub 的客戶，改在 Jira 設定中設定 Code Reviewer。
- 使用 Bitbucket Cloud 的客戶，可以沿用原本在 Bitbucket Cloud 的設定位置。

### 觸發方式決定點數用量

| 觸發選項 | 行為 |
| --- | --- |
| 不自動審查（預設） | 只有作者手動啟動時才審查 |
| 只在建立 Pull Request 時（原廠建議） | 每個新的 Pull Request 審查一次，後續 commit 不再審查 |
| 建立 Pull Request 以及每次 commit | 每次有新的 commit 都會再審查一次 |

原廠沒有公布每次審查的固定點數，點數依每次審查的工作量而定。以下情況會用掉較多點數：

- Pull Request 較大，變更的檔案與行數較多
- 設定為每次 commit 都觸發審查
- 程式碼庫較大，Code Reviewer 需要讀取變更以外的相關程式碼
- 自訂指示、Agent Skills 與程式碼標準的內容較長

### 每月額度大約能審查幾次

Rovo credits 以組織為單位共用，Rovo Chat 與 Agent 也從同一個額度扣點。以下是原廠以 10 位使用者、且沒有其他功能使用點數為前提的估算：

| 方案 | 每位使用者每月內含點數 | 10 位使用者合計 | 每月約可審查次數 |
| --- | --- | --- | --- |
| Jira Standard | 25 | 250 | 約 3 至 13 次 |
| Jira Premium | 70 | 700 | 約 8 至 36 次 |
| Jira Enterprise | 150 | 1,500 | 約 18 至 77 次 |
| Teamwork Collection Standard | 250 | 2,500 | 約 29 至 128 次 |
| Teamwork Collection Premium | 700 | 7,000 | 約 82 至 359 次 |
| Teamwork Collection Enterprise | 1,500 | 15,000 | 約 175 至 769 次 |

原廠說明這些範圍是估算，不是保證：小而聚焦的 Pull Request 接近範圍的上限，大型或頻繁更新的 Pull Request 接近下限。其他 Rovo 功能用掉的點數，也會減少可審查的次數。

超過內含額度後的計費方式、如何關閉超額使用與設定每月上限，請參考〈[Atlassian 用量計價說明](../atlassian-usage-based-pricing/)〉。

### 節省點數的做法

- 讓 Pull Request 保持小而聚焦。
- 只在最有價值的程式碼庫開啟自動審查。
- 精簡自訂指示與程式碼標準，刪掉過時或重複的內容。原廠建議保留這些內容，因為它們讓審查更貼近團隊的需求。

組織管理員可以在 Atlassian Administration 查看 Rovo credits 的用量，包含各功能的用量。

## 現有的 Rovo Dev 訂閱怎麼處理

原廠不會自動取消 Rovo Dev 訂閱。也就是說，客戶沒有處理的話，訂閱會持續。

| 使用情況 | 原廠的建議 |
| --- | --- |
| 只使用 Code Reviewer | Code Reviewer 在 Jira 可用時原廠會通知，之後可以到帳單入口自行管理或取消 Rovo Dev 訂閱 |
| 也使用 CLI 或 IDE 功能 | 保留 Rovo Dev 訂閱，等這些功能的轉換方式公布 |
| 年約或剛續約 | 原廠表示預付的期間會受到保障，取消或商務調整請聯絡 Atlassian Support |

## 建議現在做的事

1. 查看 12 月 3 日之後的 Rovo credits 用量，找出 Code Reviewer 用掉的比例。
2. 盤點哪些程式碼庫開著自動審查，特別是設定為「每次 commit」的程式碼庫。原本就開啟自動審查的程式碼庫會維持原設定，不改設定也會開始扣點。
3. 確認組織的超額使用設定，必要時設定每月上限。
4. 盤點哪些人還在使用 Rovo Dev CLI、IDE 功能或 agentic pipelines，再決定是否保留 Rovo Dev 訂閱。
5. 只使用 Code Reviewer 的團隊，確認 Jira 版本運作正常後，評估取消 Rovo Dev 訂閱，避免同時支付兩筆費用。

## 尚待原廠公布的事項

- Rovo Dev 的最終終止日期
- Rovo CLI 的遷移時程與計價細節
- 年約客戶的具體處理方式

本公告依 Atlassian 官方的 Rovo Dev 轉換說明頁整理，內容截至 2026 年 12 月 26 日。原廠公布新的日期後，我們會更新這則公告。想確認這次轉換對你們的訂閱與費用有什麼影響，歡迎透過[聯絡我們](../../contact/)與鈦坦科技的顧問聯繫。
