---
title: "【新功能整理】18 個新觸發條件：用 Google Drive、Salesforce、Teams、GitHub 的事件啟動 Rovo agent 與 Automation"
seoTitle: "Rovo agent 與 Automation 新增 18 個外部觸發條件：Google Drive、Salesforce、Teams、GitHub"
description: "Atlassian 新增 18 個來自 Google Drive、Salesforce、Microsoft Teams、GitHub 的觸發條件，Rovo agent 與 Automation 都能使用。這篇用實際畫面整理完整清單、兩種設定方式、適合的情境，以及啟用前要知道的事。"
category: blog
date: 2027-01-02
cover: ./cover.webp
tags: ["Rovo", "Automation", "Rovo agent", "新功能", "整合"]
author: "Leo Chiang"
---

很多工作的起點不在 Jira 或 Confluence 裡：合約放進了 Google Drive、業務在 Salesforce 開了商機、客戶在 Teams 頻道留了意見、工程師在 GitHub 合併了 PR。以往要讓 Atlassian 這邊跟著動，通常得有人手動開單或轉貼。

Atlassian 這次新增 <strong>18 個觸發條件（trigger）</strong>，讓這些外部事件可以直接啟動 Rovo agent 或 Automation。

先講結論：

- 新增的觸發條件來自四個工具：Google Drive 6 個、Salesforce 4 個、Microsoft Teams 3 個、GitHub 5 個。
- 同一個事件有兩種用法：直接掛在 Rovo agent 上，或當成 Automation flow 的起點。
- 使用前要先由組織管理員在 Atlassian Administration 連接對應的工具。
- 不是每個觸發條件都即時，Salesforce 的事件可能要 1 到 3 小時才會啟動。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#這次新增了什麼">這次新增了什麼</a></li>
<li><a href="#同一個事件兩種用法">同一個事件，兩種用法</a></li>
<li><a href="#可以拿來做什麼">可以拿來做什麼</a></li>
<li><a href="#怎麼開始設定">怎麼開始設定</a></li>
<li><a href="#掛在-agent-上的觸發條件要知道的事">掛在 agent 上的觸發條件要知道的事</a></li>
<li><a href="#啟用前的提醒">啟用前的提醒</a></li>
<li><a href="#常見問題">常見問題</a></li>
<li><a href="#結語">結語</a></li>
</ol></div>

## 這次新增了什麼

![原廠公告圖：18 個新觸發條件，來自 Google Drive、Salesforce、Microsoft Teams 與 GitHub](./shot-00-official-banner.webp)
<em>18 個新觸發條件，Automation 與 Rovo agent 都能使用。</em>

完整清單如下，名稱保留英文，方便你在畫面上對照：

![18 個新觸發條件依工具分類的清單](./fig-01-eighteen-triggers.webp)
<em>18 個新觸發條件：Google Drive 6 個、Salesforce 4 個、Microsoft Teams 3 個、GitHub 5 個。</em>

- **Google Drive（6 個）**：File created、Folder created、File updated、File renamed、File moved to a folder、File shared
- **Salesforce（4 個）**：Opportunity created、Opportunity updated、Case created、Case updated
- **Microsoft Teams（3 個）**：Message sent in a channel、Channel created、Channel archived
- **GitHub（5 個）**：Pull request created、Pull request merged、Workflow run completed、Pull request approval status changed、Branch created

在 Automation 的觸發條件清單裡搜尋工具名稱，就能看到這 18 個事件，目前都帶有 **Beta** 標籤：

![Automation 的 Add a trigger 清單，分別搜尋 Google Drive、Salesforce、Teams、GitHub 的結果](./shot-02-automation-trigger-picker.webp)
<em>在 Automation 的 Add a trigger 清單搜尋四個工具，合計 18 個觸發條件。</em>

畫面上的名稱會帶上工具名稱，有幾個和公告的寫法略有不同，搜尋時可以留意：

- File moved to a folder，畫面上是 **File moved in Google Drive**
- Message sent in a channel，畫面上是 **Message posted in Microsoft Teams**
- Pull request approval status changed，畫面上是 **Pull request approval changed in GitHub**

## 同一個事件，兩種用法

這批觸發條件可以用在兩個地方，差別在「事件發生之後，由誰接手」。

![同一個外部事件，可以掛在 Rovo agent 上，也可以當成 Automation flow 的起點](./fig-02-two-ways.webp)
<em>外部事件可以直接啟動 agent，也可以啟動一條 Automation flow。</em>

