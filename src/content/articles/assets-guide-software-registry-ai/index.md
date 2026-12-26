---
title: "Atlassian Assets 入門與實測：從物件模型到用 Software Registry 提供 AI 開發上下文"
seoTitle: "Atlassian Assets 入門與實測：物件模型、Software Registry 與 AI"
description: "整理 Atlassian 原廠的 Assets 指南與鈦坦科技的實測：Assets 是什麼、五個基本概念、三類應用、物件的日常操作，以及如何用 Software Registry 記錄服務的負責人與相依關係，讓 Rovo 與 MCP 連接的 AI 開發工具查得到。"
category: blog
date: 2026-12-26
cover: ./cover.webp
tags: ["Assets", "Service Collection", "Software Registry", "Rovo", "MCP", "AI 開發"]
author: "Leo Chiang"
---

AI 已經能快速產出程式碼，卻不知道團隊的系統長什麼樣子。

它不清楚這個服務由誰負責、哪些系統依賴它，也不知道改壞了要通知誰。這些資訊通常散落在試算表、過期的 Wiki 頁面，或資深工程師的記憶裡。結果是程式寫得快，確認影響範圍卻還是很慢。

Atlassian Assets 是用來保存這類資訊的產品。這篇文章分成兩部分：前半依原廠的 Assets 指南整理基本觀念，後半是鈦坦科技的一次實際操作，檢視 AI 透過 Atlassian MCP 真正能從 Assets 讀到哪些內容。

先看三個重點：

- <strong>Assets 是什麼</strong>：一個彈性的資料庫，可以記錄筆電、軟體、合約、服務等任何需要追蹤的項目，並把它們連到請求、事件與變更。
- <strong>為什麼和 AI 有關</strong>：AI 只能依據它讀得到的資料回答。服務的負責人與相依關係有登記，AI 才答得出「改這裡會影響誰」。
- <strong>實測結論</strong>：把 AI 接上 Assets 只要幾分鐘，決定成效的是資料有沒有填。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#assets-是什麼">Assets 是什麼</a></li>
<li><a href="#五個基本概念">五個基本概念</a></li>
<li><a href="#三類應用">三類應用</a></li>
<li><a href="#物件的日常操作">物件的日常操作</a></li>
<li><a href="#ai-的回答品質取決於資料">AI 的回答品質取決於資料</a></li>
<li><a href="#assets-在-ai-開發流程裡的角色">Assets 在 AI 開發流程裡的角色</a></li>
<li><a href="#六個開發階段各能怎麼用">六個開發階段，各能怎麼用</a></li>
<li><a href="#實際測試ai-讀到了什麼">實際測試：AI 讀到了什麼</a></li>
<li><a href="#導入步驟從一個-scrum-team-開始">導入步驟：從一個 Scrum Team 開始</a></li>
<li><a href="#讓資料持續正確的六種方式">讓資料持續正確的六種方式</a></li>
<li><a href="#使用前要知道的限制">使用前要知道的限制</a></li>
<li><a href="#常見問題">常見問題</a></li>
</ol></div>

## Assets 是什麼

Assets 是 Atlassian Service Collection 裡負責資產與設定管理的產品。原廠指南對它的描述是一個彈性的資料庫：團隊可以追蹤任何資產或設定項目的生命週期，把它們連到請求、事件與變更，並用圖形檢視彼此的關聯與相依。

這裡的「資產」範圍很廣，常見的有三種：

- <strong>硬體</strong>：筆電、伺服器、手機
- <strong>軟體</strong>：授權、SaaS 訂閱
- <strong>非 IT 資源</strong>：服務、設施、合約

團隊需要的不只是一份設備清單。更常被問到的是這些問題：有哪些東西、誰負責、什麼依賴它、最近改過什麼，以及出事時影響多大。

原廠指南提供了一個簡單的檢查方式。如果團隊無法很快回答下面四個問題，資產與服務設定多半有盲點：

