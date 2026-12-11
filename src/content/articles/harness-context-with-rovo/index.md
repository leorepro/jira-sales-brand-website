---
title: "[活動報導]-Harness Context with Rovo：Atlassian Rovo 三大功能降低 Token 48%消耗並提升 44% 開發品質"
seoTitle: "Harness Context with Rovo：Token 消耗降低 48%"
description: "在 2026 年 5月 28日 Atlassian 舉辦的 「Team ’26 Asia Connect 人類與 AI 的全新協作模式」分享活動中，新加坡商鈦坦科技的 Leo 以「Harness Context with…"
category: blog
date: 2026-07-20
cover: ./image-01.webp
tags: ["Rovo", "活動報導", "Teamwork Graph"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E6%B4%BB%E5%8B%95%E5%A0%B1%E5%B0%8E-harness-context-with-rovo-atlassian-rovo-%E4%B8%89%E5%A4%A7%E5%8A%9F%E8%83%BD%E9%99%8D%E4%BD%8E-token-48-%E6%B6%88%E8%80%97%E4%B8%A6%E6%8F%90%E5%8D%8744-%E9%96%8B%E7%99%BC%E5%93%81%E8%B3%AA-d30dce1720c3"
---

#### 2026 年 Team ’26 Asia Connect 活動精華回顧之一。深入解析 Atlassian Rovo 的 Code Intelligence、Agent in Jira 與 Teamwork Graph MCP 三大核心功能，實測證明可降低 48% Token 消耗、提升 44% Coding 品質。了解企業如何透過知識圖譜讓 AI 從問答機器進化為協作夥伴，附完整導入治理規劃建議。

![Harness Context with Rovo 講者頁：Leo Chiang，新加坡商鈦坦科技策略經理](./image-01.webp)

在 2026 年 5月 28日 Atlassian 舉辦的 「Team ’26 Asia Connect 人類與 AI 的全新協作模式」分享活動中，新加坡商鈦坦科技的 Leo 以「<strong>Harness Context with Rovo</strong>」為題，深入解析 Atlassian Team ’26 大會的三大核心概念：<strong>Code Intelligence</strong>、<strong>Agent in Jira</strong>、以及 <strong>Teamwork Graph MCP</strong>。本文完整記錄 Leo 的 Live Demo 精華，揭示企業如何透過 Rovo 的知識圖譜技術，讓 AI 不再只是問答機器，而是能真正「出手」協作、降低 Token 消耗、加速開發效率的智慧夥伴。無論你是工程師、產品經理或企業決策者，這篇報導將幫助你理解 Atlassian AI 生態系的最新進化方向。

<div class="toc"><p class="toc__title">目錄</p><ol><li>企業加速的方程式：AI × 企業 Context</li><li>Rovo 三大核心功能 Recap</li><li>功能一：Code Intelligence 讓商業與開發說同一種語言</li><li>功能二：Agent in Jira - Rovo 從「回答問題」進化為「出手做事」</li><li>功能三：Teamwork Graph MCP - 第一個「給 AI 用」的 Atlassian 產品</li><li>Rovo Memory：打造個人化的長期記憶</li><li>知識洞察</li><li>企業導入治理規劃</li></ol></div>

活動完整回放和資料下載 [https://www.atlassiantw.com/atlassian-team-26-recap-webinar](https://www.atlassiantw.com/atlassian-team-26-recap-webinar)

### 企業加速的方程式：AI × 企業 Context

Team ’26 大會提出了一個發人深省的觀點：<strong>擁有大型語言模型本身，並不等於企業獲利加速</strong>。真正的乘數效應，來自於企業內部的 <strong>Context</strong> — — 也就是你的 Domain Knowledge、人才資料、SOP 工作流程，以及散落在各個工具平台之間的協作脈絡。

![這個方程式告訴我們，光有大模型不夠。真正讓企業加速的，是你組織裡面的 Context。](./image-02.webp)
<strong><em><em>這個方程式告訴我們，光有大模型不夠。真正讓企業加速的，是你組織裡面的 Context。</em></strong></em>

Leo 用一個具體場景說明：一張 Jira 需求工單，背後可能連結著 Confluence 頁面、Zoom 錄影、設計檔案、HR 資料、行事曆與電子郵件往來。當團隊規模擴大、代碼量增加，要靠人工即時整理這些知識，幾乎是不可能的任務。這正是 <strong>Rovo</strong> 與 <strong>Teamwork Graph</strong> 存在的核心價值。

![公式示意：Acceleration（加速）＝ Teamwork Graph × Intelligence（智慧）](./image-03.webp)

### Rovo 三大核心功能 Recap

在進入新功能介紹之前，Leo 先為與會者重整 Rovo 的基礎架構：

1. <strong>Search：</strong>透過 AI 跨平台統一搜尋散落各處的檔案與資料
1. <strong>Chat：</strong>類似 ChatGPT 的對話介面，但具備企業 Context
1. <strong>Agent：透過 Studio</strong>可建立自訂 Agent，結合 Automation 自動執行任務

![Rovo 三大核心功能：Search、Chat、Studio](./image-04.webp)

> <strong>Rovo 與 ChatGPT 最大的差異</strong>，在於 Atlassian 生態系底層的 <strong>Teamwork Graph</strong> 資料層。這個資料層記錄了組織協作的方式、知識產生的脈絡，以及每個知識節點之間的連結關係。

![Atlassian Teamwork Graph 串連各應用程式、工作與團隊的資料關係圖](./image-05.webp)

### 功能一：Code Intelligence 讓商業與開發說同一種語言

![發表 Code Intelligence in Rovo](./image-06.webp)

#### 痛點

企業中，Business 端與 Engineering 端長期存在語言隔閡。產品經理想了解開發進度，卻看不懂 Code；工程師難以用商業語言表達技術變動。

#### 解方

<strong>Code Intelligence</strong> 讓 Rovo Chat 能夠直接讀取 Code Base，透過自然語言提問，即可獲得：

- 最近前端 UI 的變動摘要
- 開發進度的視覺化圖表與表格
- 可直接匯出至 Confluence 的簡報模式內容

![輸入一段提示詞「最近有哪些跟前端 UI 相關修改變動相關的內容」](./image-07.webp)
<em>輸入一段提示詞「最近有哪些跟前端 UI 相關修改變動相關的內容」</em>

#### Live Demo 亮點

Leo 在 Demo 中輸入提示詞，要求 Rovo 整理專案中前端 UI 的最新異動。Rovo 透過 <strong>Teamwork Graph API</strong> 動態載入 Skill，自動建立知識圖譜並以視覺化方式呈現結果，整個過程無需手動謄寫至 Excel 或另行製作圖表。

> <em>⚠️ 此功能目前仍在 Waiting List 階段，Atlassian 將持續 Roll Out。</em>[https://www.atlassian.com/software/rovo/code-intelligence-waitlist](https://www.atlassian.com/software/rovo/code-intelligence-waitlist)

### 功能二：Agent in Jira — Rovo 從「回答問題」進化為「出手做事」

![Agents in Jira 正式推出，可指派工作給多種 AI Agent](./image-08.webp)

![Rovo Studio：以自然語言建立 Rovo Agent 的畫面](./image-09.webp)

#### 重大突破

過去，Rovo Agent 只能透過問答方式提供答案。Team ’26 大會宣告：<strong>Rovo Agent 現在可以主動執行任務</strong>。

#### 具體能力

- 在 <strong>Confluence</strong> 與 <strong>Jira</strong> 中直接觸發動作

![Rovo Agent 的使用方式：嵌入工作流程、與 Agent 對話、獨立 Agent、自動化流程與指派工作](./image-10.webp)

- 拖動 Jira 工單至指定 Column，自動啟動對應的 Agent 工作流
- 整合外部 SaaS 平台（如 <strong>Gamma</strong>）透過 <strong>MCP 協定</strong> 完成跨工具自動化

![Jira 看板上以欄位觸發 Agent 工作流的示範畫面](./image-11.webp)

#### Live Demo 亮點

Leo 展示了一個完整流程：

![在Jira工單建立製作簡報任務，加入Gamma Agent，將工單拖至「Wait for Confirm」狀態，自動啟動Rovo Agent](./image-12.webp)
<em>在Jira工單建立製作簡報任務，加入Gamma Agent，將工單拖至「Wait for Confirm」狀態，自動啟動Rovo Agent</em>

1. 在 Jira 建立一張「夏日水果促銷簡報」需求工單
1. 工單中預先嵌入 Gamma Agent
1. 工單狀態變更後，Rovo Agent 自動被觸發
1. 使用者 Approve 後，Gamma 自動生成完整簡報
1. 內容在 Publish 前僅對操作者可見，確認後才儲存並公開

![Agent載入skill生成簡報草稿；使用者確認後，由Gamma最終產出簡報](./image-13.webp)
<em>Agent載入skill生成簡報草稿；使用者確認後，由Gamma最終產出簡報</em>

> <strong><em>重要提醒</em></strong><em>：Atlassian 現已支援透過架設自訂 MCP Server，將任意 SaaS 平台或自建 Skill 匯入 Rovo 生態系。</em>

![Atlassian 現已支援透過架設自訂 MCP Server，將任意 SaaS 平台或自建 Skill 匯入 Rovo 生態系。](./image-14.webp)
<strong>Atlassian 現已支援透過架設自訂 MCP Server，將任意 SaaS 平台或自建 Skill 匯入 Rovo 生態系。</strong>

### 功能三：Teamwork Graph MCP — 第一個「給 AI 用」的 Atlassian 產品

![Teamwork Graph MCP 是 Atlassian 史上第一個專為 AI Agent 設計、而非為人類操作設計的產品](./image-15.webp)
<strong><em>Teamwork Graph MCP 是 Atlassian 史上第一個專為 AI Agent 設計、而非為人類操作設計的產品</em></strong>

#### 劃時代意義

Leo 特別強調：<strong>Teamwork Graph MCP 是 Atlassian 史上第一個專為 AI Agent 設計、而非為人類操作設計的產品</strong>。它目前以 Open Beta 模式開放下載。

![在使用AI輔助開發工具（如Claude Code、Cursor、Rovo Dev）時，透過Teamwork Graph MCP補足完整且精準的開發脈絡。](./image-16.webp)
<em>在使用AI輔助開發工具（如Claude Code、Cursor、Rovo Dev）時，透過Teamwork Graph MCP補足完整且精準的開發脈絡。</em>

#### 核心價值：有 TWC vs. 沒有 TWC 的差異

Leo 進行了一場精心設計的對照實驗，使用 <strong>Claude Code</strong>開發工具，左側不帶 TWC、右側帶上 TWC CLI，對同一張 Jira 工單執行相同 Prompt：

![TWC可發現工單附帶PDF中的額外需求，據此修改更多相關檔案，使開發更完整精準，減少重工與bug修復。](./image-17.webp)
<em>TWC可發現工單附帶PDF中的額外需求，據此修改更多相關檔案，使開發更完整精準，減少重工與bug修復。</em>

#### 關鍵洞察

> <em>沒有 TWC 時，AI 只讀取 Jira 工單的表面文字，錯過了附件 PDF 中的隱性需求；有了 TWC，Teamwork Graph 自動補全 Context，讓 AI 在開始工作前就掌握更完整的任務全貌。</em>

![加入TWC後，AI在開始前即可取得更完整脈絡，顯著減少與Jira互動次數，進而降低token消耗與執行時間。](./image-18.webp)
<em>加入TWC後，AI在開始前即可取得更完整脈絡，顯著減少與Jira互動次數，進而降低token消耗與執行時間。</em>

#### <strong>Teamwork Graph 視覺化</strong>

- <strong>Atlassian Teamwork Graph 官方網站</strong>，登入並選擇站台後，可視覺化瀏覽個人知識圖譜，探索與個人相關的知識連結，並可層層展開。 [https://teamworkgraph.com/](https://teamworkgraph.com/)

![視覺化瀏覽個人知識圖譜，探索與個人相關的知識連結，並可層層展開](./image-19.webp)
<em>視覺化瀏覽個人知識圖譜，探索與個人相關的知識連結，並可層層展開</em>

![提供 44 % Coding 品質，減少 48 % tokens 消耗](./image-20.webp)
<em>提供 44 % Coding 品質，減少 48 % tokens 消耗</em>

### Rovo Memory：打造個人化的長期記憶

Team ’26 另一個新功能是 <strong>Rovo Memory</strong>，分為兩個層次：

1. <strong>自動偵測記憶</strong>：Teamwork Graph 持續觀察你與團隊的協作模式，自動建立連結
1. <strong>手動注入記憶</strong>：使用者可主動插入長期偏好或限制條件（例如：Demo 時不顯示敏感資訊），也可強制移除特定記憶

![Rovo Memory 的兩種記憶來源：Rovo 對你的觀察，以及你直接提供的資訊](./image-21.webp)

### Rovo 行動版：隨身攜帶的企業 AI

Leo 在演講尾聲揭露一個許多人尚未發現的功能：<strong>Rovo 已推出手機 App</strong>，支援 iOS 與 Android。

📱 <strong>Rovo App</strong>：[iOS](https://apps.apple.com/tw/app/atlassian-rovo/id6748589456) / [Android ](https://play.google.com/store/apps/details?id=com.atlassian.android.rovo.core&hl=en)下載，功能涵蓋：Rovo Query、 Rovo Search、Rovo Agent

### 下載資源

![Teamwork Graph CLI 下載資源 QR Code：twgcli.com 與 teamworkgraph.com](./image-22.webp)

🔗 <strong>鈦坦科技 TWC 中文說明頁</strong>（含範例與指令說明）：活動現場分享，請洽鈦坦科技[https://twgcli.com/](https://twgcli.com/)

🔗 <strong>Atlassian Teamwork Graph 官方網站</strong>：登入後可視覺化瀏覽個人知識圖譜 [https://teamworkgraph.com/](https://teamworkgraph.com/)

### 知識洞察

#### 1. AI 落地的真正門檻是 Context，不是模型能力

多數企業導入 AI 的失敗，源於高估了模型能力、低估了 Context 工程的複雜度。Atlassian 的 Teamwork Graph 試圖用「自動化知識圖譜」解決這個問題，讓企業無需人工整理知識庫，AI 就能讀懂組織脈絡。

#### 2. MCP 協定正在重塑企業 AI 生態系

Atlassian 擁抱 MCP 開放協定，意味著 Rovo 不再是封閉的 AI 工具，而是可以成為企業所有 SaaS 工具的協作樞紐。這對 IT 架構師而言，是重新設計企業 AI 整合策略的重要訊號。

#### 3. Token 經濟學將成為企業 AI ROI 的關鍵指標

隨著 AI Agent 大規模部署，Token 消耗成本將成為可見的營運支出。TWC 能降低不必要的來回互動，直接影響企業的 AI 使用成本，這是 CFO 與 CTO 都應關注的面向。

#### 4. 開發者與商業端的鴻溝，可以被 AI 橋接

Code Intelligence 功能的出現，代表 AI 有潛力成為技術與商業之間的即時翻譯器，讓產品決策者不再需要等待工程師整理週報，就能即時掌握開發動態。

### 企業導入治理規劃

#### 🔵 短期行動（0–3 個月）

1. <strong>盤點現有 Atlassian 工具使用深度</strong>：評估 Jira、Confluence 的資料完整性，因為 Teamwork Graph 的品質直接取決於原始資料的豐富程度。
1. <strong>下載 Rovo App 並推廣給團隊</strong>：行動版 Rovo 是零摩擦的 AI 導入起點，適合作為企業 AI 習慣養成的第一步。
1. <strong>申請 Code Intelligence Waiting List</strong>：技術型組織應提前佈局，搶先取得 Beta 使用資格。

#### 🟡 中期規劃（3–6 個月）

1. <strong>試行 Agent in Jira 自動化工作流</strong>：選擇一個重複性高的任務（如簡報製作、週報生成），設計第一個 Rovo Agent 自動化場景，量化節省的人工時數。
1. <strong>評估 MCP Server 建置可行性</strong>：與 IT 團隊討論是否有內部系統或資料需要透過自訂 MCP Server 接入 Rovo 生態系。
1. <strong>建立 Rovo Memory 使用規範</strong>：制定哪些 Context 應手動注入、哪些敏感資訊應禁止出現在 AI 回答中，形成企業 AI 治理政策的基礎。

#### 🟢 長期策略（6–12 個月）

1. <strong>將 Teamwork Graph 納入知識管理戰略</strong>：停止投資純人工維護的知識庫建置，轉而投資讓 Teamwork Graph 自動捕捉組織知識的基礎設施。
1. <strong>建立 Token 成本監控機制</strong>：隨著 AI Agent 使用量增加，Token 消耗將成為可見成本，建議提前建立監控儀表板與預算管理機制。
1. <strong>培養跨部門的 AI Context 思維</strong>：推動 Business 與 Engineering 雙方共同理解 Teamwork Graph 的運作邏輯，讓組織整體的 AI 使用效益最大化。

---

[[活動報導]-Harness Context with Rovo：Atlassian Rovo 三大功能降低 Token 48%消耗並提升 44% 開發品質](https://medium.com/titansoft-atlassian-consultant/%E6%B4%BB%E5%8B%95%E5%A0%B1%E5%B0%8E-harness-context-with-rovo-atlassian-rovo-%E4%B8%89%E5%A4%A7%E5%8A%9F%E8%83%BD%E9%99%8D%E4%BD%8E-token-48-%E6%B6%88%E8%80%97%E4%B8%A6%E6%8F%90%E5%8D%8744-%E9%96%8B%E7%99%BC%E5%93%81%E8%B3%AA-d30dce1720c3) was originally published in [鈦坦科技｜你的 Jira 神隊友](https://medium.com/titansoft-atlassian-consultant) on Medium, where people are continuing the conversation by highlighting and responding to this story.