| | 掛在 Rovo agent 上 | 用在 Automation |
|---|---|---|
| 在哪裡設定 | Studio 的 agent 頁面 | Jira 或 Confluence 的 Automation |
| 事件之後做什麼 | 由 agent 依提示詞處理 | 依 flow 的條件與動作執行 |
| 適合的情況 | 需要判讀內容、整理、撰寫 | 步驟固定、需要條件分流 |
| 能不能混用 | — | 可以，flow 裡能再接 agent |

怎麼選可以用一個簡單的原則：事情需要「讀懂內容再決定」，交給 agent；步驟固定、每次都一樣，用 Automation。

## 可以拿來做什麼

原廠舉了四個起點，各對應一個工具：

- **合約先過一輪初審（Google Drive → agent）**：資料夾裡新增合約時，由 agent 依公司準則先看過、標出要留意的條款，再建立 Jira 工作項目給法務。
- **新商機先做好功課（Salesforce → agent）**：建立商機時，由 agent 蒐集客戶背景、在 Confluence 草擬交接文件，並建議下一步。
- **意見變成可處理的工作（Teams → agent）**：意見回饋頻道有新訊息時，由 agent 分類、建立 Jira 工作項目，並回覆處理資訊。
- **程式合併後通知團隊（GitHub → Automation）**：PR 合併時啟動一條 flow，把更新通知團隊。

這些是起點，不是現成的流程範本。agent 要做得到，還是得給它明確的指示、需要的工具，以及對應的存取權限。

## 怎麼開始設定

### 步驟 0：連接外部工具

要使用這些觸發條件，必須先把對應的工具連接到 Atlassian，這一步要由組織管理員在 Atlassian Administration 完成。

還沒連接時，在 Automation 選了外部事件，設定面板會先要求連接，沒有其他欄位可以填：

![選擇 Pull request merged in GitHub 之後，面板顯示需要先連接 GitHub，並有 Connect 按鈕](./shot-03-connect-github.webp)
<em>尚未連接 GitHub 時，觸發條件的設定面板只有 Connect 按鈕。</em>

### 做法一：掛在 Rovo agent 上

1. 在 Studio 打開你的 agent，按 **Edit** 進入編輯畫面。
2. 在 **Triggers** 欄位按 **Add trigger**。
3. 選擇要用的事件。
4. 設定觸發條件與連線，並寫一段提示詞，說明事件發生時 agent 要做什麼。

![Studio 的 agent 編輯畫面，Triggers 欄位有 Add trigger 按鈕](./shot-01-agent-add-trigger.webp)
<em>進入編輯畫面後，Triggers 欄位才會出現 Add trigger 按鈕。</em>

按下 Add trigger 會開啟事件清單。清單最上方會提醒這個 agent 將以誰的權限執行讀寫動作：

![agent 的 Add a trigger 視窗，上方提示 agent 會使用你的權限，下方列出可選的事件](./shot-04-agent-trigger-picker.webp)
<em>agent 的 Add a trigger 視窗：上方是權限提示，下方是可以選的事件。</em>

提醒一點：在還沒連接外部工具的站台上，agent 這邊的清單只會列出 Atlassian 產品的事件，搜尋 GitHub 或 Salesforce 不會有結果。Automation 的清單則會先列出外部事件，選了之後才要求連接。

### 做法二：用在 Automation

1. 在 Jira 或 Confluence 打開 Automation，建立一條 flow。
2. 在 **Add a trigger** 清單搜尋工具名稱，選擇要用的事件。
3. 完成連線與設定，加上條件與動作，儲存後啟用。

以 GitHub 的事件為例，觸發條件上會有 GitHub 連線與 Repository 兩個欄位，連接完成後才能設定。

## 掛在 agent 上的觸發條件要知道的事

直接掛在 agent 上的觸發條件，原廠稱為 inline triggers。用之前有幾件事要先了解：

| 項目 | 說明 |
|---|---|
| **計費** | 觸發後只會用到 agent 工作所需的 Rovo credits，不會用到 Automation 的額度 |
| **權限** | 預設以觸發條件擁有者的權限執行；agent 使用 agent account 時，則以 agent 的權限執行 |
| **誰能修改** | 只有擁有者能改提示詞、目標與連線；其他能存取這個 agent 的人可以開關、刪除，或加上自己的觸發條件 |
| **管理員** | 看得到，也能開關。agent 的觸發條件會出現在 Automation 的規則清單與稽核日誌中 |
| **執行紀錄** | 每次執行都有紀錄，可以在 Automation 打開來看觸發條件、agent，以及它呼叫過的每個工具 |
| **建立的條件** | 需要同時具備建立 agent 與建立自動化的權限 |

