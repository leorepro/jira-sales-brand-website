---
title: "【操作指南】Rovo credits 超額使用設定：關閉超額使用、設定每月上限與查看用量"
seoTitle: "Rovo credits 超額使用設定：關閉 pay as you go 與設定上限"
description: "Atlassian 的用量計費已經生效。這份操作指南帶管理員到 Usage > Meters 確認 pay as you go 的狀態，說明如何關閉超額使用、設定每月上限，以及每個月要看哪些數字。"
category: blog
date: 2026-12-31
cover: ./cover.webp
tags: ["Rovo", "Automation", "用量計費", "Jira 管理員", "操作指南"]
author: "Leo Chiang"
---

Atlassian 的用量計費（Usage-Based Pricing）已經從 2026 年 12 月 3 日開始生效。超過方案內含額度的用量會不會變成帳單上的費用，由一個設定決定：**pay as you go**，也就是超額使用。

先講結論：

- 到 Atlassian Administration 的 **Usage > Meters**，點進 **Rovo credits**。
- 看頁面最下方 **Monthly pay as you go** 那一列。
- 顯示 **0 (Disabled)**，代表超額使用已經關閉，額度用完也不會產生超額費用。
- 顯示其他內容，代表超額使用是開啟的，請依這篇的步驟設定上限或關閉。

需要的權限：organization admin 或 billing admin。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#先看懂用量怎麼扣">先看懂：用量怎麼扣</a></li>
<li><a href="#步驟-1找到用量頁面">步驟 1：找到用量頁面</a></li>
<li><a href="#步驟-2確認-pay-as-you-go-的狀態">步驟 2：確認 pay as you go 的狀態</a></li>
<li><a href="#步驟-3關閉超額使用">步驟 3：關閉超額使用</a></li>
<li><a href="#步驟-4想保留超額使用時設定每月上限">步驟 4：想保留超額使用時，設定每月上限</a></li>
<li><a href="#每個計量項目都要檢查">每個計量項目都要檢查</a></li>
<li><a href="#關閉之前先確認會影響哪些功能">關閉之前，先確認會影響哪些功能</a></li>
<li><a href="#進階限制單一使用者的用量">進階：限制單一使用者的用量</a></li>
<li><a href="#設定完成後每個月看一次">設定完成後，每個月看一次</a></li>
<li><a href="#常見問題">常見問題</a></li>
</ol></div>

## 先看懂：用量怎麼扣

每個計量項目的用量，會依固定順序扣抵：先用方案內含額度，再用預購的用量套件，最後才是超額使用。

![用量扣抵順序：方案內含額度、預購的用量套件、超額使用，以及關閉與開啟 pay as you go 的差別](./fig-01-usage-order.webp)
<em>只有第三段會產生額外費用。關閉 pay as you go，用量就不會進到第三段。</em>

三個名詞對應後台的英文：

| 中文 | 後台顯示 | 說明 |
| --- | --- | --- |
| 方案內含額度 | Monthly allowance | 包含在訂閱費用裡，每月重設，沒用完不會累積到下個月 |
| 用量套件 | Usage pack | 預先購買的額度，費用固定 |
| 超額使用 | Pay as you go | 依實際用量計費，列在下一期帳單 |

## 步驟 1：找到用量頁面

1. 前往 Atlassian Administration，選擇你的組織。
2. 在左側選單選擇 **Usage > Meters**。
3. 列表會顯示組織裡所有的計量項目。選擇 **Rovo credits**。

![Atlassian Administration 的 Meters 頁面，列出 Automation steps、Rovo credits 等計量項目](./shot-01-meters.webp)
<em>Meters 頁面。Allowance source 欄顯示目前用的是哪一種額度，Usage 欄顯示本期用量。</em>

## 步驟 2：確認 pay as you go 的狀態

進入 Rovo credits 頁面後，捲到最下方的 **Allowance sources** 表格，看 **Monthly pay as you go** 那一列。

![Rovo credits 頁面下方的 Allowance sources 表格，Monthly pay as you go 顯示 0 (Disabled)，右側是 Enable 按鈕](./shot-02-rovo-table.webp)
<em>這個組織的 Rovo credits 超額使用是關閉的：Usage 欄顯示 0 (Disabled)，右側的按鈕是 Enable。</em>