1. 什麼受到影響？
2. 誰負責？
3. 什麼依賴它？
4. 對業務的影響是什麼？

## 五個基本概念

Assets 用一套物件模型來描述資料。結構簡單，可以很快開始，之後再逐步擴充。

![Assets 的五個基本概念：Object schema、Object type、Object、Attributes 與 References](./object-model.webp)

| 概念 | 說明 | 例子 |
| --- | --- | --- |
| Object schema | 最上層的容器，裡面有物件類型與物件 | IT 資產、Software Registry |
| Object type | 把同類物件歸在一起的分類 | 筆電、業務服務、廠商、員工 |
| Object | 一筆資產或設定項目 | 一台筆電、一個應用程式、一份合約 |
| Attributes | 描述物件的欄位 | 負責人、型號、保固到期日、狀態 |
| References | 物件之間的關聯 | 指派給誰、依賴哪個服務、由誰支援 |

原廠說明文件依這五個概念分章，需要操作步驟時可以直接查閱：<a href="https://support.atlassian.com/assets/docs/manage-object-schemas/" target="_blank" rel="noopener">管理 object schema</a>、<a href="https://support.atlassian.com/assets/docs/manage-object-types/" target="_blank" rel="noopener">管理物件類型</a>、<a href="https://support.atlassian.com/assets/docs/manage-objects/" target="_blank" rel="noopener">管理物件</a>、<a href="https://support.atlassian.com/assets/docs/manage-attributes/" target="_blank" rel="noopener">管理屬性</a>與<a href="https://support.atlassian.com/assets/docs/manage-references/" target="_blank" rel="noopener">管理關聯</a>。

以上圖為例，「筆電 A-102」是一個物件，屬於「筆電」這個物件類型。它的「使用者」屬性指向另一個物件「員工 E-031」，這條連結就是關聯。有了關聯，才查得出「這位員工離職時要回收哪些設備」這類跨物件的問題。

## 三類應用

資產管理不限於傳統的 IT 設備盤點。原廠指南把應用分成三類，使用的是同一套物件模型。

![Assets 的三類應用：IT 資產與服務設定管理、應用程式與服務資產管理、企業資產管理](./use-cases.webp)

| 應用 | 管理什麼 | 帶來什麼 |
| --- | --- | --- |
| IT 資產與服務設定管理 | 硬體、軟體、網路設備、雲端資源、生命週期資料 | 處理請求時有服務脈絡，可分析變更影響，並管理生命週期與成本 |
| 應用程式與服務資產管理 | 業務服務、應用程式、環境、API、資料庫、負責人與相依關係 | 評估變更影響、加快事件分流、釐清服務負責人 |
| 企業資產管理 | 設施設備、庫存、合約、廠商、據點、辦公資源 | 提高營運能見度、支援核准與續約、減少人工作業 |

本文後半的實測屬於第二類：把團隊開發與維運的服務登記起來。

## 物件的日常操作

模型建好之後，團隊每天接觸的是物件本身。原廠的「Manage objects in Assets」說明文件把相關操作整理在同一處，下面依使用情境歸納，並附上各篇文件的連結。

### 四種檢視方式

Assets 有四種看資料的方式，依手上的工作選擇：

| 想做的事 | 使用的檢視 |
| --- | --- |
| 仔細檢視單一物件 | Object View |
| 同時比較或處理多個物件 | Table View |
| 沿著關聯查看物件如何相連 | Graph Explorer |
| 不離開手上的工作就看到物件資訊 | Glance Panel |

要追查相依關係時用 Graph Explorer，從一個物件往外展開，比逐筆開啟紀錄快。詳細說明見 <a href="https://support.atlassian.com/assets/docs/view-and-navigate-your-assets-data/" target="_blank" rel="noopener">View and navigate your Assets data</a>。

### 常用操作對照