兩個實用的建議：

- **確認 agent 有對應的工具。** 提示詞要它留言，它就需要有留言的工具。
- **會自己動作的 agent，建議給它 agent account。** 這樣它做的事會顯示在 agent 自己的名字底下，不會掛在你的帳號上。

## 啟用前的提醒

**不是每個事件都即時。** 各工具的送達時間不同，Salesforce 的事件可能要 1 到 3 小時才會啟動執行。需要立刻處理的情境（例如緊急案件升級），不適合只靠這類觸發條件。

**事件量大的來源要先想好範圍。** 像頻道訊息、PR 合併這類事件可能很頻繁，每一次都會啟動 agent 並使用 Rovo credits。建議先從單一頻道、單一資料夾或單一 repository 開始，確認結果有用再擴大。

**先顧好通知的品質。** 自動化的目的是讓對的人收到有用的資訊。如果每個小事件都發通知，大家很快就會忽略它。

**上線後看執行紀錄。** 第一週多看幾次執行紀錄，確認 agent 做的事情符合預期，再放手讓它跑。

## 常見問題

<details class="steps">
<summary>在觸發條件清單裡找不到 Google Drive、Salesforce 這些事件？</summary>

在 Automation 的清單裡，用工具名稱搜尋就找得到。如果是在 agent 的 Add a trigger 清單裡找不到，通常是組織管理員還沒有在 Atlassian Administration 連接對應的工具，請先請管理員完成連接。

</details>

<details class="steps">
<summary>掛在 agent 上的觸發條件，會不會用到 Automation 的額度？</summary>

不會。直接掛在 agent 上的觸發條件只會用到 agent 工作所需的 Rovo credits。

</details>

<details class="steps">
<summary>同一個事件，可以同時給 agent 和 Automation 用嗎？</summary>

可以。這批觸發條件在兩邊都能使用，你可以依工作的性質選擇，也可以在 Automation 的 flow 裡再接上 agent。

</details>

<details class="steps">
<summary>Salesforce 的事件為什麼隔了很久才執行？</summary>

各工具的送達時間不同，Salesforce 的事件可能要 1 到 3 小時才會啟動執行。設計流程時要把這段時間算進去。

</details>

<details class="steps">
<summary>agent 自動做的事，會顯示成是我做的嗎？</summary>

預設會以觸發條件擁有者的權限執行。如果希望動作顯示在 agent 自己的名字底下，可以讓 agent 使用 agent account。

</details>

<details class="steps">
<summary>管理員可以關掉別人設定在 agent 上的觸發條件嗎？</summary>

可以。agent 的觸發條件會出現在 Automation 的規則清單與稽核日誌中，管理員可以把它開啟或關閉。

</details>

## 結語

這次更新的重點是「起點」變多了：工作不必先進到 Jira 或 Confluence，外部工具發生的事件就能直接啟動 agent 或自動化流程。開始使用時記住三件事：先請管理員連接工具、依工作性質選擇 agent 或 Automation、把送達時間與 Rovo credits 用量算進去。

## 需要協助嗎？

跨工具的自動化牽涉到連線設定、權限、用量與治理。鈦坦科技是 Atlassian 黃金級解決方案合作夥伴，可以協助評估適合的情境、規劃 agent 與自動化的做法。

<p><a class="btn btn--primary" href="/contact/" data-track="聯絡鈦坦科技（外部觸發條件）">聯絡鈦坦科技</a></p>

延伸閱讀：

- <a href="../jira-automation-draft-flows/" data-track="外部觸發條件：延伸閱讀 Automation 草稿">【搶先體驗】Jira Automation 草稿（Draft flows）：規則改到一半先存著，按下 Enable 才上線</a>
- <a href="../rovo-credits-pay-as-you-go-settings/" data-track="外部觸發條件：延伸閱讀 Rovo credits 超額設定">【操作指南】Rovo credits 超額使用設定：關閉超額使用、設定每月上限與查看用量</a>
- <a href="../automation-step-billing/" data-track="外部觸發條件：延伸閱讀 步驟計費">Atlassian Automation 計費新制解析：改以 step 計量後，管理員該知道的事</a>

## 參考資料

- Atlassian Community：Kick off your agents and automations with Salesforce, Google Drive, GitHub and MS Teams triggers（Atlassian Automation 團隊）
- Atlassian Community：Announcing: Inline triggers for Rovo agents（Rovo Studio Automations 團隊）

畫面與選項名稱可能隨原廠更新而調整，實際可用功能依方案而異。
