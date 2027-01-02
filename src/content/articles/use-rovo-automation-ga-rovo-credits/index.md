---
title: "自動化流程的 Use Rovo 動作 2027 年 2 月 1 日正式 GA：每次成功執行扣 10 個 Rovo credits"
seoTitle: "Use Rovo 動作 2027/2/1 GA：自動化流程開始計入 Rovo credits"
description: "Atlassian 公告自動化流程中的 Use Rovo 動作將於 2027 年 2 月 1 日結束 beta、正式 GA，每個 Use Rovo 步驟成功執行一次會從組織共享額度扣 10 個 Rovo credits。整理變更重點、用量估算方式，以及管理員在生效前要完成的四件事。"
category: news
cover: ./cover.webp
date: 2027-01-02
tags: ["Rovo", "Automation", "Rovo credits", "Jira 管理員"]
author: "新加坡商鈦坦科技"
---

Atlassian 公告，自動化流程（Automation）中的 <strong>Use Rovo</strong> 動作將於 <strong>2027 年 2 月 1 日</strong>結束 beta，正式 GA。從這一天起，每個 Use Rovo 步驟成功執行一次，會從組織共享的額度扣 <strong>10 個 Rovo credits</strong>。GA 之前的用量不計入額度。

如果您的 Jira 或 Confluence 自動化流程已經用到 Use Rovo，建議在生效前完成盤點。

## 變更重點

| 項目 | 內容 |
| --- | --- |
| 生效日 | 2027 年 2 月 1 日 |
| 變更內容 | Use Rovo 動作結束 beta，正式 GA |
| 計費方式 | 每個 Use Rovo 步驟成功執行一次，扣 10 個 Rovo credits |
| 扣除來源 | 組織共享的 Rovo credits 額度，與其他 Rovo 用量共用 |
| GA 之前的用量 | 不計入額度 |
| 額度用完時 | 依 Atlassian Administration 中的設定處理 |

## Use Rovo 是什麼

Use Rovo 是自動化流程裡的一個動作，只要寫一段提示詞，就能在流程中加入 AI 處理，不需要另外建立 agent。適合用在摘要、翻譯、轉換或擷取資料這類工作，常見的用法包括：

- 摘要內容很長的工作項目描述
- 在請求送到團隊之前先翻譯
- 檢視並摘要 Confluence 頁面
- 將工作項目或頁面分類，用來加上標籤或設定欄位

![自動化流程中的 Use Rovo 步驟設定畫面，包含提示詞欄位](./shot-01-use-rovo-step.webp)
<em>Use Rovo 步驟的設定畫面：填入提示詞，後續步驟可以引用 Rovo 的回覆。</em>

## 2 月 1 日前後的差別

| | 現在（beta） | 2027 年 2 月 1 日起（GA） |
| --- | --- | --- |
| 是否計入額度 | 不計入 | 計入 |
| 每次成功執行 | 不扣 credits | 每個 Use Rovo 步驟扣 10 個 Rovo credits |
| 額度來源 | — | 與組織其他 Rovo 用量共用同一份額度 |

## 怎麼估算會用掉多少

Use Rovo 和一般的自動化步驟分開計算。以原廠公告的範例來說，一條摘要高優先度工作項目的流程，每完成一次執行會用掉 3 個 Automation steps 和 10 個 Rovo credits。

![原廠範例流程的計算方式，以及每條流程的估算公式](./fig-01-example-and-formula.webp)
<em>估算方式：流程執行次數 × 流程中的 Use Rovo 步驟數 × 10。</em>

舉例來說，一條流程每月執行 500 次、含 1 個 Use Rovo 步驟，就是 500 × 1 × 10 = 每月 5,000 個 Rovo credits。這個數字只是試算示意，請以您組織實際的執行次數計算。

## 管理員請在 2 月 1 日前完成四件事

### 1. 找出用到 Use Rovo 的流程

在自動化流程列表中，用 Action 篩選條件選擇 Use Rovo，就能列出所有包含這個動作的流程。

![在自動化流程列表用 Action 篩選 Use Rovo](./shot-02-filter-by-use-rovo.webp)
<em>在流程列表的 Action 篩選條件中選擇 Use Rovo。</em>

### 2. 匯出目前的用量

組織管理員可以下載 CSV，了解 beta 期間的使用情況。路徑是 <strong>Atlassian Administration → Usage → Meters → Rovo credits → Export data</strong>。

![Atlassian Administration 的 Rovo credits 頁面與 Export data 按鈕](./shot-03-export-data.webp)
<em>在 Rovo credits 頁面按 Export data 匯出用量。</em>

Cloud Enterprise 方案且有 Atlassian Insights 的客戶，也可以透過 Insights → Data Shares 把用量資料接到自己的資料倉儲或 BI 工具。

### 3. 估算並對照額度

用上面的公式算出每條流程的預估用量，再和組織可用的 Rovo credits 比較。

### 4. 確認額度與超額設定

在 Atlassian Administration 可以看到 Rovo credits 的用量與額度，並選擇額度用完時的處理方式。請一併檢查 pay-as-you-go（超額使用）的設定。

## 降低用量的做法

- **在 Use Rovo 前面加條件**：執行頻率高的流程，先用條件判斷，只在真正需要時才執行 Use Rovo。
- **關閉不需要的流程**：已經沒有在用、或沒有帶來價值的流程可以停用。
- **請 Rovo 提供建議**：在 Automation 中打開 Ask Rovo，詢問「How can I optimize my flows?」，可以取得減少自動化步驟與 Rovo credits 用量的建議；打開單一流程再詢問「How can I optimize this flow?」，則會針對該流程提供建議。

## 需要協助嗎？

鈦坦科技是 Atlassian 黃金級解決方案合作夥伴，可以協助找出用到 Use Rovo 的自動化流程、估算每月的 Rovo credits 用量，並建議哪些流程適合加條件或停用。

<p><a class="btn btn--primary" href="/contact/" data-track="聯絡鈦坦科技（Use Rovo GA 公告）">聯絡鈦坦科技</a></p>

延伸閱讀：

- <a href="../rovo-credits-pay-as-you-go-settings/" data-track="Use Rovo GA 公告：延伸閱讀 超額使用設定">【操作指南】Rovo credits 超額使用設定：關閉超額使用、設定每月上限與查看用量</a>
- <a href="../automation-step-billing/" data-track="Use Rovo GA 公告：延伸閱讀 步驟計費">Atlassian Automation 計費新制解析：改以 step 計量後，管理員該知道的事</a>

<em>資料來源：Atlassian Community 公告「Use Rovo in Automations will be generally available (GA) from February 1, 2027」。畫面取自原廠，內容可能調整，請以原廠最新公告為準。</em>