| 情境 | 做法與注意事項 | 原廠文件 |
| --- | --- | --- |
| 認識物件 | 物件是 schema 裡的一個項目，例如一台筆電、一份合約或一輛車 | <a href="https://support.atlassian.com/assets/docs/what-are-objects/" target="_blank" rel="noopener">What are objects?</a> |
| 新增物件 | 在物件類型下逐筆建立 | <a href="https://support.atlassian.com/assets/docs/create-an-object/" target="_blank" rel="noopener">Create an object</a> |
| 修改單一物件 | 可修改標籤、屬性與關聯 | <a href="https://support.atlassian.com/assets/docs/edit-an-object/" target="_blank" rel="noopener">Edit an object</a> |
| 一次修改多筆 | 在清單檢視使用 Bulk actions，每個屬性可選擇保留、變更、移除，數值屬性還可以在原值上累加。儲存後無法復原 | <a href="https://support.atlassian.com/assets/docs/edit-multiple-objects/" target="_blank" rel="noopener">Edit multiple objects</a> |
| 複製相似的物件 | 用 Clone 建立一份相同的物件，再輸入新名稱 | <a href="https://support.atlassian.com/assets/docs/clone-an-object/" target="_blank" rel="noopener">Clone an object</a> |
| 刪除物件 | 刪除是永久的，無法復原 | <a href="https://support.atlassian.com/assets/docs/delete-an-object/" target="_blank" rel="noopener">Delete an object</a>、<a href="https://support.atlassian.com/assets/docs/delete-multiple-objects/" target="_blank" rel="noopener">Delete multiple objects</a> |
| 搜尋 | 可從 Assets 或其他 Atlassian 產品的搜尋列尋找物件、物件類型與 schema。搜尋採完全比對，不會修正拼字 | <a href="https://support.atlassian.com/assets/docs/search-for-objects-and-object-types/" target="_blank" rel="noopener">Search for objects and object types</a> |
| 匯出與備份 | 匯出成 CSV，可選分隔符號與編碼。之後要再匯回 Assets 時，格式選 Data consistent 才能保留關聯與日期格式 | <a href="https://support.atlassian.com/assets/docs/export-objects/" target="_blank" rel="noopener">Export objects</a> |
| 建立物件時順手新增被參照的物件 | 由 Assets 管理員或 schema 管理者在 schema 設定中開啟 | <a href="https://support.atlassian.com/assets/docs/enable-quick-creation-of-referenced-objects/" target="_blank" rel="noopener">Enable quick creation of referenced objects</a>、<a href="https://support.atlassian.com/assets/docs/validate-object-attributes-in-quick-object-creation/" target="_blank" rel="noopener">Validate object attributes in quick object creation</a> |
| 實體資產貼標 | 產生 QR code 列印後貼在設備上，用 Jira Cloud 行動 App 掃描即可開啟該物件 | <a href="https://support.atlassian.com/assets/docs/print-qr-codes/" target="_blank" rel="noopener">Print QR codes</a> |
| 留下處理紀錄 | 在物件上新增、編輯或刪除留言 | <a href="https://support.atlassian.com/assets/docs/add-edit-or-delete-comments/" target="_blank" rel="noopener">Add, edit, or delete comments in objects</a> |
| 查詢誰改了什麼 | 在物件的 Activity 區塊開啟 History 分頁 | <a href="https://support.atlassian.com/assets/docs/view-changes-made-to-an-object/" target="_blank" rel="noopener">View changes made to an object</a> |

有兩點值得先提醒團隊。第一，大量修改與刪除都無法復原，執行前建議先匯出一份 CSV 作為備份。第二，物件的變更歷史會保留在 History 分頁，稽核或追查資料何時被改動時可以直接查閱。

## AI 的回答品質取決於資料

AI 可以加快分流、摘要事件、建議下一步。但 AI 不會自己產生事實，它依據讀得到的資料推論。資料不完整、過期、重複或彼此沒有連結時，回答就不可靠。

