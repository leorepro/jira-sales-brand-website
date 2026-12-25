---
title: "Atlassian Automation 計費新制解析：改以 step 計量後，管理員該知道的事"
seoTitle: "Automation 改用 step 計費：管理員該知道的事"
description: "2026 年 12 月 3 日起，Atlassian Automation 改以 step 計量、整個組織共用額度，Enterprise 也不再無限量。整理計算方式、不計入用量的項目、額度用完的兩種結果，以及管理員的五個檢查步驟。"
category: blog
date: 2026-12-17
cover: ./cover.webp
tags: ["Automation", "Jira 管理員", "授權與訂閱", "Atlassian Cloud"]
author: "Leo Chiang"
---

<p style="margin: 0.25rem 0 0.6rem"><a class="btn btn--dl3d" href="https://titansoftjira.atlassian.net/servicedesk/customer/portal/235/group/237/create/464?summary=Automation%20%E6%AD%A5%E6%95%B8%E8%A8%88%E8%B2%BB%E7%AE%A1%E7%90%86%E5%93%A1%E6%8C%87%E5%8D%97" target="_blank" rel="noopener" data-download-form="Automation 步數計費管理員指南" data-track="索取 Automation 步數計費管理員指南 PDF（計費新制文章）"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>免費索取 Automation 步數計費管理員指南（PDF，15 頁，3 MB）</a></p>
<p style="margin: 0 0 0.5rem; font-size: 0.95rem"><strong>這份 15 頁的白皮書整理了：</strong></p>
<ul style="margin: 0 0 1rem; font-size: 0.95rem">
<li>步數計算規則：觸發、條件、動作、分支各算幾步，哪五種元件不計步</li>
<li>各產品、各方案的每月步數額度對照表，以及超額後的兩種結果</li>
<li>實測才知道的四件事，例如沒有執行動作的流程是 0 步</li>
<li>管理員的盤點流程：用原廠內建的四個畫面找出用量最高與壞掉的流程，附實際站台截圖</li>
<li>8 組「錯誤／正確」寫法逐組對照，單次執行可少 1 到 5 步</li>
<li>分三階段的導入建議，以及管理員與流程擁有者各一份檢查清單</li>
</ul>
<p style="margin: 0 0 2.25rem; font-size: 0.9rem; color: var(--muted)">填寫公司信箱後，下載連結會寄到您的信箱。Gmail、Yahoo 等免費信箱不會收到。</p>

自 2026 年 12 月 3 日起，Atlassian Cloud 的 Automation 用量改以「步驟（step）」計算，額度由整個組織共用，Enterprise 方案也不再是無限量。

過去，管理員只需要留意每個產品每月成功執行了幾次自動化。一條流程不論內含 3 個步驟或 30 個步驟，都只算一次執行；Jira、Confluence、Jira Service Management 各有各的上限，互不影響。

新制上路後，這三個前提都改變了：

- 計量單位從「執行次數（run）」改為「步驟數（step）」
- 額度從「各產品分開計算」改為「組織共用一池」
- 超出額度後，可能產生費用，也可能讓自動化流程暫停

這篇文章將依據 Atlassian 官方的 Automation 授權說明頁，整理新制的計算方式、不計入用量的項目、額度用完後的結果，以及管理員現在可以先做的檢查步驟。

> 前提提醒：本文內容依據 Atlassian 官方頁面於 2026 年 12 月的說明整理。各方案的內含額度與實際帳單金額，請以官方頁面與組織的 Atlassian Administration 顯示為準。

## 新制是什麼：以 step 計量、組織共用額度

Automation 是 Atlassian Cloud 內建的工作流程引擎。新制把用量的最小單位定為 step，一條自動化流程（官方頁面稱為 flow）裡的每個元件各算一步：

- 觸發（Trigger）
- 條件（Condition）
- 動作（Action）
- 分支（Branch）
- 迴圈（Loop）

以官方範例來說，「觸發 → 檢查優先級 → 指派使用者 → 發送通知」這條流程，每執行一次就消耗 4 個 step。

![一條流程執行一次消耗 4 個 step，篩選寫在觸發器內可少算一步](./image-01.webp)
<em>一條流程執行一次消耗 4 個 step，篩選寫在觸發器內可少算一步</em>

### 新舊制的差別

