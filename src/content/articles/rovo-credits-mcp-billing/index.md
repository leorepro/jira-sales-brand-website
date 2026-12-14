---
title: "[實務指南] 用 Claude、ChatGPT 連 Jira，一次提問可能用掉一個人整月的 Rovo credits：計費規則、預算試算與省點做法完整解析"
seoTitle: "Atlassian MCP 會扣 Rovo credits 嗎？計費規則與預算試算"
description: "Claude、ChatGPT 透過 Atlassian MCP 連 Jira 與 Confluence，哪些呼叫會扣 Rovo credits？整理計費規則、8 個管理情境、50 人團隊預算試算與 7 個省點做法。"
category: blog
date: 2026-12-14
cover: ./cover.webp
tags: ["MCP", "Rovo", "AI", "Jira 管理員", "Claude"]
author: "Leo Chiang"
---

2026 年 12 月 3 日起，Rovo credits 超出額度的用量開始計費，而且預設是開啟的。同一時間，團隊正在用 Claude、ChatGPT、Cursor 這類 AI 工具透過 Atlassian MCP server 連接 Jira 與 Confluence。一次「幫我找出相關的所有東西」的提問，原廠估計要 10 到 25 credits，而 Jira Standard 每人每月的額度只有 25 credits。

多數管理員不知道這件事，原因有三個。外部 AI 工具的用量和站台有沒有開啟 Rovo 無關；用量報表上沒有一行叫做 MCP；AI 會自己決定要不要呼叫計費的工具，使用者本人通常也不知道。等到帳單出現超額，才開始回頭找是誰用的、用在哪裡。

本文完整整理 Atlassian MCP server 的點數消耗規則，逐一查閱原廠的計費說明、工具清單與社群實測，回答三個問題：哪些呼叫會扣點、一年要編多少預算、怎麼用才省。

三種讀者可以直接跳到自己的段落：

- <strong>站台管理員</strong>：想知道用量從哪裡來、怎麼看、怎麼關。看「給管理員：8 個情境」與「第一次檢查」。
- <strong>主管與預算負責人</strong>：想知道要編多少預算、要不要設上限。看「一年該編多少預算」。
- <strong>工程師與 agent 開發者</strong>：想在不犧牲功能的前提下少扣點。看「7 個省點做法」。

閱讀前的前提：

- 用量與權限的設定都屬於 organization 層級，需要 organization admin 角色。
- Rovo credits 的額度隨 Standard、Premium、Enterprise 方案提供，Free 方案不在本文討論範圍。
- 本文依 2026 年 12 月的原廠文件與管理後台整理。原廠對各工具是否計費的用詞多為「多數」「可能」，實際數字以你的 Usage 報表為準。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>先看全貌：扣不扣點，看的是工具類型</li>
<li>給管理員：8 個情境，會不會扣點、扣多少、怎麼管</li>
<li>給主管與預算負責人：一年該編多少預算</li>
<li>給工程師：7 個省點做法</li>
<li>計費規則速查</li>
<li>容易誤解的地方</li>
<li>第一次檢查：十分鐘盤點清單</li>
<li>結語</li>
<li>補充：Permissions 分頁的 toolset 完整清單</li>
<li>參考資料</li>
</ol></div>

## 先看全貌：扣不扣點，看的是工具類型

![一次 MCP 工具呼叫的三條路徑與對應的 credits。](./image-01.webp)
<em>一次 MCP 工具呼叫的三條路徑與對應的 credits。</em>

連接 MCP server 本身不收費。會不會扣點，取決於 AI 工具每一次呼叫的是哪一類工具，和使用者是誰、用哪一個 AI 工具無關。同一個提問裡，AI 可能同時呼叫免費與計費的工具。

三條路徑的差別：