原廠指南舉了幾個例子。服務負責人不明確、相依資料缺漏或資產紀錄過期時，AI 無法可靠地回答：

- 這次中斷影響哪些服務
- 這項變更應該由誰核准
- 哪些系統支撐某一項業務
- 哪一台設備指派給哪位員工

Assets 不是一個孤立的資產資料庫。Teamwork Graph 是 Atlassian 平台的資料連結層，把團隊、工作項目、知識、服務與資產連在一起。資產資料進入這個模型後，會帶來幾項好處：

- <strong>共用脈絡</strong>：Jira Service Management、Jira 與 Confluence 看到的是同一份資料
- <strong>AI 有依據</strong>：AI 可以沿著人、服務、工作與資產之間的關聯推論
- <strong>減少切換</strong>：資產資訊直接出現在工單、事件、變更流程與文件裡
- <strong>自動化更有用</strong>：流程可以依資產狀態、負責人與相依關係做出反應

## Assets 在 AI 開發流程裡的角色

Assets 不會寫程式，也不取代程式碼庫。它負責保存「系統的事實」：有哪些服務、由誰負責、彼此如何相依。

可以把開發所需的上下文分成三層：

- <strong>Jira</strong>：現在要做什麼、為什麼做
- <strong>Confluence</strong>：設計決策與規格
- <strong>Assets</strong>：系統現況、負責人與相依關係

![開發需要的三層上下文：Jira、Confluence 與 Assets](./context-layers.webp)

AI 開發工具常拿得到前兩層與程式碼，卻缺少第三層。

### 為什麼現在值得注意

2026 年下半年有三項更新，讓 Assets 更適合開發團隊：

1. <strong>不再只屬於 IT 團隊</strong>：<a href="https://www.atlassian.com/blog/company-news/assets-jira-teamwork-collection" target="_blank" rel="noopener">Assets 已開放給 Jira 與 Teamwork Collection</a>，不一定要使用 Jira Service Management。
2. <strong>內建 Software Registry</strong>：<a href="https://community.atlassian.com/forums/Jira-Service-Management-articles/Services-Assets-One-source-of-truth-with-two-new-purpose-built/ba-p/3255620" target="_blank" rel="noopener">新的服務資料結構</a>可記錄負責團隊、值班、程式碼庫與變更核准者。程式碼庫欄位可同時填入顯示名稱與網址，支援 GitHub、GitLab 與 Azure DevOps。
3. <strong>AI 可以直接查詢</strong>：<a href="https://community.atlassian.com/forums/Atlassian-AI-Rovo-articles/Your-Assets-data-at-your-fingertips-with-Rovo/ba-p/3241671" target="_blank" rel="noopener">Rovo 能搜尋 Assets 資料</a>，<a href="https://support.atlassian.com/atlassian-rovo-mcp-server/docs/supported-tools/" target="_blank" rel="noopener">Atlassian MCP</a> 也提供 Assets 查詢工具，外部的 AI 開發工具同樣能使用。

有三件事要先知道：

- <strong>開放範圍</strong>：Jira 與 Teamwork Collection 的 Assets 從 2026 年 9 月起，先開放給 Standard 與 Premium 的單一站台客戶，Enterprise 與多站台將陸續支援。
- <strong>舊的 Services schema 要搬移</strong>：原本的 Services schema 已拆成 Software Registry 與 Business Portfolio 兩個 schema。原廠會自動搬移資料，但自訂欄位、儀表板、自動化與外部腳本裡的參照，需要在 2027 年 1 月 31 日前依產品內的「Complete your move」引導完成調整。
- <strong>已使用 Compass 的團隊不必重複建檔</strong>：兩個產品連線後，<a href="https://support.atlassian.com/jira-service-management-cloud/docs/how-services-work-across-jira-service-management-and-compass/" target="_blank" rel="noopener">Software Registry 的服務會同步為 Compass 元件</a>，但僅適用於 2024 年 1 月後才同時取得兩個產品的客戶。

