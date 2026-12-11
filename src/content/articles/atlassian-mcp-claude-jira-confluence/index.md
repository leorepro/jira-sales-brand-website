---
title: "[技術傳教士]-Atlassian 推出 MCP，鈦坦科技實測從 Claude 呼叫 Jira 和 Confluence工作"
seoTitle: "Atlassian MCP 實測：用 Claude 操作 Jira 與 Confluence"
description: "Atlassian 推出 Remote Model Context Protocol (MCP) Server，新加坡商鈦坦科技搶先實測，並受邀於 2025 年 6 月 7 日【實體活動 】 Atlassian TEAM’25 台灣社…"
category: blog
date: 2025-06-11
cover: ./image-01.webp
tags: ["Claude", "MCP", "技術傳教士", "Jira"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E6%8A%80%E8%A1%93%E5%82%B3%E6%95%99%E5%A3%AB-atlassian-%E6%8E%A8%E5%87%BA-mcp-%E9%88%A6%E5%9D%A6%E7%A7%91%E6%8A%80%E5%AF%A6%E6%B8%AC%E5%BE%9E-claude-%E5%91%BC%E5%8F%AB-jira-%E5%92%8C-confluence%E5%B7%A5%E4%BD%9C-34e6c211d53d"
---

#### Atlassian 推出 Remote Model Context Protocol (MCP) Server，[新加坡商鈦坦科技](https://titansoft.com/tw/go_jira)搶先實測，並受邀於 2025 年 6 月 7 日【實體活動 】 Atlassian TEAM’25 台灣社群大會中分享並現場進行 Live Demo，以一日 PM 使用 Claude， 使用自然語言產生 MCP 功能介紹，呼叫 Jira 、Confluence，產生工作報告，並在 IM 工具（如 Slack、Teams 等）進行回報，非常流暢，期待 Atlassian 未來還會有更多的整合。

![Atlassian 推出 MCP，鈦坦科技實測從 Claude 呼叫 Jira 和 Confluence工作](./image-01.webp)

因應 AI 工具的普及，在過去的一年裡，Atlassian 投入了大量資金來支援 AI 驅動的 Rovo Search、Chat 和 Agents，現在也推出 Atlassian’s Remote Model Context Protocol (MCP) Server （新的遠端 MCP 伺服器測試版），並跟 Anthropic 合作，客戶現在可以直接從 Anthropic 的 Claude 界面，直接呼叫 Jira 、Confluence 進行內容搜尋、內容摘要、內容討論、批次創建 Issue 和 Page 等。

想了解 Atlassian MCP 可延伸閱讀：[Company News 公司新聞 Introducing Atlassian’s Remote Model Context Protocol (MCP) Server](https://www.atlassian.com/blog/announcements/remote-mcp-server)

#### 什麼是 MCP？

> <em>引用自數位時代</em> [白話科技｜Google推A2A，大戰MCP！MCP是什麼？定義、實例一次看懂](https://www.bnext.com.tw/article/82706/what-is-mcp)<em>：</em>

> <em>MCP 全名為 Model Context Protocol，中文為「模型上下文協定」，是一種開放協定，2024年11月由開發模型Claude的美國新創公司Anthropic推出，提供了一種標準化的方式，讓AI向外部工具請求使用服務和數據。並且透過提供AI上下文指示，讓AI決定使用哪些工具、按什麼順序以及如何將工作流程連結在一起以完成任務。</em>

> <em>換句話說，MCP不只能當作轉接頭，也像是提供AI一本使用說明書，幫助AI理解企業數據和應用情境，例如內部數據的結構與存取方式、重要的業務邏輯與規則，以及專業術語等。</em>

身為 Atlassian Cloud 重度使用者及黃金級代理夥伴的[新加坡商鈦坦科技](https://titansoft.com/tw/go_jira)（以下簡稱鈦坦科技），受邀於 2025 年 6 月 7 日【實體活動 】 Atlassian TEAM’25 台灣社群大會中分享，本公司的策略經理 Leo 以一日 PM 的工作方式現場進行 Live Demo ，了解 MCP 功能，並用自然語言呼叫 Jira 、Confluence，產生工作摘要，並在 IM 工具（如 Slack、Teams 等）進行回報，未來還會有更多的整合，敬請期待。

以下是當天分享的精彩內容～

<div class="toc"><p class="toc__title">目錄</p><ol><li>Atlassian TEAM'25 台灣社群大會介紹</li><li>鈦坦科技分享 Atlassian MCP 實測經驗<ul><li>講者簡介</li><li>AI 賦能的協作流程</li><li>信任連結，守住關鍵資料資產</li><li>Live Demo：一日PM 使用 Claude 完成工作</li><li>AI 未來工作趨勢之一 Your Data comes to you</li></ul></li><li>同場加映：如何在 Claude 安裝 Atlassian MCP</li></ol></div>

#### Atlassian TEAM’25 台灣社群大會介紹

![圖片來源： Go! Jira：讓Jira做你的職涯神助攻 Atlassian TEAM’25 台灣社群大會現場剪影](./image-02.webp)
<em>圖片來源： [<strong>Go! Jira：讓Jira做你的職涯神助攻</strong>](https://www.facebook.com/groups/1280240978841951/) Atlassian TEAM’25 台灣社群大會現場剪影</em>

時間｜2025/6/7（六）13:30–16:30

地點｜三創生活園區 11F Unispace（台北市市民大道三段2號）

當天除了 Patrick Chen 、Carrel Su 和 Erwin Fei 三位主講人所分享【TEAM’25大會亮點回顧】、【打造你的AI戰隊，AI Agent 改變團隊協作】和【從目標到成果-運用 Atlassian System of Work 打造高效能團隊】，現場包括[鈦坦科技](https://titansoft.com/tw/go_jira)等共三家代理夥伴進行技術諮詢、 Lightning Show，在此整理[鈦坦科技](https://titansoft.com/tw/go_jira)分享的 【<strong>Connect AI to your enterprise knowledge with Atlassian’s MCP server】，透過文字說明和圖示，讓大家更清楚喔。</strong>

![鈦坦科技策略經理 Leo 以一日 PM 的工作方式現場進行 Live Demo ，了解 MCP 功能，並用自然語言呼叫 Jira 、Confluence，產生工作摘要，並在 IM 工具（如 Slack、Teams 等）進](./image-03.webp)
<em>鈦坦科技策略經理 Leo 以一日 PM 的工作方式現場進行 Live Demo ，了解 MCP 功能，並用自然語言呼叫 Jira 、Confluence，產生工作摘要，並在 IM 工具（如 Slack、Teams 等）進行回報。（圖／新加坡商鈦坦科技提供）</em>

![鈦坦科技 Jira 顧問團隊在社群活動中現場操作並熱切的回覆參加者提問。（圖／新加坡商鈦坦科技提供）](./image-04.webp)
<em>鈦坦科技 Jira 顧問團隊在社群活動中現場操作並熱切的回覆參加者提問。（圖／新加坡商鈦坦科技提供）</em>

### 鈦坦科技分享 Atlassian MCP 實測經驗

#### 講者簡介

新加坡商鈦坦科技 策略經理 江致平 Leo Chiang

- 台灣敏捷協會理監事、Department Manager、Product Owner、Product Developer
- CSPO | CSM

![（圖／新加坡商鈦坦科技提供）](./image-05.webp)
<em>（圖／新加坡商鈦坦科技提供）</em>

#### AI 賦能的協作流程

1. <strong>為 AI 注入 Atlassian 上下文：將 Atlassian 平台整合至你信任的 AI 工具中，讓你能在大型語言模型（LLMs）中存取涵蓋人員、服務、知識與工作內容的資訊</strong>。
1. <strong>保持專注：無論你是在 Claude 中需要 Atlassian 的上下文，還是在 IDE 中尋求解決問題的指引，AI 都能為你處理背景切換，讓你專注於手上的任務。</strong>
1. <strong>擴展你的工作：不僅能跨 Atlassian 平台彙總工作內容，還可以同時與跨 Atlassian 平台外的服務協作</strong>

![（圖／新加坡商鈦坦科技提供）](./image-06.webp)
<em>（圖／新加坡商鈦坦科技提供）</em>

#### 信任連結，守住關鍵資料資產

<strong>此 AI 工具透過 OAuth 驗證連結 Atlassian 官方的雲端 MCP 伺服器，細緻的權限控管機制，確保資料安全性。同時，Atlassian 維護一份可信 AI 合作夥伴清單，確保企業資料在啟用強大整合功能的同時，依然維持高度安全。</strong>

![（圖／新加坡商鈦坦科技提供）](./image-07.webp)
<em>（圖／新加坡商鈦坦科技提供）</em>

延伸閱讀：[使用 Atlassian Remote MCP Server 測試版](https://community.atlassian.com/forums/Atlassian-Platform-articles/Using-the-Atlassian-Remote-MCP-Server-beta/ba-p/3005104) 和 [Connect AI to your enterprise knowledge with Atlassian’s MCP server](https://www.atlassian.com/platform/remote-mcp-server)

#### Live Demo：一日PM 使用 Claude 完成工作

<strong>與你常用的 AI 工具無縫連接</strong>

<strong>Atlassian 正與業界領導者合作，打造雲端 MCP 伺服器，共同致力於安全性與創新，目前先推出</strong> Anthropic 的 Claude Beta 版，官方的消息畫面展示兩個 Coming soon，Leo 預期（非官方消息）未來可能推出 Open AI 及 Cursor。

![講者預期（非官方消息）Atlassian 未來可能推出 Open AI 及 Cursor。（圖／新加坡商鈦坦科技提供）](./image-08.webp)
<em>講者預期（非官方消息）Atlassian 未來可能推出 Open AI 及 Cursor。（圖／新加坡商鈦坦科技提供）</em>

本次的 Live Demo 時，講者 Leo 模擬一日 PM 使用 <strong>Claude</strong>， 使用自然語言產生 MCP 功能介紹，呼叫 <strong>Jira 、Confluence</strong>，產生工作報告，並在 <strong>IM 工具</strong>（本次示範 Slack，亦可適用於 Teams 等）進行回報。

因為時間限制的關係，沒有介紹安裝流程，有意了解如何安裝 Atlassian MCP 於 <strong>Claude</strong> 可詳下方同場加映如何在 <strong>Claude 安裝</strong> Atlassian MCP。

![Live Demo Claude 呼叫 Jira 、Confluence 和 Slack。（圖／新加坡商鈦坦科技提供）](./image-09.webp)
<em>Live Demo Claude 呼叫 Jira 、Confluence 和 Slack。（圖／新加坡商鈦坦科技提供）</em>

原本只有本機端的 <strong>Claude 可安裝</strong> Atlassian MCP，但在 2025 年 6月初實測時發現 <strong>Claude 雲端版本已經可以安裝，只是需要付費版本。</strong>

<strong>本次 Demo 先以本機端的示範為主。</strong>

#### 情境一：工具功能了解

一位鈦坦科技的 PM，剛整合好 <strong>Claude 和</strong> Atlassian MCP 環境，在 <strong>Claude 的界面提問。</strong>

> <strong>Prompt 1 ：Atlaisaaian MCP有什麼樣的功能，幫我用表格方式呈現。</strong>

> <strong>（該 PM 還特地打錯字母，看看 Claude 是否認得）</strong>

Claude 會把整理流程詳列出來，所以除了在右邊的結果欄修正錯字並把產出用表格呈現 Atlassian MCP 功能總覽外，也在左邊的對話欄做摘要。

![Claude 會把整理流程詳列出來，所以除了在右邊的結果欄修正錯字並把產出用表格呈現 Atlassian MCP 功能總覽外，也在左邊的對話欄做摘要。（圖／新加坡商鈦坦科技提供）](./image-10.webp)
<em>Claude 會把整理流程詳列出來，所以除了在右邊的結果欄修正錯字並把產出用表格呈現 Atlassian MCP 功能總覽外，也在左邊的對話欄做摘要。（圖／新加坡商鈦坦科技提供）</em>

![Claude 會把整理流程詳列出來，所以除了在右邊的結果欄修正錯字並把產出用表格呈現 Atlassian MCP 功能總覽外，也在左邊的對話欄做摘要。（圖／新加坡商鈦坦科技提供）](./image-11.webp)
<em>Claude 會把整理流程詳列出來，所以除了在右邊的結果欄修正錯字並把產出用表格呈現 Atlassian MCP 功能總覽外，也在左邊的對話欄做摘要。（圖／新加坡商鈦坦科技提供）</em>

> <strong><em>Claude：</em></strong>

> <strong><em>我來幫您整理 Atlassian MCP 的功能，以表格方式呈現：</em></strong>

> 以上是 Atlassian MCP （Model Context Protocol） 的完整功能總覽。這些功能讓您可以透過 Claude 直接與 Atlassian 的各項產品進行互動，包括：

> 主要產品整合：

> Confluence：內容協作平台，可管理文件、頁面和知識庫

> Jira：專案管理和問題追蹤系統

> Compass：開發者工具，用於管理微服務和系統架構

> 這些功能讓您能夠在不離開對話的情況下，直接創建、編輯、搜尋和管理您的 Atlassian 工作空間內容。

> 您可以使用自然語言指令來執行這些操作，例如創建新的Jira 任務、更新 Confluence 頁面或搜尋特定文件。

#### 情境二：快速產生週會內容

因為每週一都要開週會，每週開會前一天都要整理半天的工作進度、注意事項，這次試用在開會前透過 AI 產出，不用半小時就完成。

> Prompt 2：請你幫我整理一下，我這一週再 conflunene 的工作內容

> （這位 PM 又打錯字 Confluence 和 再 ，我們來看看 AI 會不會受影響？）

<strong>這次的內容需要 Claude 透過 MCP 進到 Confluence 找資料並整理成重點摘要，因此它</strong>一層一層透過 MCP 的各項授權功能<strong>，並透過</strong> CQL <strong>完成篩選相關文件，也定義適合的文件範圍，如</strong> 最近修改的重要頁面、團隊 Space 和個人Space <strong>。</strong>

![Claude 透過 MCP 進到 Confluence 找資料並整理成重點摘要，因此它一層一層透過 MCP 的各項授權功能，並透過 CQL 完成篩選相關文件，也定義適合的文件範圍。（圖／新加坡商鈦坦科技提供）](./image-12.webp)
<em>Claude 透過 MCP 進到 Confluence 找資料並整理成重點摘要，因此它一層一層透過 MCP 的各項授權功能，並透過 CQL 完成篩選相關文件，也定義適合的文件範圍。（圖／新加坡商鈦坦科技提供）</em>

<strong>Claude：</strong>

> 我來幫您整理這一週在 Confluence 的工作內容。首先，我需要獲取您的 Atlassian 資源並搜尋相關內容。

> G getAccessibleAtlassianResources

> 現在我來搜尋您這一週在Confluence 的活動記錄。我將搜尋您最近修改或創建的頁面。

> S searchConfluenceUsingCql

> 讓我使用正確的 CQL 語法來搜尋。在 Confluence 中，我需要使用正確的日期欄位名稱。

> S searchConfluenceUsingCql

> 讓我獲取更詳細的內容，特別是您最近修改的重要頁面。

註：CQL 是指 <strong>Confluence Query Language</strong> 的縮寫，是 Atlassian Confluence 中用於搜尋和查詢內容的專用查詢語言。

看起來錯字不影響 <strong>Claude 的工作過程和產出，既然它正在工作，這位 PM 就在 Claude 工作時去茶水間泡了杯咖啡。</strong>

> A few moments later ……

![Claude 透過 MCP 的各項授權功能，逐一完成工作。（圖／新加坡商鈦坦科技提供）](./image-13.webp)
<em>Claude 透過 MCP 的各項授權功能，逐一完成工作。（圖／新加坡商鈦坦科技提供）</em>

> <strong>Claude：</strong>

> 讓我獲取更詳細的內容，特別是您最近修改的重要頁面。

> G getConfluencePage

> 現在讓我獲取 Runbook: SpaceX 頁面的詳細内容：

> G getConfluencePage

> 讓我也查看個人空間中的活動：

> G getConfluencePage

> 現在我來整理您這一週在 Confluence 的工作内容：

![Claude 整理出你這一週在 Confluence 的工作内容。（圖／新加坡商鈦坦科技提供）](./image-14.webp)
<em>Claude 整理出你這一週在 Confluence 的工作内容。（圖／新加坡商鈦坦科技提供）</em>

接著，有了適合的文本，它自動整理本週 Confluence 工作內容整理。

> <strong>Claude：</strong>

> 根據您在 Confluence 的活動記錄，我已經為您整理了這一週的工作內容。主要亮點包括：

> 核心工作：

> \* 主持並記錄了6/4的重要週會，詳細追蹤開發進度

> \* 識別並記錄了專案風險（第三方 SDK 延遲、QA 資源不足）

> \* 建立了多個標準化模板，提升團隊效率

> 重要成果：

> \* 前端模組達到100% 完成度

> \* 確定了新功能需求（用戶通知系統）

> \* 建立了清楚的行動項目追蹤清單

> 下週重點：您有5個重要的待辦事項需要在6/9 前完成，包括API 規格確認、Jira Story 建立等。

> 這週您在 Confluence 上的工作顯示了良好的專案管理和文件化習慣，特別是會議記錄的詳細程度和行動項目的明確分配。

![透過 有了適合的文本，Claude 自動整理 本週 Confluence 工作內容整理。（圖／新加坡商鈦坦科技提供）](./image-15.webp)
<em>透過 有了適合的文本，Claude 自動整理 本週 Confluence 工作內容整理。（圖／新加坡商鈦坦科技提供）</em>

#### 情境三：轉傳訊息到 IM Tool

> Prompt 2：幫我整理精簡一點，然後傳送到 proj-demo slack

> (然後這位 PM 不想自己整理和手動轉資料到 Slack ，就叫 <strong>Claude 這樣做)</strong>

![PM 在 Claude 下了Prompt ：整理成精簡的資料，然後傳送到 proj-demo slack 頻道。（圖／新加坡商鈦坦科技提供）](./image-16.webp)
<em>PM 在 Claude 下了Prompt ：整理成精簡的資料，然後傳送到 proj-demo slack 頻道。（圖／新加坡商鈦坦科技提供）</em>

無情的工作機器 <strong>Claude 快速回應如下：</strong>

> 我來幫您整理一個精簡版本並發送到 proj-demo Slack 頻道。

> S Slack

> ✅ 已成功將精簡版的 Confluence 工作總結發送到 proj-demo Slack 頻道！

> 訊息包含了：

> \* 重點成果（前端完成度、風險識別、新功能需求）

> \* 時程調整說明

> \* 下週重點待辦事項

> \* 其他工作項目

> 團隊成員現在可以在 Slack 中查看您這週的工作進展和下週的重點任務了。

同時，proj-demo Slack 頻道中的成員，已經收到這位 PM 的訊息了。

![proj-demo Slack 頻道中的成員，已經收到 PM 使用 Claude ＋ Atlassian MCP 協作後的訊息（圖／新加坡商鈦坦科技提供）](./image-17.webp)
<em>proj-demo Slack 頻道中的成員，已經收到 PM 使用 Claude ＋ Atlassian MCP 協作後的訊息（圖／新加坡商鈦坦科技提供）</em>

講者 Leo 也表示，如果公司半年有 Performance review，也可以善用工具幫你整理半年的工作產出貢獻、同事合作情形、有什麼地方可再加強等 。

#### AI 未來工作趨勢之一 Your Data comes to you

過去，Atlassian 希望把用戶留在自己的工具平台上，主要是減少 Content Switch，現在有另一個趨勢仍以減少 Content Switch 為體驗核心，讓你的資料來配合你現在的工作位置，而不是要使用者去配合資料存放位置，這也是 Atlassian 會推出 MCP 的重要原因。

![（圖／新加坡商鈦坦科技提供）](./image-18.webp)
<em>（圖／新加坡商鈦坦科技提供）</em>

#### 同場加映：如何在 Claude 安裝 Atlassian MCP

1. 先克金 Claude 成付費版。
1. 打開 Claude 頁面，點擊文字輸入框下方的 <strong>Search and Tools</strong> （紅框 1 ） ，再下拉式選單中點擊 Add integrations ( 紅框 2）。

![打開 Claude 頁面，點擊文字輸入框下方的 Search and Tools （紅框 1 ） ，再下拉式選單中點擊 Add integrations ( 紅框 2）（圖／新加坡商鈦坦科技提供）](./image-19.webp)
<em>打開 Claude 頁面，點擊文字輸入框下方的 <strong>Search and Tools</strong> （紅框 1 ） ，再下拉式選單中點擊 Add integrations ( 紅框 2）（圖／新加坡商鈦坦科技提供）</em>

\3. 進到 Settings 頁面，點擊下方的 <strong>+Add integration。</strong>

![進到 Claude Settings 頁面，點擊下方的 +Add integration。（圖／新加坡商鈦坦科技提供）](./image-20.webp)
<em>進到 Claude Settings 頁面，點擊下方的 <strong>+Add integration。</strong>（圖／新加坡商鈦坦科技提供）</em>

\4. 出現 <strong>Add integration 對話框。</strong>

![Claude 畫面出現 Add integration 對話框。（圖／新加坡商鈦坦科技提供）](./image-21.webp)
<em>Claude 畫面出現 <strong>Add integration 對話框</strong>。（圖／新加坡商鈦坦科技提供）</em>

\5. 點擊 [<strong>INSTALL PAGE LINK</strong>](https://community.atlassian.com/forums/Atlassian-Platform-articles/Using-the-Atlassian-Remote-MCP-Server-beta/ba-p/3005104) <strong>來到</strong> Using the Atlassian Remote MCP Server beta 頁面。

![此為講者簡報畫面之一，點擊 INSTALL PAGE LINK 來到 Using the Atlassian Remote MCP Server beta 頁面。（圖／新加坡商鈦坦科技提供）](./image-22.webp)
<em>此為講者簡報畫面之一，點擊 [<strong>INSTALL PAGE LINK</strong>](https://community.atlassian.com/forums/Atlassian-Platform-articles/Using-the-Atlassian-Remote-MCP-Server-beta/ba-p/3005104) <strong>來到</strong> Using the Atlassian Remote MCP Server beta 頁面。（圖／新加坡商鈦坦科技提供）</em>

\6. 在 Using the Atlassian Remote MCP Server beta 頁面中，複製紅框內的網址。

![在 Using the Atlassian Remote MCP Server beta 頁面中，複製紅框內的網址。（圖／新加坡商鈦坦科技提供）](./image-23.webp)
<em>在 Using the Atlassian Remote MCP Server beta 頁面中，複製紅框內的網址。（圖／新加坡商鈦坦科技提供）</em>

\7. 回到 <strong>Add integration 對話框，在下方圖示的空格 1 （下方空格）內貼上</strong> [https://mcp.atlassian.com/v1/sse](https://mcp.atlassian.com/v1/sse) ，在空格 2 （上方空格）填寫此 <strong>integration 規格的名稱，我在此設定成 Mcp.Atlassian，設定完畢再按 Add。</strong>

![回到 Claude Setting 的 Add integration 對話框，在下方圖示的空格 1 （下方空格）內貼上 https://mcp.atlassian.com/v1/sse ，在空格 2 （上方空格）填寫此](./image-24.webp)
<em>回到 Claude Setting 的 <strong>Add integration 對話框，在下方圖示的空格 1 （下方空格）內貼上</strong> [https://mcp.atlassian.com/v1/sse](https://mcp.atlassian.com/v1/sse) ，在空格 2 （上方空格）填寫此 <strong>integration 規格的名稱，我在此設定成 Mcp.Atlassian，設定完畢再按 Add。</strong>（圖／新加坡商鈦坦科技提供）</em>

\8. 回到 <strong>Setting</strong>，點擊 <strong>Mcp.Atlassian</strong> 右方的 <strong>Connect</strong>。

![回到 Claude Setting，點擊 Mcp.Atlassian 右方的 Connect。（圖／新加坡商鈦坦科技提供）](./image-25.webp)
<em>回到 Claude <strong>Setting</strong>，點擊 <strong>Mcp.Atlassian</strong> 右方的 <strong>Connect</strong>。（圖／新加坡商鈦坦科技提供）</em>

\9. 接著選取你要整合讀取的 Site name，有多少 Site 可選取決定於你有幾個 Site 的登入權限。（請注意一旦整合就只能連結那個 Site，若想換 Site 需要刪除此路徑重新設定）

![接著選取你要整合讀取的 Site name，有多少 Site 可選取決定於你有幾個 Site 的登入權限，請選取一個你要整合的 Site name。（圖／新加坡商鈦坦科技提供）](./image-26.webp)
<em>接著選取你要整合讀取的 Site name，有多少 Site 可選取決定於你有幾個 Site 的登入權限，請選取一個你要整合的 Site name。（圖／新加坡商鈦坦科技提供）</em>

\10. Site name 選取完成後，把頁面滑至最下方，點擊 <strong>Accept</strong> 即可完成設定。

![Site name 選取完成後，把頁面滑至最下方，點擊 Accept 即可完成設定。（圖／新加坡商鈦坦科技提供）](./image-27.webp)
<em>Site name 選取完成後，把頁面滑至最下方，點擊 <strong>Accept</strong> 即可完成設定。（圖／新加坡商鈦坦科技提供）</em>

\11. 回到 Claude 首面，點擊文字輸入框下方的 <strong>Search and Tools，如果看到像下圖紅框處的 Mcp.Atlassian 右邊出現藍字數字 icon ，預設是 31 個。</strong>

![回到 Claude 首面，點擊文字輸入框下方的 Search and Tools，如果看到像下圖紅框處的 Mcp.Atlassian 右邊出現藍字數字 icon ，預設是 31 個。（圖／新加坡商鈦坦科技提供）](./image-28.webp)
<em>回到 Claude 首面，點擊文字輸入框下方的 <strong>Search and Tools，如果看到像下圖紅框處的 Mcp.Atlassian 右邊出現藍字數字 icon ，預設是 31 個。</strong>（圖／新加坡商鈦坦科技提供）</em>

\12. 點擊藍字數字，每個數字代表可執行的功能連結，可選擇保持開啟或關閉。

![點擊藍字數字，每個數字代表可執行的功能連結，可選擇保持開啟或關閉。（圖／新加坡商鈦坦科技提供）](./image-29.webp)
<em>點擊藍字數字，每個數字代表可執行的功能連結，可選擇保持開啟或關閉。（圖／新加坡商鈦坦科技提供）</em>

\13. 立即開始你的自然語言指令。

![安裝完畢後，輸入 請問 Jira MCP有什麼功能，Claude 開始取用 MCP 的資料來回答。（圖／新加坡商鈦坦科技提供）](./image-30.webp)
<em>安裝完畢後，輸入 請問 Jira MCP有什麼功能，Claude 開始取用 MCP 的資料來回答。（圖／新加坡商鈦坦科技提供）</em>

![圖為鈦坦科技的 Jira 顧問團隊參與 Atlassian TEAM’25 台灣社群大會，現場設攤進行諮詢交流。（圖／新加坡商鈦坦科技提供）](./image-31.webp)
<em>圖為鈦坦科技的 Jira 顧問團隊參與 Atlassian TEAM’25 台灣社群大會，現場設攤進行諮詢交流。（圖／新加坡商鈦坦科技提供）</em>

---

[\[技術傳教士\]-Atlassian 推出 MCP，鈦坦科技實測從 Claude 呼叫 Jira 和 Confluence工作](https://medium.com/titansoft-atlassian-consultant/%E6%8A%80%E8%A1%93%E5%82%B3%E6%95%99%E5%A3%AB-atlassian-%E6%8E%A8%E5%87%BA-mcp-%E9%88%A6%E5%9D%A6%E7%A7%91%E6%8A%80%E5%AF%A6%E6%B8%AC%E5%BE%9E-claude-%E5%91%BC%E5%8F%AB-jira-%E5%92%8C-confluence%E5%B7%A5%E4%BD%9C-34e6c211d53d) 原文發表於 Medium。