- 計量單位：舊制計算成功執行的次數，新制計算流程內實際執行的步驟數
- 額度範圍：舊制依各產品與方案分別設限，新制整個組織共用一池
- Enterprise 方案：舊制為無限量，新制改為有上限的共用額度
- 超量處理：新制可按用量付費，或預先加購 step pack

![Automation 新舊制比較：計量單位、額度範圍、Enterprise 與超量處理](./image-02.webp)
<em>Automation 新舊制比較：計量單位、額度範圍、Enterprise 與超量處理</em>

### 哪些產品共用同一池額度

官方頁面列出下列產品都內含每月額度，而且全部從同一個組織額度扣除：

- Jira
- Confluence
- Jira Product Discovery
- Jira Service Management／Service Collection
- Teamwork Collection

額度依訂閱的產品與方案等級決定，在每個計費週期開始時重置。這代表 Jira 專案裡一條高頻率的流程，可能用掉 Confluence 或 Jira Service Management 原本夠用的額度。

## 哪些步驟會計入，哪些不會

條件不論通過與否都算一步，而部分系統步驟與沒有執行任何動作的執行則完全不計。這兩點是估算用量時最容易算錯的地方。

![會計入與不計入 Automation step 用量的項目](./image-03.webp)
<em>會計入與不計入 Automation step 用量的項目</em>

### 條件的計算方式

- 每個條件執行時算 1 個 step，不論結果是通過或未通過
- 篩選條件直接寫在觸發器內時，觸發與篩選合計只算 1 個 step
- 篩選條件另外設成獨立的條件元件時，觸發與條件各算 1 個 step
- 單一條件同時檢查多個項目，仍然只算 1 個 step

### 不計入用量的項目

- 流程在執行任何動作之前就停止的那一次執行。自 2026 年 11 月 5 日起，這類執行在稽核紀錄中顯示為「No actions performed」
- 被中止或被節流（throttled）的執行
- 因 Atlassian 端錯誤而失敗的步驟
- 系統步驟：Log action、Create variable、Create lookup table、Re-fetch work item data、Lookup work items

### Rovo 步驟另外計算

流程中的 Rovo 步驟（例如 Use Agent、Use Rovo）消耗的是 Rovo credits，不會從 Automation step 額度扣除。含有 Rovo 步驟的流程，需要同時留意兩種額度。

Rovo credits 怎麼計算、如何試算預算，可以參考[用 Claude、ChatGPT 連 Jira 的 Rovo credits 計費解析](/blog/rovo-credits-mcp-billing/)。

## 額度用完會發生什麼

額度用完後的結果取決於組織是否開啟超量計費（pay-as-you-go）：開啟時流程繼續執行並按量收費，關閉時新的流程會暫停。

超額收費的生效時間，以及關閉超額使用、設定上限的做法，可以參考我們先前發布的[Atlassian 超額用量收費（UBP）公告](/news/atlassian-usage-based-pricing/)。

![額度用完後，超量計費開啟與關閉的兩種結果](./image-04.webp)
<em>額度用完後，超量計費開啟與關閉的兩種結果</em>

### 超量計費開啟：繼續執行，按量付費

- 超出每月額度的部分，每 1,000 個 step 收費 0.50 美元
- 官方估算公式：（實際用量 − 內含額度）÷ 1,000 × 0.50
- 官方範例：當月使用 12,000 個 step、內含額度 5,000 個 step，超量費用為 3.50 美元

### 超量計費關閉：新的流程暫停

- 新觸發的流程會停止，直到下一個計費週期重置或加購 step pack 為止
- 已經在執行中的流程會跑完
- 暫停期間發生的觸發事件不會排入佇列，也不會在事後補執行
- 手動觸發的流程同樣會暫停
- 既有的工作項目與人工操作不受影響

對多數團隊而言，第二種情況的風險高於第一種。超量費用金額可以預估，但流程暫停期間漏掉的指派、通知與 SLA 提醒，事後無法補回。

### 通知與加購

- 用量達到額度的 80% 與 100% 時，帳務管理員（billing admin）會收到通知
- step pack 可以隨時加購，分為 committed pack 與 usage pack 兩種
- 無法將個別流程標記為「業務關鍵」來保證優先執行

## 管理員的檢查步驟

下列五個步驟的目的，是確認組織目前的用量落在哪裡，以及額度用完時會發生哪一種結果。