## 六個開發階段，各能怎麼用

以下以 Scrum Team 的日常流程為例。這些是依現有功能設計的應用方式，團隊可挑選最痛的一段先做。

![六個開發階段可以問 AI 的問題，以及 Assets 提供的資料](./sdlc-stages.webp)

| 階段 | 可以問 AI | Assets 提供 | 效果 |
| --- | --- | --- | --- |
| 1. 需求與 Refinement | 這張 Story 會動到哪些服務？ | 服務清單、負責團隊、重要等級 | 在 Refinement 就發現跨團隊相依，不必等到 Sprint 中途才卡住 |
| 2. 系統設計 | 付款服務有哪些下游？是否已有類似功能？ | 相依關係與既有功能 | 設計方案能考慮現況，減少重複開發 |
| 3. AI 輔助開發 | 這個服務的程式碼庫在哪裡？修改前有什麼限制？ | 程式碼庫位置、服務等級、負責團隊 | 動手前先知道這是核心系統還是內部小工具 |
| 4. 審查與測試 | 這次修改要請誰審查？要回歸測試哪些服務？ | 負責團隊與下游服務 | 審查者與測試範圍有依據，不靠印象指定 |
| 5. 部署與變更 | 這次上線的風險在哪裡？由誰核准？ | 變更核准者、部署環境、受影響的服務 | 可搭配 Jira 自動化帶入核准者，並在變更單列出受影響項目 |
| 6. 維運與改善 | 這個服務出事了，誰在值班？最近改過什麼？ | 值班團隊、聊天頻道、關聯工作項目 | 縮短找人的時間，並把事件經驗帶回下一次規劃 |

### 延伸應用：把 AI 本身也登記進來

團隊使用的 AI agent、MCP server、共用 prompt 與 skill 會越來越多，也需要有人管理。Assets 支援自訂物件類型，可以記錄：

- 負責人與用途
- 可存取的系統與資料
- 權限範圍：唯讀或可寫入
- 下次檢視日期

稽核或人員異動時，團隊就能快速回答「公司有哪些 AI 正在存取什麼」。

## 實際測試：AI 讀到了什麼

測試方式是讓 AI 助理透過 Atlassian MCP，以唯讀方式查詢一個測試站台的 Software Registry。

### 讀得到的部分

- <strong>資料結構</strong>：Technical Services 之下，有 Software Services、Applications、Capabilities 與 Deployed Services 四種類型
- <strong>欄位定義</strong>：等級、狀態、負責團隊、應變人員、變更核准者、相依關係、程式碼庫與聊天頻道等
- <strong>物件內容</strong>：站台上唯一一筆服務，名稱與等級（Tier 4）都正確取得

### 答不出來的部分

同一筆服務的負責團隊、描述、狀態與相依關係都是空白。這時詢問「誰負責這個服務」，AI 沒有任何依據可以回答。

![Software Registry 的服務物件，負責團隊與描述都是空白](./service-object.webp)

畫面取自鈦坦科技的測試站台。

這是整次測試最重要的發現：<strong>接上 AI 只要幾分鐘，決定成效的是資料有沒有填。</strong>

### 三個實測細節

1. <strong>欄位有兩個名稱</strong>：畫面顯示 Owner Team，內部名稱是 `a_owner_team`。透過 MCP 查詢時，使用顯示名稱會出現錯誤。
2. <strong>Schema 名稱也不同</strong>：畫面顯示 Software Registry，MCP 看到的是 `a_software_registry`。建議先列出清單，再用 ID 查詢。
3. <strong>程式碼庫不能當篩選條件</strong>：這類外部連結欄位不支援 AQL，無法直接查出「哪些服務沒有填程式碼庫」。

![Attributes 頁面可對照顯示名稱與內部名稱](./attributes.webp)