這一列會有三種狀態：

![三種狀態對照：0 (Disabled) 是已關閉、顯示上限數字是已開啟且有上限、No limit set 是已開啟且沒有上限](./fig-02-three-states.webp)
<em>用 Usage 欄的文字判斷目前是哪一種狀態。</em>

| Usage 欄顯示 | 右側按鈕 | 代表 | 需要做什麼 |
| --- | --- | --- | --- |
| 0 (Disabled) | Enable | 超額使用已關閉 | 不需要動作，除非你想開啟 |
| 已設定的每月上限 | Update limit | 已開啟，有每月上限 | 確認上限是否符合預算 |
| (No limit set) | Set limit | 已開啟，沒有上限 | 依步驟 3 關閉，或依步驟 4 設定上限 |

從頁面右上角的 **•••** 選單也可以確認。Pay as you go 區塊只有 **Enable** 一個選項時，代表目前是關閉的。

![Rovo credits 頁面右上角的選單，Pay as you go 區塊只有 Enable](./shot-03-rovo-menu.webp)
<em>超額使用關閉時，選單裡只有 Enable。不想產生超額費用，就不要點它。</em>

**提醒：** 原廠說明寫的是 pay as you go 預設開啟，但每個組織的實際狀態可能不同。不要用猜的，請進後台看一次。

## 步驟 3：關閉超額使用

超額使用開啟時，頁面右上角的 **•••** 選單會多出兩個選項：**Set limit** 與 **Disable**。

![計量項目頁面右上角的選單，Pay as you go 區塊有 Set limit 與 Disable 兩個選項](./shot-04-csm-menu.webp)
<em>超額使用開啟時的選單。這張畫面取自 Customer Service Management AI agent resolutions，Rovo credits 的選單位置相同。</em>

<details class="steps">
<summary>關閉超額使用的步驟</summary>

1. 在 **Usage > Meters** 選擇要設定的計量項目。
2. 開啟右上角的 **•••** 選單。
3. 在 Pay as you go 區塊選擇 **Disable**。
4. 依畫面再確認一次。
5. 回到頁面下方的表格，確認 Monthly pay as you go 顯示 **0 (Disabled)**。

</details>

補充三點：

- 選項名稱可能顯示為 **Disable** 或 **Disable pay as you go**，是同一個功能。
- 從 **Billing and subscriptions** 的訂閱列表選擇同一個計量項目，也可以做相同的設定。
- 關閉後隨時可以再開啟。開啟時組織必須已經有付款方式；沒有的話，要先由 billing admin 填寫付款資料。

## 步驟 4：想保留超額使用時，設定每月上限

如果希望額度用完後服務不中斷，但要控制預算，可以保留超額使用，再加上每月上限。

<details class="steps">
<summary>設定每月上限的步驟</summary>

1. 在 **Usage > Meters** 選擇要設定的計量項目。
2. 在頁面下方 Monthly pay as you go 那一列選擇 **Set limit**，或從右上角 **•••** 選單選擇 **Set limit**。
3. 在 **Monthly limit** 選擇一個預設級距，或選擇 **Custom** 自行輸入。
4. 確認畫面上顯示的單價。
5. 選擇 **Save**。

</details>

![Set pay-as-you-go limit 對話框：Monthly limit 有多個級距、Custom 與 No limit，下方顯示每次的單價](./shot-05-limit-dialog.webp)
<em>設定每月上限的對話框，畫面取自 Customer Service Management AI agent resolutions。選擇 No limit 代表沒有自訂上限。</em>

設定上限時要注意：

- **先確認上限的單位。** 對話框會顯示上限的單位與單價，上圖的單位是解決次數。設定前先換算成金額：上限 × 單價。例如單價 0.01 美元、上限 10,000 個單位，每月超額費用最多 100 美元。
- **上限不要設得比已經產生的超額用量低。** 這樣設定的話，計費功能會暫停到下次重設。
- **上限不需要每個月重設。** 設定一次就會持續生效。
- **已經有上限時，按鈕會顯示 Update limit。** 用它修改既有的上限。

## 每個計量項目都要檢查

超額使用是每個計量項目各自設定的。關閉 Rovo credits 的超額使用，不會連帶關閉其他項目。