1. 查看組織整體用量
   - 進入 Atlassian Administration，開啟 Usage → Meters overview（[admin.atlassian.com/meters](https://admin.atlassian.com/meters)）
   - 確認 Automation 的當期用量、內含額度、用量趨勢與計費週期起訖日
2. 找出消耗最多 step 的流程
   - 進入各產品的 Automation → Usage 分頁
   - 依流程查看用量明細，記下排名前幾名的流程與其執行頻率
3. 確認超量計費的設定
   - 確認組織目前是開啟或關閉 pay-as-you-go
   - 開啟時，用官方公式估算每月可能的超量費用
   - 關閉時，列出暫停後影響最大的流程，並決定是否預先加購 step pack
4. 確認通知會送到正確的人
   - 80% 與 100% 的用量通知只寄給帳務管理員
   - 帳務管理員與 Jira 管理員不是同一人時，需要約定轉知方式
5. 精簡高用量的流程
   - 把獨立的條件元件改寫進觸發器的篩選，減少每次執行的 step 數
   - 降低排程類流程的執行頻率，或縮小觸發範圍
   - 停用已經沒有人使用的流程

各方案的內含額度可用官方的 [usage calculator](https://www.atlassian.com/resources/usage/calculator) 試算。

## 三個主要影響

### 1. 流程的設計方式會直接影響用量

舊制下，一條流程的長短不影響計數。新制下，同一件事用 4 個 step 或 8 個 step 完成，用量相差一倍。流程設計從「能不能動」變成「用多少 step 完成」。

### 2. 用量管理從產品層級移到組織層級

額度由所有產品共用，單一產品管理員已經無法只看自己的範圍。組織需要有人負責整體用量，並定期檢視 Meters overview。

### 3. 超量計費的開關是一項營運決策

開啟代表接受變動費用，關閉代表接受流程可能中斷。兩種選擇都合理，但需要由帳務管理員與產品管理員共同決定，而不是維持預設值。

## 如何得到更好的結果

- 每月固定檢視一次各產品 Automation → Usage 分頁的流程排名
- 新增流程時，優先把篩選條件寫在觸發器內
- 為高頻率的流程保留備援做法，例如額度用完時改由人工處理的清單
- 含 Rovo 步驟的流程，另外追蹤 Rovo credits 的用量
- 用量經常接近額度時，評估預先加購 step pack 是否比按量付費合適

## 常見問題

### Q1｜新制從什麼時候開始？

> <strong>2026 年 12 月 3 日。</strong> 自這一天起，用量改以 step 計算。另外自 2026 年 11 月 5 日起，流程在執行任何動作前就停止的執行不計入用量。

### Q2｜Enterprise 方案還是無限量嗎？

> <strong>不是。</strong> Enterprise 方案改為組織共用的額度，超出後同樣適用按量付費或加購 step pack。

### Q3｜條件沒有通過，也會扣 step 嗎？

> <strong>會。</strong> 每個條件只要執行就算 1 個 step。不過整次執行若在任何動作之前就停止，該次執行的 step 不計入用量。

### Q4｜Rovo agent 的步驟算 Automation step 嗎？

> <strong>不算。</strong> Rovo 步驟消耗的是 Rovo credits，與 Automation step 額度分開計算。

### Q5｜額度用完後，暫停期間的事件會補跑嗎？

> <strong>不會。</strong> 暫停期間的觸發事件不會保存，也不會在額度恢復後補執行。

### Q6｜可以指定某些流程優先執行嗎？

> <strong>不行。</strong> 官方建議的做法是監控用量、加購 step pack，以及精簡或降低低優先流程的執行頻率。

### Q7｜各方案每月內含多少 step？

> <strong>官方授權說明頁沒有列出各方案的數字。</strong> 頁面只說明額度依訂閱與方案等級決定。組織的實際額度顯示在 Meters overview，也可用官方 usage calculator 試算。

## 結語

Automation 改以 step 計量後，管理的重點從「這個產品跑了幾次」轉為「整個組織用了幾步」。對多數組織而言，第一步是打開 Meters overview 確認目前的用量，再決定超量計費要開啟或關閉。

貴組織目前消耗最多 step 的是哪一類自動化流程？歡迎分享實際的觀察。

## 資料來源

- [Atlassian Automation licensing](https://www.atlassian.com/licensing/automation)（Atlassian 官方授權說明頁）
- [Atlassian usage calculator](https://www.atlassian.com/resources/usage/calculator)
- [What is platform usage](https://support.atlassian.com/organization-administration/docs/what-is-platform-usage/)（Atlassian Support）