畫面取自鈦坦科技的測試站台。Attributes 頁面的 Display name 與 Name 兩欄，可以對照顯示名稱與內部名稱。

以下兩段 AQL 已實際執行成功。

找出還沒有負責團隊的服務：

```
objectSchemaId = 72 AND "a_owner_team" IS EMPTY
```

找出依賴某個服務的其他服務：

```
objectSchemaId = 72 AND object HAVING outboundReferences(Name = "服務名稱")
```

其中 72 是測試站台的 Schema ID，請換成自己站台的編號。AQL 也可以和 JQL 搭配使用，語法說明見 <a href="https://support.atlassian.com/assets/docs/use-jira-and-assets-query-languages-with-assets/" target="_blank" rel="noopener">Use Jira Query Language (JQL) with Assets' AQL</a>。

## 導入步驟：從一個 Scrum Team 開始

原廠指南建議從一個具體問題開始，建立小而聚焦的模型，再逐步擴大。常見的起點有事件分流太慢、負責人不清楚、服務相依看不見、重複採購，或合約追蹤不易。下面六個步驟是把這個原則套用在開發團隊上。

### 步驟 1：只登記 5 到 10 個服務

先選團隊最常修改，或最常出事的服務。不要一開始就盤點全公司。原廠指南也提醒，一個精簡、以服務為中心的模型，通常比一份沒有人信任的龐大清單更有用，也更容易維護。

### 步驟 2：先填五個欄位

- <strong>描述</strong>：一到兩句話說明用途
- <strong>等級</strong>：影響客戶的程度
- <strong>負責團隊</strong>：選擇 Atlassian Team
- <strong>相依關係</strong>：依賴哪些服務
- <strong>程式碼庫</strong>：連結到對應位置

### 步驟 3：連到日常工作

在 Jira 新增 Assets 物件欄位，讓 Story、Bug 與變更單都能指向受影響的服務。設定方式見原廠的 <a href="https://support.atlassian.com/assets/docs/assets-object-fields/" target="_blank" rel="noopener">View Assets objects directly on work items and in Confluence</a>。這一步會讓資料持續被使用，也更容易發現錯誤。

### 步驟 4：讓 AI 能查詢

依團隊習慣選擇一種：

- <strong>在 Atlassian 裡使用</strong>：於 Rovo Chat 輸入 `/search-assets`，或在 Rovo Studio 建立 agent，限定只查 Software Registry
- <strong>在開發工具裡使用</strong>：透過 Atlassian MCP 連線，並由管理員開放 `read_assets` 權限群組

### 步驟 5：訂出 AI 的工作規則

把規則寫進開發工具的專案說明檔，例如 AGENTS.md 或 CLAUDE.md：

```
修改任何服務之前：
1. 先用 Atlassian MCP 查詢 Assets 的 Software Registry，找到對應服務
2. 列出負責團隊、等級，以及依賴此服務的其他服務
3. 若等級為 Tier 1，或影響其他團隊，先提出影響範圍，等待確認後再修改
4. 若查無資料或欄位空白，回報「資料不足」，不要自行推測
```

第 4 條特別重要。Rovo 功能公告的留言中，也有使用者回報 AI 給出不存在的資料。原廠在同一篇公告的問答裡建議，提問時寫出 schema 名稱可以減少這種情況，並在採取行動前先核對結果。

### 步驟 6：把更新放進 Definition of Done

新增服務、改變相依關係或更換負責團隊時，更新 Assets 就是完成條件之一。Sprint Review 前可用上述 AQL，檢查是否有服務缺少負責團隊。

## 讓資料持續正確的六種方式

服務數量變多之後，靠人工逐筆維護會跟不上。原廠指南列出六種把資料放進 Assets 並保持更新的方式。

![六種把資料放進 Assets 的方式](./data-sources.webp)