![三個常見的計量項目與超額單價：Rovo credits 每 credit 0.01 美元、Automation steps 每 1,000 個步驟 0.50 美元、AI agent resolutions 每次解決 1.00 美元](./fig-03-three-meters.webp)
<em>三個常見的計量項目與超額單價。實際費率以貴組織的合約為準。</em>

Meters 列表還可能出現 Assets objects、Bitbucket 等其他項目，依貴組織訂閱的產品而定。請把列表上的每一項都點進去，重複步驟 2 的檢查。最常見的三項是：

| 計量項目 | 超額單價 | 誰會用到 |
| --- | --- | --- |
| Rovo credits | 每 credit 0.01 美元 | 有使用 Rovo Chat、Rovo agent，或用外部 AI 工具連 Atlassian 的組織 |
| Automation steps | 每 1,000 個步驟 0.50 美元 | 有自動化規則的組織 |
| Customer Service Management AI agent resolutions | 每次解決 1.00 美元 | 有使用 Customer Service Management AI agent 的組織 |

在 Meters 列表上有一個快速判斷的方法：Allowance source 欄顯示 **Monthly pay as you go**，或 Usage 欄出現 **(No limit set)**，代表這個項目的用量直接以超額使用計費，請優先確認。

![Customer Service Management AI agent resolutions 的 Allowance sources 表格，Monthly pay as you go 顯示 0 (No limit set)，右側是 Set limit 按鈕](./shot-06-csm-table.webp)
<em>超額使用開啟、沒有上限時的樣子：Usage 欄顯示 (No limit set)，右側按鈕是 Set limit。</em>

## 關閉之前，先確認會影響哪些功能

關閉超額使用後，額度用完時需要計費的功能會暫停，直到下次重設或加購用量套件。

- **Rovo credits：** 需要消耗 credits 的互動會暫停，例如 Rovo Chat 與 Rovo agent。
- **Automation steps：** 自動化規則會停止執行，直到用量重設。
- **AI agent resolutions：** AI agent 不再直接解決請求，改為替客戶建立一張工單，由人員處理。

使用 Jira Service Management 或 Service Collection 的組織要特別留意：額度用完後，Request Resolver、Self-service Agent 這類功能也會一併暫停，可能影響 Help Center 的自動回覆與工單分派。

建議的做法：

- **面向客戶的服務：** 不要直接關閉，改成設定每月上限。
- **內部使用的功能：** 可以先關閉，觀察一個月的用量再決定。
- **用量可以預估：** 考慮預購用量套件，每月支出固定。

用量達到額度的 80% 與 100% 時，organization admin 與 billing admin 會收到通知，可以在暫停之前先處理。

## 進階：限制單一使用者的用量

Rovo credits 是整個組織共用的。如果擔心少數人或某個 agent 用掉全部的額度，可以另外設定個別的用量上限。

這和超額使用的每月上限是兩件事：

| 設定 | 控制的對象 | 位置 |
| --- | --- | --- |
| Pay as you go 每月上限 | 整個組織的超額用量 | 計量項目頁面的 Set limit |
| Usage limits | 單一使用者、agent 或 service account 的用量 | Rovo credits 頁面的 Set usage limits |

在 Rovo credits 頁面選擇 **Set usage limits**，可以用上傳 CSV 檔的方式批次設定。

![Set usage limits 的設定精靈：說明可以上傳 CSV 檔或使用 API，分為 Before you begin、Upload CSV file、Review 三個步驟](./shot-07-usage-limits.webp)
<em>Set usage limits 的設定精靈，支援上傳 CSV 檔或使用 API。</em>

使用前要知道：

- 只有 organization admin 可以管理個別的用量上限。
- 個別上限不會替使用者保留額度。所有人的上限加總可以超過組織的總額度。
- 調高個別上限不會增加組織的 credits。
- 使用者達到自己的上限時，只有他的計費操作會暫停，其他人不受影響。
- 使用者要求更多額度時，通知方式在 **Usage > Settings** 的 **Requests from users** 設定，例如寄信給管理員。

## 設定完成後，每個月看一次

設定不是做完就結束。建議每個月在重設日之前看一次用量。