1. <strong>單一產品的讀取與寫入：不扣點。</strong> 讀取一張 Jira 工單、一個 Confluence 頁面，用 JQL 或 CQL 搜尋，建立或編輯工單與頁面，都屬於這一類。原廠的[用量說明](https://support.atlassian.com/rovo/docs/rovo-usage-limits/)寫明單一產品的查詢與寫入免費。
2. <strong>Teamwork Graph 強化呼叫：多數每次 1 到 10 credits。</strong> 跨產品的統一搜尋、脈絡與協作者查詢、透過 Rovo 連接器取得第三方工具的資料，都會經過 Teamwork Graph。
3. <strong>Confluence 的 AI 生成：一次請求約 15 到 30 credits。</strong> 透過 MCP 產生或編輯 infographic 與 app 屬於這一類，[工具清單](https://developer.atlassian.com/cloud/rovo-mcp/guides/supported-tools/)上有標示。

原廠對計費邏輯的說法是：收費依據的是 Rovo 替客戶完成的工作，而不是觸發它的介面。所以同樣的 Teamwork Graph 脈絡，不論從 Rovo Chat、Teamwork Graph CLI 還是 MCP 取得，都算在同一個額度池。

記憶方式：指名要哪一張工單、哪一個頁面，不扣點；請 AI「幫我找」「幫我彙整」，就可能扣點。

## 給管理員：8 個情境，會不會扣點、扣多少、怎麼管

以下情境取自管理員最常被使用者、主管與財務問到的問題。每個情境列出會不會扣點、設定或查詢的位置，以及容易忽略的地方。MCP server 本身的連線與權限控管，可以搭配[Atlassian MCP server 管理設定：六個控制點與十二個情境](../atlassian-mcp-server-admin-controls/)一起看。

### 情境一：查一張工單、改一個頁面，會不會扣點

![情境一：查單一工單、改單一頁面不扣點。](./image-02.webp)
<em>情境一：查單一工單、改單一頁面不扣點。</em>

不會。這是最常見的用法，也是使用者最不需要擔心的用法。

- 不扣點：讀取單一 Jira 工單或 Confluence 頁面。
- 不扣點：用 JQL 或 CQL 在單一產品內搜尋。
- 不扣點：建立、編輯工單與頁面等一般寫入。
- 不扣點：安裝與連接 MCP server。
- 佐證：一份 2026 年 11 月的[社群實測](https://leanzero.net/tutorials/rovo-mcp-server-pricing-rovo-credits)做了 26 次工具呼叫，其中 11 次 Jira 與 Confluence 的查詢和寫入，包含 JQL 與 CQL 搜尋，都沒有扣點。
- 注意：原廠文件只標示哪些工具會扣點，沒有逐一保證其餘工具永久免費，測試版工具日後可能調整。

### 情境二：請 AI 跨產品找資料，一次扣多少

![情境二：請 AI 跨產品找資料，會用到 Teamwork Graph 的計費工具。](./image-03.webp)
<em>情境二：請 AI 跨產品找資料，會用到 Teamwork Graph 的計費工具。</em>

使用者說「幫我找出跟某客戶有關的所有工單、頁面和討論」，AI 就會改用 Teamwork Graph 的工具。

- 會扣點：search（跨產品統一搜尋），工具說明註明每次最多 10 credits。
- 會扣點：getTeamworkGraphContext 與 getTeamworkGraphObject，原廠說明多數呼叫為 1 到 10 credits。
- 整體估算：原廠表示一次用到 Teamwork Graph 的提問通常需要多次呼叫，合計約 10 到 25 credits。
- 實測參考：同一份社群實測中，跨全部產品的搜尋每次 6 credits，限定單一產品的搜尋每次 1 credit，一次脈絡查詢 5 credits。
- 換算：Jira Standard 每人每月 25 credits。10 人的團隊共 250 credits，約等於全團隊一個月 10 到 25 次這類提問。
- 注意：消耗量取決於取回的資料量與查詢的複雜度，同一個問題每次的點數不一定相同。

### 情境三：用 AI 在 Confluence 產生資訊圖表或 app

![情境三：在 Confluence 產生 infographic 或 app，一次約 15 到 30 credits。](./image-04.webp)
<em>情境三：在 Confluence 產生 infographic 或 app，一次約 15 到 30 credits。</em>

這類工具在權限設定裡歸在寫入類別，容易被當成一般的頁面編輯。

- 會扣點：建立或編輯 Confluence infographic，一次請求約 15 到 30 credits。
- 會扣點：建立或編輯 Confluence app，一次請求約 15 到 30 credits。
- 不扣點：一般的頁面建立與編輯。
- 注意：這是目前 MCP 工具中單次消耗最高的一類。一次生成的點數，就超過 Standard 方案一位使用者整個月的額度。

### 情境四：沒在用 Rovo，為什麼 credits 還在減少

![情境四：沒在用 Rovo，外部 AI 工具的強化呼叫一樣計入 Rovo credits。](./image-05.webp)
<em>情境四：沒在用 Rovo，外部 AI 工具的強化呼叫一樣計入 Rovo credits。</em>

有些組織沒有推廣 Rovo，甚至關閉了 AI 功能，卻發現 Rovo credits 的用量不是零。

- 原因：外部 AI 工具透過 MCP 或 Teamwork Graph CLI 發出的強化呼叫，一樣計入 Rovo credits。
- 依據：原廠的授權說明寫明，強化的 Teamwork Graph 脈絡被送到 CLI、MCP、API 或第三方工具時會計費。
- 補充：社群實測文章引述原廠工具說明，指出強化工具即使在站台關閉 Rovo 或 AI 時仍會消耗 credits。這一點建議在自己的環境確認。
- 做法：到 Usage → Meters → Rovo credits 的 Features 分頁確認來源，做法見情境五。
- 注意：關閉 Rovo 不等於關閉 MCP 的計費工具，兩者要分開處理，做法見情境六。

### 情境五：想知道 MCP 用了多少點、是誰用的

![情境五：到 Usage 的 Rovo credits 報表查看 Teamwork Graph 與使用者用量。](./image-06.webp)
<em>情境五：到 Usage 的 Rovo credits 報表查看 Teamwork Graph 與使用者用量。</em>

報表上沒有一行叫做 MCP，所以很多管理員以為沒有用量。

- 位置：Atlassian Administration → Usage → Meters → Rovo credits。
- 看 Features 分頁：MCP 的消耗會出現在 Teamwork Graph 這一列。
- 看 Users 分頁：消耗會記在發出呼叫的使用者名下，可以找出高用量的帳號。
- 匯出 CSV：Export 可以匯出逐筆事件，範圍最多三個月或一百萬筆，下載連結 24 小時後失效。[社群貼文](https://community.atlassian.com/forums/discussion/3320770/atlassian-mcp-server-and-credit-consumption)的作者指出，匯出檔中 MCP 的計費事件會標示為 TWG MCP。
- 注意：Teamwork Graph 這一列也可能包含 Rovo 自己發出的 Teamwork Graph 呼叫，要區分得靠匯出檔。
- 注意：用量不是即時更新。社群實測中，總量約一分鐘內變動，Features 分頁則是分批更新，有一筆約 13 分鐘後才出現。

### 情境六：不想讓外部 AI 工具消耗任何 credits

![情境六：在 MCP server 的 Permissions 只關掉會扣點的工具。](./image-07.webp)
<em>情境六：在 MCP server 的 Permissions 只關掉會扣點的工具。</em>

可以只關掉會扣點的工具，保留免費的查詢與寫入。

- 位置：Connectors → Atlassian MCP server → Permissions。
- 關閉：Read 類別中的 read_teamwork_graph。
- 關閉：Search 類別中的 search_atlassian，也就是跨產品的統一搜尋，以及新增的 search_code 程式碼搜尋。
- 關閉：Write 類別中 write_confluence 底下的「Allow tools that use Rovo credits」開關，只停用 infographic 與 app 的生成工具，一般頁面編輯不受影響。
- 保持開啟：search_jira 與 search_confluence，使用者仍然可以用 JQL 與 CQL 搜尋，不扣點。
- 代價：AI 工具無法再跨產品找資料，也拿不到第三方連接器的內容，回答的廣度會下降。
- 注意：Permissions 每一類都有新 toolset 自動允許的設定。維持開啟時，原廠日後新增的計費工具會自動放行。

### 情境七：coding agent 整天在呼叫，怎麼控制用量

![情境七：自動化 agent 的用量要靠上限、提示與工具設定一起控制。](./image-08.webp)
<em>情境七：自動化 agent 的用量要靠上限、提示與工具設定一起控制。</em>

人工對話一天問幾次，自動化的 agent 一天可能呼叫上百次。

- 設上限：Rovo credits 可以針對使用者、agent 或 service account 設定用量上限，避免單一來源用掉整個組織的額度。
- 先量再管：匯出一週的 CSV，算出每個帳號每天的實際用量，再決定上限。
- 改提示：在 agent 的指示中要求優先使用工單編號或頁面連結，已知項目的查詢不扣點。
- 改工具：不需要跨產品脈絡的 agent，直接依情境六關閉計費工具。
- 注意：額度是整個 organization 共用的。一個沒有設上限的 agent，會影響所有人能用的 Rovo 功能。

### 情境八：額度用完之後會發生什麼事

![情境八：額度用完後預設不會停，而是開始計費。](./image-09.webp)
<em>情境八：額度用完後預設不會停，而是開始計費。</em>

預設不會停，而是開始計費。

- Pay as you go 預設開啟：超出額度的部分以每 credit 0.01 美元計費，也就是每 1,000 credits 10 美元，自 2026 年 12 月 3 日起生效。
- 可以設花費上限：達到上限後停止計費的互動。
- 關閉 Pay as you go 時：計費的互動會暫停，直到下次重置或加購。免費的單一產品查詢與寫入不在計費範圍內。
- 通知：用量達到額度的 80% 與 100% 時，管理員會收到通知。
- 其他選項：購買預付用量包，或升級方案取得更高的額度。
- 注意：額度每月在帳單日重置，沒用完的不會累積到下個月。

超額收費的生效時間與建議的設定，可以參考我們先前發布的[Atlassian 超額用量收費（UBP）公告](/news/atlassian-usage-based-pricing/)。

## 給主管與預算負責人：一年該編多少預算

![50 人團隊的每月試算：輕度、中度、重度三種情境。](./image-10.webp)
<em>50 人團隊的每月試算：輕度、中度、重度三種情境。</em>

以 50 人、使用 Jira 與 Confluence Standard 的團隊試算，每月的超額費用落在 0 到 369 美元之間。差距來自兩件事：跨產品提問的頻率，以及有沒有自動化的 agent。

- 額度：每人每月 25 credits，2 個產品，50 人，合計每月 2,500 credits，整個 organization 共用。
- 輕度，每人每週 1 次跨產品提問：每月用量 2,000 到 5,000 credits，超額費用 0 到 25 美元。
- 中度，每人每個工作天 1 次：每月用量 10,500 到 26,250 credits，超額費用 80 到 238 美元。
- 重度，中度再加上 5 個 coding agent：每月用量 23,625 到 39,375 credits，超額費用 211 到 369 美元，一年約 2,500 到 4,400 美元。
- 公式：每月超額費用 ＝（當月用量 − 共用額度）× 0.01 美元。把人數與方案換成自己的數字即可重算。
- 假設：一次跨產品提問 10 到 25 credits；每個 coding agent 每個工作天 25 次強化呼叫、每次 5 credits、每月 21 個工作天。這是試算，不是原廠報價。

金額本身不大，真正的風險在三個地方：

1. <strong>預設會持續計費。</strong> Pay as you go 預設開啟，花費上限要管理員自己設定，沒設就沒有上限。
2. <strong>同一個額度池還要支應 Rovo 本身。</strong> Rovo Chat 的快速回答每則 10 credits，Rovo agent 另計。MCP 的用量是疊加在這些之上的。
3. <strong>自動化會放大用量。</strong> 上面的重度情境中，5 個 agent 的用量就超過 50 個人的額度總和。

預算負責人要做的三個決定：

- 要不要設花費上限，以及上限設在哪裡。
- 用量穩定之後，改買預付用量包是否比隨用隨付划算。
- 升級方案是否更合適。Premium 每人每月 70 credits，Teamwork Collection Standard 每人每月 250 credits。

## 給工程師：7 個省點做法

![同一件事，換個做法就少扣點。](./image-11.webp)
<em>同一件事，換個做法就少扣點。</em>

多數扣點不是因為使用者真的需要跨產品的資料，而是因為 AI 自己選了跨產品的工具。下面的做法都不需要管理員權限。

1. <strong>直接給編號或連結。</strong> 在提示中寫出工單編號或貼上頁面連結，AI 會改用單一項目的讀取工具，不扣點。
2. <strong>需要搜尋時先用 JQL 或 CQL。</strong> 單一產品內的搜尋不扣點，能用條件描述的需求都適用。
3. <strong>真的要用統一搜尋時，限定單一產品。</strong> 社群實測中，跨全部產品的搜尋每次 6 credits，限定單一產品每次 1 credit。
4. <strong>在 agent 的指示中寫明工具的優先順序。</strong> 寫進系統提示或專案的指示檔，例子見下方。
5. <strong>把穩定的背景寫進 repo。</strong> 專案背景、命名規則、常用看板這類不常變的資訊寫成文件，agent 就不必每次重新查詢。
6. <strong>在 AI 工具端關掉用不到的計費工具。</strong> 多數 AI 工具可以個別停用連接器裡的工具；不需要跨產品脈絡的工作流程，可以直接停用搜尋與 Teamwork Graph 工具。
7. <strong>自動化流程用專用的 service account。</strong> 用量會記在該帳號名下，方便對帳，也方便管理員設定用量上限。

可以直接放進 agent 指示的寫法：

```text
查 Jira 或 Confluence 時，依下列順序選擇工具，能用前面的就不用後面的：
1. 已知工單編號或頁面連結：直接讀取該項目，不要先搜尋。
2. 需要找一批工單：用 JQL，條件寫清楚專案、狀態、負責人或時間範圍。
3. 需要找頁面：用 CQL，限定 space 或標籤。
4. 只有在問題明確需要跨產品的脈絡時，才使用統一搜尋或 Teamwork Graph 工具。
5. 使用統一搜尋時，限定單一產品，不要搜尋全部產品。
6. 呼叫第 4、5 點的工具前，先告知使用者這一步會消耗 Rovo credits，取得同意後再執行。
7. 同一個對話中已經取得的脈絡直接沿用，不要重複查詢。
8. 不要主動建立或編輯 Confluence infographic 與 app，除非使用者明確要求。
9. 回覆結尾列出這次用了哪些會扣點的工具，以及各用了幾次。
```

- 注意：批次呼叫如何計費，原廠沒有說明。社群實測中，4 個 Teamwork Graph 呼叫合成一批只計 5 credits，但這只是單一環境的一次觀察。
- 注意：少扣點不等於不用。需要跨產品彙整時，Teamwork Graph 的脈絡正是它的價值所在，重點是在有需要的時候才用。

## 計費規則速查

![計費規則速查：會扣點的工具、不扣點的項目、每人額度與超額單價。](./image-12.webp)
<em>計費規則速查：會扣點的工具、不扣點的項目、每人額度與超額單價。</em>

這一節供查閱用，數字取自原廠的工具清單、授權說明與用量說明。

### 會扣點的 MCP 工具

- read_teamwork_graph：getTeamworkGraphContext、getTeamworkGraphObject。多數呼叫為 1 到 10 credits。
- search_atlassian：search（測試版）。每次呼叫最多 10 credits。
- search_code（新增）：searchCode 等程式碼搜尋工具。管理後台標示會使用 Rovo credits，原廠工具清單目前沒有列出點數。
- write_confluence 中的生成工具：建立與編輯 infographic、建立與編輯 app。一次請求約 15 到 30 credits。
- 決定點數的三個因素：取回的脈絡量、查詢的推理深度，以及每次呼叫的用量上限。

### 不扣點的項目

- 安裝與連接 Atlassian MCP server 或 Teamwork Graph CLI。
- 單一產品的查詢與寫入，包含 Jira、Confluence、Bitbucket、Loom、Goals、Projects、Jira Service Management 等各組讀寫工具。
- 透過 Teamwork Graph 連接器儲存索引資料。
- Atlassian 產品內的 Rovo Search、摘要與定義等內建功能。

### 每人每月的額度

- Jira、Confluence、Jira Product Discovery、Loom：Standard 25、Premium 70、Enterprise 150。
- Service Collection 與 Teamwork Collection：Standard 250、Premium 700、Enterprise 1,500。
- 各產品的額度會加總成整個 organization 共用的一個池。例如 100 人同時使用 Jira 與 Confluence Premium，每月共 14,000 credits。
- 依個別使用者分配額度的功能，原廠標示為即將推出。

### 超額與查看位置

- 超額單價：每 credit 0.01 美元，Pay as you go 預設開啟，2026 年 12 月 3 日起計費。
- 查看用量：Atlassian Administration → Usage → Meters → Rovo credits。
- 關閉計費工具：Connectors → Atlassian MCP server → Permissions。

## 容易誤解的地方

![七個容易誤解的地方：誤解與事實對照。](./image-13.webp)
<em>七個容易誤解的地方：誤解與事實對照。</em>

以下是整理過程中最常被搞混，或原廠文件目前沒有講清楚的地方。

- <strong>「用 MCP 就會扣點」是錯的。</strong> 多數呼叫不扣點。[社群貼文](https://community.atlassian.com/forums/discussion/3320770/atlassian-mcp-server-and-credit-consumption)的作者以自己管理的幾個 organization 為例，MCP 的用量很少超過 Rovo 總用量的 5%。這是個人觀察，不是通用的基準。
- <strong>「沒開 Rovo 就不會扣點」也是錯的。</strong> 計費跟著取得的脈絡走，不跟著介面走。
- <strong>「搜尋都要錢」不精確。</strong> JQL 與 CQL 搜尋不扣點，扣點的是跨產品的統一搜尋。
- <strong>報表上找不到 MCP。</strong> 用量歸在 Teamwork Graph 這個功能名稱下，要匯出 CSV 才分得出來源。
- <strong>單次點數不是固定值。</strong> 原廠的用詞是「多數」為 1 到 10 credits，沒有承諾上限；一次外部 agent 的任務合計可能超過 10 credits。
- <strong>免費清單沒有白紙黑字逐項列出。</strong> 原廠只標示會扣點的工具，其餘工具是否長期免費，要持續追蹤工具清單與 changelog。
- <strong>後台的扣點標籤不完整。</strong> 管理後台用「Includes tools that use Rovo credits」標示會扣點的 toolset，但 read_teamwork_graph 沒有這個標籤，原廠工具清單卻寫明它會扣點。只看標籤會漏掉它。

## 第一次檢查：十分鐘盤點清單

![第一次檢查的七個步驟與對應位置。](./image-14.webp)
<em>第一次檢查的七個步驟與對應位置。</em>

從沒看過這些數字的管理員，可以依下列順序走一遍。

1. <strong>看總量。</strong> 到 Usage → Meters → Rovo credits，確認本月額度、已用量與預估用量。
2. <strong>看來源。</strong> 在 Features 分頁找 Teamwork Graph 這一列，確認它佔總用量的比例。
3. <strong>看人。</strong> 在 Users 分頁找出用量最高的帳號，確認是真人、agent 還是 service account。
4. <strong>決定超額策略。</strong> 確認 Pay as you go 是否開啟，需要的話設定花費上限。
5. <strong>決定要不要開放計費工具。</strong> 到 Connectors → Atlassian MCP server → Permissions，逐一確認 Teamwork Graph、跨產品搜尋與 Confluence 生成工具的狀態。
6. <strong>設個別上限。</strong> 對高用量的使用者、agent 或 service account 設定用量上限。
7. <strong>告訴使用者。</strong> 用一則公告說明哪種問法會扣點，比直接封鎖更能維持使用意願。

三種常見的起始組合：

- <strong>開放型</strong>（用量低、額度充裕）：計費工具全開，Pay as you go 開啟並設花費上限，每月看一次 Features 分頁。
- <strong>管控型</strong>（一般企業）：保留 Teamwork Graph 與跨產品搜尋，關閉 Confluence 生成工具，對 agent 與 service account 設用量上限。
- <strong>嚴格型</strong>（預算固定、不接受超額）：關閉所有計費工具，關閉 Pay as you go，新 toolset 不自動允許。

## 結語

外部 AI 工具透過 MCP 連線會不會花錢，取決於它呼叫的工具類型，而不是用了哪一個 AI。弄清楚這件事之後，三種角色各有一件可以馬上做的事：

1. <strong>管理員</strong>：到 Usage 看 Teamwork Graph 這一列，確認用量是誰產生的，再決定哪些計費工具要保留。
2. <strong>主管與預算負責人</strong>：用公式算出自己團隊的區間，設定花費上限，不要讓預設值替你做決定。
3. <strong>工程師</strong>：把工具的優先順序寫進 agent 的指示，能指名的就不要用搜尋。

提醒：

- 超額計費自 2026 年 12 月 3 日起生效，Pay as you go 預設開啟，還沒設花費上限的組織建議盡快確認。
- 本文的點數範圍來自原廠文件，實測數字來自社群成員的單一環境，兩者都可能隨原廠調整而改變。
- AI 工具會自行決定呼叫哪些工具，使用者不一定知道自己觸發了計費的呼叫，用量仍需要管理員定期檢視。

你的組織本月的 Teamwork Graph 用量佔 Rovo credits 的多少？用量最高的是人、agent，還是你沒預期到的 service account？

## 補充：Permissions 分頁的 toolset 完整清單

管理後台的 Permissions 分頁把所有工具分成 Read、Write、Search、Delete、Manage 五類，共 40 個 toolset。名稱下方出現「Includes tools that use Rovo credits」標籤的，就是使用時會消耗 Rovo credits 的 toolset。但這個標籤並不完整：read_teamwork_graph 在後台只標示「Works across organisation」，沒有扣點標籤，原廠工具清單卻寫明它會扣點。只看標籤會漏掉它。以下清單依 2026 年 12 月 14 日的管理後台畫面整理。

### 重點：會用到 Rovo credits 的 4 個 toolset

- <strong>read_teamwork_graph（Read）</strong>：Teamwork Graph 的脈絡與物件查詢。多數呼叫 1 到 10 credits。後台沒有扣點標籤，依據是原廠工具清單。
- <strong>search_atlassian（Search）</strong>：跨 Jira、Confluence 與第三方連接器內容的統一搜尋。每次最多 10 credits。
- <strong>search_code（Search，新增）</strong>：搜尋已連接的原始碼管理工具中的程式碼。後台標示會使用 Rovo credits，原廠工具清單目前沒有列出點數。
- <strong>write_confluence（Write）</strong>：只有 infographic 與 app 這 4 個生成工具會扣點，一次請求約 15 到 30 credits。這個 toolset 底下有獨立的開關「Allow tools that use Rovo credits」，關閉後一般的頁面建立與編輯照常運作。

要完全不消耗 credits，就是處理這 4 個地方：關閉前 3 個 toolset，再關閉 write_confluence 底下的那個開關。

### Read：17 個

- <strong>read_teamwork_graph：會用到 Rovo credits（後台沒有標籤）</strong>
- read_jira、read_confluence、read_trello、read_bitbucket
- read_loom、read_jsm、read_assets、read_goals、read_projects、read_artifacts
- read_teams、read_capacity_planning、read_compass、read_talent、read_focus、read_jira_align

### Write：17 個

- <strong>write_confluence：其中的 infographic 與 app 工具會用到 Rovo credits，可以單獨關閉</strong>
- write_jira、write_trello、write_bitbucket、write_teamwork_graph
- write_loom、write_jsm、write_assets、write_goals、write_projects、write_artifacts
- write_teams、write_capacity_planning、write_compass、write_talent、write_focus、write_jira_align

### Search：4 個

- <strong>search_atlassian：會用到 Rovo credits</strong>
- <strong>search_code：會用到 Rovo credits</strong>
- search_jira：用 JQL 搜尋 Jira，不扣點
- search_confluence：搜尋 Confluence，不扣點

### Delete 與 Manage：各 1 個

- delete_jira：把 Jira space 移到垃圾桶，或永久刪除工單、留言與附件。不扣點，但屬於高風險操作。
- manage_jira：建立與更新 Jira space。不扣點。

閱讀這份清單時要注意：

- write_teamwork_graph 沒有扣點標籤。寫入關聯不扣點，讀取脈絡才扣點。
- 每一類都有「Allow new toolsets」開關。維持開啟時，原廠新增的 toolset 會自動放行，包含會扣點的。search_code 就是新增的例子。
- 清單會持續變動，請以自己後台的畫面為準。

## 參考資料

- [Atlassian MCP Server and Credit Consumption（社群貼文）](https://community.atlassian.com/forums/discussion/3320770/atlassian-mcp-server-and-credit-consumption)
- [Rovo usage limits](https://support.atlassian.com/rovo/docs/rovo-usage-limits/)
- [Rovo plans and licensing](https://www.atlassian.com/licensing/rovo)
- [Atlassian MCP supported tools](https://developer.atlassian.com/cloud/rovo-mcp/guides/supported-tools/)
- [Rovo MCP server pricing: what a tool call costs（社群實測）](https://leanzero.net/tutorials/rovo-mcp-server-pricing-rovo-credits)