- <strong>範本</strong>：從 IT 資產管理、人員、設施等現成的 schema 結構開始
- <strong>CSV 與 JSON 匯入</strong>：把試算表與其他系統的資料帶進來（<a href="https://support.atlassian.com/assets/docs/import-objects-into-asset-in-jira-service-management/" target="_blank" rel="noopener">Import objects into Assets</a>）
- <strong>Assets Discovery</strong>：找出網路上的資產，並依排程更新紀錄（<a href="https://support.atlassian.com/assets/docs/discover-objects-in-your-environment-with-asset-discovery/" target="_blank" rel="noopener">Assets Discovery 說明</a>）
- <strong>Assets Data Manager</strong>：彙整多個來源的資料，清理後再使用
- <strong>自動化</strong>：依流程活動更新負責人、狀態、續約與生命週期事件（<a href="https://support.atlassian.com/assets/docs/automate-your-objects-in-assets/" target="_blank" rel="noopener">Automate your objects in Assets</a>）
- <strong>服務整合</strong>：把服務紀錄與支撐它的資產連成以服務為中心的模型

### Assets Data Manager

資料來自採購系統、試算表、端點管理工具、雲端平台或廠商檔案時，各來源的內容常常對不起來。Assets Data Manager 的工作是把這些紀錄彙整、清理、正規化並比對，包含：

- 整合不同系統的紀錄
- 找出重複、缺漏與不一致
- 在影響下游流程之前先完成比對
- 提高報表、服務對應與營運決策的可信度

設定與名詞說明見 <a href="https://support.atlassian.com/assets/docs/learn-about-assets-data-manager/" target="_blank" rel="noopener">Learn about Assets Data Manager</a>。

### Common Data Model

Common Data Model 是原廠提供的資料結構起點，預先定義了物件類型、屬性與關聯。團隊不必從空白頁開始，可以先採用這套結構，再依自己的環境調整（<a href="https://support.atlassian.com/assets/docs/understand-the-assets-common-data-model/" target="_blank" rel="noopener">Understand the Assets common data model</a>）。Software Registry 與 Business Portfolio 兩個 schema 就是以它為基礎。

### 五個維護原則

1. <strong>從現況開始</strong>：先處理一兩個高價值的服務或流程，證明有用再擴大
2. <strong>跨團隊連結</strong>：資料在 IT 維運、開發、資安與業務單位之間流通時，價值最大
3. <strong>重視資料品質</strong>：投入自動化、治理與定期檢查
4. <strong>結構與彈性並重</strong>：結構要足以維持一致，也要能隨業務調整
5. <strong>衡量成果</strong>：把指標連到業務結果，例如事件解決時間、合規分數或資源使用率

## 使用前要知道的限制

- <strong>目前以查詢為主</strong>：Rovo 的 Assets 技能與 MCP 工具只能讀取，新增與修改仍需在畫面、匯入或自動化中完成。原廠已預告由 Rovo 建立與更新資料的技能，目前開放報名搶先體驗
- <strong>不會自動理解架構</strong>：相依關係需要團隊維護，或從其他工具匯入
- <strong>不取代程式碼層級的文件</strong>：函式、API 細節與編碼慣例仍應放在程式碼庫
- <strong>依權限顯示</strong>：AI 只看得到使用者本人有權限查看的物件
- <strong>物件數量有額度</strong>：符合資格的付費方案包含一定數量的物件，額度由整個組織共用，可在 Atlassian Administration 查看用量（<a href="https://support.atlassian.com/assets/docs/track-your-assets-feature-usage/" target="_blank" rel="noopener">Track your Assets usage</a>）
- <strong>MCP 部分工具會消耗 Rovo credits</strong>：官方清單中標示 Enriched 的工具才會消耗，使用前請先確認

AI 整理的影響範圍仍需人工審核，核心系統尤其如此。

## 常見問題

### Assets 可以管理哪些東西？