用量與重設日期都在同一個頁面：**Usage > Meters**，點進要看的計量項目。

![Rovo credits 頁面上方：日期區間、Total usage forecast、Forecasted pay-as-you-go usage、Monthly reset date 三個數字，以及 Credits this period](./shot-08-usage-reset.webp)
<em>Rovo credits 頁面上方。右上的日期區間是本期的計費週期，Monthly reset date 是下次重設的日期，Credits this period 是本期已經使用的用量。</em>

| 想知道 | 看哪裡 |
| --- | --- |
| 本期用了多少 | **Credits this period**，或頁面下方 Allowance sources 表格的 Used this period 欄 |
| 用了額度的多少 | Allowance sources 表格的 Usage 欄，格式是「已用量 of 額度」 |
| 這一期從哪天到哪天 | 右上角的日期區間，標示 Current 的是本期 |
| 額度哪一天重設 | **Monthly reset date**，或 Allowance sources 表格的 Reset date 欄 |
| 前幾期的用量 | 點右上角的日期區間，切換到其他週期 |

1. **看用量與額度的比例。** 在 Meters 列表看每個項目的 Usage 欄。
2. **看預估值。** Rovo credits 頁面上方的 **Total usage forecast** 是本期預估總用量，**Forecasted pay-as-you-go usage** 是預估的超額用量。
3. **看是誰在用。** Rovo credits 頁面的 **Apps**、**Actors**、**Features** 分頁，分別依產品、使用者或 agent、功能顯示用量。
4. **確認重設日。** **Monthly reset date** 是下次額度重設的日期。
5. **需要留存紀錄時匯出。** 選擇 **Export data** 可以匯出 CSV 檔，最多涵蓋 3 個月的資料。

圖表與表格的數字會延遲幾個小時，重設日當天可能還會顯示上一期的用量。

## 常見問題

<details class="steps">
<summary>超額使用關閉後，還會收到超額費用嗎？</summary>

關閉之後不會再產生新的超額用量。關閉之前已經產生的用量，仍然會列在下一期帳單。

</details>

<details class="steps">
<summary>我們沒有在用 Rovo，還需要檢查嗎？</summary>

需要。外部 AI 工具透過 MCP 連到 Atlassian 時，部分查詢也會消耗 Rovo credits。Automation steps 則和 Rovo 完全無關，只要有自動化規則就會累積用量。

</details>

<details class="steps">
<summary>額度什麼時候重設？</summary>

每個月在用量計費日重設，日期顯示在計量項目頁面的 Monthly reset date。沒用完的額度不會累積到下個月。

</details>

<details class="steps">
<summary>可以只關閉某一個產品的超額使用嗎？</summary>

超額使用是以計量項目為單位設定，不是以產品為單位。Rovo credits 由組織內所有產品共用，所以設定會套用到整個組織。

</details>

<details class="steps">
<summary>誰可以修改這些設定？</summary>

organization admin 與 billing admin 都可以關閉超額使用、設定或修改每月上限。

</details>

## 需要協助嗎？

如果需要協助評估用量、選擇合適的設定方式，或購買用量套件，歡迎與我們聯繫。

<p><a class="btn btn--primary" href="/contact/" data-track="聯絡鈦坦科技（Rovo credits 超額使用設定指南）">聯絡鈦坦科技</a></p>

延伸閱讀：

- <a href="/news/atlassian-usage-based-pricing/" data-track="Rovo credits 超額使用設定指南：延伸閱讀 UBP 公告">【重要公告】Atlassian 12/3 起對 Rovo、Automation 等功能超額用量收費（UBP）</a>
- <a href="../rovo-credits-mcp-billing/" data-track="Rovo credits 超額使用設定指南：延伸閱讀 MCP 計費">用 Claude、ChatGPT 連 Jira 時的 Rovo credits 計費規則、預算試算與省點做法</a>

## 參考資料

- Atlassian Support：Manage pay as you go for a meter
- Atlassian Support：How Rovo credits work
- Atlassian Support：What is platform usage
- Atlassian Support：Set or change usage limits
- Atlassian Support：How is my usage calculated（Automation）
- Atlassian Support：Manage usage for AI agent resolutions

後台畫面與選項名稱可能隨原廠更新而調整，實際可用功能依方案而異。