硬體、軟體、授權、雲端資源、應用程式、業務服務、廠商、合約、庫存、設施設備、據點與人員都可以，也能自訂物件類型。

### 應該先做 IT 資產管理，還是服務設定管理？

從要解決的問題決定。問題是盤點、生命週期或設備指派，先做 IT 資產管理。問題是事件影響範圍、服務相依或變更風險，先做服務設定管理。實務上兩者一起使用時價值更高。

### 什麼是 CMDB？

CMDB 是設定管理資料庫，儲存組織 IT 環境的資訊，以及各設定項目之間的關係。

### 多久可以看到成效？

原廠指南的說法是，使用 Common Data Model 範本並把資料連到實際流程的團隊，通常幾天到幾週內就能看到成效。

## 結語

AI 讓寫程式變快之後，瓶頸移到了理解系統。Assets 的價值，是把這份理解變成團隊與 AI 都能查詢的資料。

不需要等到盤點完整才開始。先把五個服務的負責團隊與相依關係填好，再觀察下一個 Sprint 的 Refinement 有沒有不同。

如果正在評估 Assets 的導入方式或授權範圍，可以<a href="../../contact/" data-track="Assets 入門文：聯絡鈦坦">與鈦坦科技聯絡</a>，我們會依團隊現況協助規劃。

延伸閱讀：

- <a href="../../collections/service/" data-track="Assets 入門文：Service Collection 介紹頁">Service Collection 包含哪些產品</a>
- <a href="../jsm-to-service-collection/" data-track="Assets 入門文：JSM 進化為 Service Collection">從 JSM 進化成 Service Collection：既有用戶的轉換說明</a>
- <a href="../rovo-credits-mcp-billing/" data-track="Assets 入門文：Rovo credits 與 MCP 計費">用 AI 工具連 Jira 的 Rovo credits 計費規則</a>
- <a href="../atlassian-mcp-claude-jira-confluence/" data-track="Assets 入門文：MCP 實測">實測從 Claude 透過 Atlassian MCP 呼叫 Jira 和 Confluence</a>

## 參考資料

- <a href="https://www.atlassian.com/collections/service/guides/introduction-assets" target="_blank" rel="noopener">A guide to Service Collection Assets</a>（Atlassian）
- <a href="https://support.atlassian.com/assets/docs/manage-objects/" target="_blank" rel="noopener">Manage objects in Assets</a>（Atlassian Support）
- <a href="https://support.atlassian.com/assets/resources/" target="_blank" rel="noopener">Assets 說明文件總覽</a>（Atlassian Support）
- <a href="https://www.atlassian.com/blog/company-news/assets-jira-teamwork-collection" target="_blank" rel="noopener">Assets is now available for Jira and the Teamwork Collection</a>（Atlassian，2026 年 11 月 23 日）
- <a href="https://community.atlassian.com/forums/Jira-Service-Management-articles/Services-Assets-One-source-of-truth-with-two-new-purpose-built/ba-p/3255620" target="_blank" rel="noopener">Services + Assets：兩個新的資料結構</a>（Atlassian Community）
- <a href="https://community.atlassian.com/forums/Atlassian-AI-Rovo-articles/Your-Assets-data-at-your-fingertips-with-Rovo/ba-p/3241671" target="_blank" rel="noopener">Your Assets data at your fingertips with Rovo</a>（Atlassian Community）
- <a href="https://support.atlassian.com/jira-service-management-cloud/docs/how-services-work-across-jira-service-management-and-compass/" target="_blank" rel="noopener">How services work across Jira Service Management and Compass</a>（Atlassian Support）
- <a href="https://support.atlassian.com/atlassian-rovo-mcp-server/docs/supported-tools/" target="_blank" rel="noopener">Atlassian MCP 支援的工具</a>（Atlassian Support）
- <a href="https://www.atlassian.com/platform/platform-apps/assets" target="_blank" rel="noopener">Assets 產品頁</a>（Atlassian）
