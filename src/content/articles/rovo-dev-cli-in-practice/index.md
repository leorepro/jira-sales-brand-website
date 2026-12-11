---
title: "[活動報導]-鈦坦科技實作 Atlassian Rovo Dev CLI 讓 AI 接手重複工作，如何年省 20% 開發時間"
seoTitle: "Rovo Dev CLI 實作：如何年省 20% 開發時間"
description: "鈦坦科技於 7/24 舉辦「AI 驅動工作直達時代：Atlassian Rovo Dev CLI 打造零斷鏈協作新境界」Webinar，深度解析 Atlassian 攜手 Anthropic 打造 Rovo Dev CLI ，讓 Te…"
category: blog
date: 2025-08-08
cover: ./image-01.webp
tags: ["Jira", "Rovo Dev CLI", "Claude", "活動報導"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E6%B4%BB%E5%8B%95%E5%A0%B1%E5%B0%8E-%E9%88%A6%E5%9D%A6%E7%A7%91%E6%8A%80%E5%AF%A6%E4%BD%9C-atlassian-rovo-dev-cli-%E8%AE%93-ai-%E6%8E%A5%E6%89%8B%E9%87%8D%E8%A4%87%E5%B7%A5%E4%BD%9C-%E5%A6%82%E4%BD%95%E5%B9%B4%E7%9C%81-20-%E9%96%8B%E7%99%BC%E6%99%82%E9%96%93-9cfba2aeccac"
---

#### 鈦坦科技於 7/24 舉辦「AI 驅動工作直達時代：Atlassian Rovo Dev CLI 打造零斷鏈協作新境界」Webinar，深度解析 Atlassian 攜手 Anthropic 打造 Rovo Dev CLI ，讓 Terminal 可透過 Claude Sonnet 4 革新軟體開發流程。透過 Rovo 的六大 AI Agent — Code Planner、Code Review、Unit Test Writer 等，每年約節省 20% 工作時間。講者現場 Live Demo 從 Excel 將需求匯入 Jira，Confluence 知識整合至 Jira、到程式碼開發並與 BitBucket 整合的完整自動化工作流。好康報給大家，只要是 Atlassian 付費用戶，可透過技術文件約 10 分鐘可完成安裝安裝 Rovo Dev CLI 和 Rovo Dev Agent ，每天享有共 2000 萬 tokens，自由切換 Claude Sonnet 4 或 GPT-5 來使用。

![鈦坦科技實作 Atlassian Rovo Dev CLI 讓 AI 接手重複工作，如何年省 20% 開發時間](./image-01.webp)

<strong>新加坡商鈦坦科技（以下稱鈦坦科技）舉辦線上技術分享會，深度解析 AI Agent 在軟體開發流程中的實際應用。</strong>

隨著 2025 年被稱為「AI Agent 元年」，企業對於 AI 工具在日常工作流程中的整合需求日益增長。鈦坦科技作為 Atlassian 在台灣的合作夥伴，2025/7/24 舉辦了一場線上技術分享活動，由 Atlassian Solution Expert — Leo 主講「AI 驅動工作直達時代：Atlassian Rovo Dev CLI 打造零斷鏈協作新境界」。

<div class="toc"><p class="toc__title">目錄</p><ol><li>講者介紹</li><li>解決開發者面臨的效率挑戰<ul><li>開發者時間分配現況</li><li>理想 vs 現實：開發流程的斷點問題</li></ul></li><li>Rovo AI 生態系統產品分類說明<ul><li>Rovo（基礎 AI 功能）、Rovo Dev Agent、Rovo Dev CLI</li></ul></li><li>Rovo（基礎 AI 功能）三大核心功能</li><li>Rovo Dev Agent - 六大開發者專用</li><li>Rovo Dev CLI 的技術特色<ul><li>Atlassian 與 Anthropic 策略合作</li><li>Rovo Dev CLI 的五大優勢</li></ul></li><li>Live Demo<ul><li>技術整合展示項目</li><li>環境設置與登入</li><li>第一階段：需求匯入</li><li>第二階段：知識整合</li><li>第三階段：程式開發</li><li>第四階段：版本控制與文件同步</li></ul></li><li>其他重要資訊<ul><li>企業級安全與權限管理</li><li>語言支援</li><li>版本控制工具整合</li></ul></li><li>Q &amp; A 重點整理</li><li>工具效益</li><li>鈦坦科技未來動態</li></ol></div>

### 講者介紹

Leo Chiang

- <strong>鈦坦科技</strong> Atlassian Solution Expert、<strong>策略經理。</strong>
- Atlassian Success Champion

Leo 在 Atlassian 生態系統領域擁有豐富的實務經驗。他不僅獲得了 Atlassian 相關產品的多項認證，包括 Jira、Confluence 和其他企業管理工具的專業資格。本身具備軟體開發實務經驗，並曾擔任產品開發部門主管職務。這樣的多重角色經歷，讓他能夠從開發者、技術主管到企業決策者等不同角度，深入理解軟體開發流程中的挑戰與需求。

在本次分享中，結合了他在軟體開發、團隊管理和企業解決方案導入方面的豐富經驗，為與會者帶來既有技術深度又具實務價值的 AI 驅動開發流程解析。他的分享內容涵蓋了這幾個角色在 AI 時代可能會思考到的關鍵議題，為不同背景的聽眾提供了全方位的觀點。

### 解決開發者面臨的效率挑戰

Leo 在分享中指出，根據 Atlassian 的調查報告顯示，開發者在一週的工作時間中，真正用於撰寫程式碼的時間僅佔 16%，其餘時間多花費在會議討論、文件撰寫、資料搜尋等支援性任務上。

#### 開發者時間分配現況

84% 的時間被以下任務佔據：

- <strong>專案討論與會議</strong>：包括與產品經理討論計劃、Daily Meeting 等各種會議
- <strong>文件撰寫</strong>：技術文件和相關資訊整理
- <strong>資料搜尋與查找</strong>：尋找相關資訊和解決方案
- <strong>Story Point 估算</strong>：需求分析與工作量評估
- <strong>Feature Flag 清理</strong>：清理過期的功能開關
- <strong>Bug 分析與修復</strong>：生產環境問題分析和處理

![開發者時間分配現況 示意圖](./image-02.webp)

Leo 表示「這並不代表這些事情不重要，而是企業應該思考如何透過各種方式來幫助開發者專注在重要的任務中，而非讓工程師的時間分散與被打斷在各個事件中」。

> 我們希望透過 AI 工具來彌補開發流程中的斷點，讓整個 DevOps 流程更加順暢。

#### 理想 vs 現實：開發流程的斷點問題

Leo 展示了理想的開發流程應該是從產品發想、計劃到開發測試和上線的完整串接。但實際情況因為各種挑戰，每個段落都被切開來，形成效率低落的斷點。

![理想 vs 現實：開發流程的斷點問題 示意圖](./image-03.webp)

「如果你做事情要很有效率的話，這每一個段落當中就要想辦法把它連接起來。我們想到的是可以使用自動化或是使用 AI 的方式來達成，」Leo 說明 Atlassian 提出的解決思路：「在每一個斷掉的過程當中，我們可以透過 AI 的方式去彌補這些中間的斷裂，使整個 DevOps 流程更順暢的串起來。」

### Rovo AI 生態系統產品分類說明

1. <strong>Rovo</strong>（基礎 AI 功能）：包含 Search、Chat、Rovo Agent 三個主要功能，在 Jira、Confluence、Jira Service Management 等耳熟能詳的產品付費等級都可使用（Enterprise 和 Premium 現在基本都有了，Standard 會慢慢逐步釋出）。
1. <strong>Rovo Dev Agent</strong>：站台管理員必須要先手動啟動 Beta 服務中的 Rovo Dev Agent 才可以使用，與上述付費等級無關。
1. <strong>Rovo Dev CLI</strong>：包含免費版都可以使用，差別在 Token 使用量不同。使用限制與收費方案，目前 Rovo Dev CLI 處於 Beta 階段，使用限制如下：

- <strong>付費用戶</strong>（Standard、Premium、Enterprise）：每日 2000 萬 Token 使用量
- <strong>免費用戶</strong>：每日 500 萬 Token 使用量（2025/7/23 剛改版調整）

### Rovo（基礎 AI 功能）三大核心功能

![Rovo（基礎 AI 功能）三大核心功能 示意圖](./image-04.webp)

#### 1. 智慧搜尋

透過 AI 精準搜尋答案，不再需要手動在文件中查找資訊。有別於過去的搜尋需要找到相關文件後還要自己去文件裡面找答案，AI 工具可以幫你直接找到答案。甚至如果有 Slack 等外部設置工具，也可以精準地幫你找到要的答案，讓開發工作者的工作可以更有效率。

#### 2. 對話式查詢

利用組織知識去幫你回答或者查詢「我接下來應該怎麼樣去做執行任務」。甚至在組織內、企業的組織內去做一些學習的過程當中，也可以透過這個 Rovo 來幫助新進的員工去做一些新的技能學習。

#### 3. Agent 自動化

如果有一些任務我們已經可以搜尋到、查找到，或者我們已經有知識化的流程的話，其實我們可以委託這個任務給 Agent 來幫助我們去做執行任務。甚至如果我們已經給他企業內組織的權限了之後，甚至新進的員工可以直接詢問這個 Agent「我應該目前應該是怎麼樣去做執行任務」。

### Rovo Dev Agent — 關鍵 六大開發者專用

Leo 特別介紹了六個與開發者密切相關的 Rovo Dev Agent，這些 Agent 的特色是不需要另外寫程式，可以透過自然語言告訴他 Prompt，或者指定既有的組織知識儲存點（包含 Confluence 或 OneDrive、Google Drive 等）：

![Rovo Dev Agent — 關鍵 六大開發者專用 示意圖](./image-05.webp)

### Code Planner

Code Planner能與現有的Codebase無縫整合，當收到新需求時，系統將自動分析並判斷需求影響的程式範圍及相關檔案數量。這讓產品經理可依據真實的技術資料，精確評估任務複雜度，也協助團隊制定更合理的開發時程與資源配置，優化專案管理決策流程。

### Code Review

在現代開發流程中，Pull Request Review 通常交由經驗豐富的團隊成員負責，但這中間不僅容易因人為疏漏產生遺漏，也受限於reviewer的時間安排，導致審查效率受限。Code Review Agent運用AI技術，能即時針對Pull Request進行基礎問題偵測，協助自動化把關程式品質，縮短等待人工作業的週期。不過，AI審查僅為第一道防線，最終綜合性檢閱仍需人工覆核整個Pull Request流程。

同時，為確保程式碼與需求規格一致，Code Planner可自動比對Codebase與當初需求驗收條件，主動監控是否有缺漏或過度實作，有助於進一步落實需求驅動開發，強化產品質量與交付精度。

### Feature Flag Cleaner

在產品持續上線與快速迭代的過程中，團隊往往會於生產環境程式碼內廣泛使用 Feature Flag 來控管功能開關。隨著時間推移，若未定期清理這些已經不再需要的 Feature Flag，將導致程式碼逐漸累積多餘內容，降低系統的可維護性與可讀性。

Feature Flag Cleaner 工具能協助團隊快速掃描整個代碼庫，分析並找出冗餘或可移除的功能標誌。僅需簡單操作，即可有效整理程式結構，降低技術負債，並提升後續的開發效率。這項工具不但降低維運成本，也讓產品團隊能專注於核心功能優化，確保系統穩定與清晰。

Feature Flag Cleaner 工具能協助團隊快速掃描整個代碼庫，分析並找出冗餘或可移除的功能標誌。僅需簡單操作，即可有效整理程式結構，降低技術負債，並提升後續的開發效率。這項工具不但降低維運成本，也讓產品團隊能專注於核心功能優化，確保系統穩定與清晰。Unit Test Writer

許多開發團隊採用測試驅動開發（TDD, Test Driven Development）模式，確保軟體品質與維護性。在需求確認後，可利用Unit Test Writer工具，根據需求描述直接產出對應的單元測試。團隊先完成Unit Test設計，確認測試涵蓋預期情境，再正式撰寫程式碼。這樣的流程可持續強化code coverage（程式涵蓋率），同時提高開發效率與長期可維護性。

### Deployment Summary

在實際的系統上線（Release）流程中，常常會同時併入多個功能模組。如果生產環境出現異常，傳統上需逐一排查每個功能，導致問題定位與排除效率變低。而Deployment Summary工具能完整記錄每次部署所包含的所有功能與其變更細節，大幅提升溯源效率：

- 有助於問題追蹤：當發生異常時，能精準識別哪些功能與此次Release直接相關，加速troubleshoot流程。
- 利於溝通協作：不僅支援生產環境Support人員查找變動影響，也讓產品經理能快速理解每次Release的Business impact（業務影響）。

### Pipeline Troubleshoot

在現代軟體部署流程中，CI/CD pipeline結構常常極為複雜，涉及多個階段（如staging、UAT、canary等），每個環節都可能潛藏風險或出錯點。面對如此繁瑣的流程，若僅靠人工逐步查找問題，排查成本高且效率低下。

Pipeline Troubleshoot功能，能夠即時彙總與解析整個pipeline各階段的狀態，透過 AI 判斷可能發生問題的位置（如建置失敗、測試未過、部署異常等），並針對每個異常環節提供具體修復建議。無論問題發生在哪個環節，工程團隊都能迅速定位、優化解決方案，大幅提升整體部署品質與維運效率。同時，這樣的工具也有助於跨部門溝通與知識落地，讓每個部署失敗的教訓能形成組織知識，降低重複犯錯的機率。

### Rovo Dev CLI 的技術特色

#### Atlassian 與 Anthropic 策略合作

Atlassian 與 Anthropic（知名AI公司，產品包括Claude 3.5及Claude 4）展開策略合作。值得注意的是，Atlassian並非直接使用Claude，而是基於Anthropic的大語言模型進行深度優化，推出專為開發團隊設計的Rovo Dev CLI。其中，Rovo Dev CLI 亦包含了模型上下文協定（[Model Context Protocol, MCP](https://www.anthropic.com/news/model-context-protocol)）功能，MCP 同樣來自Anthropic，強調 AI 在跨系統連結與協作的能力。

Rovo Dev CLI 自2025年6月起於 SWE（軟體工程工作評測）benchmark 獲得第一名，展現其頂尖AI輔助開發實力。至2025年7月下旬，Rovo Dev 依然穩居該評測榜首，顯示其在AI code assistant領域的領先地位。這種結合語言模型深度調整與多元整合的策略，為企業帶來更高智能、最佳化的開發與生產力工具。

![截圖於 23 July ,2025 的 SWE-bench Full 排行榜](./image-06.webp)
<em>截圖於 23 July ,2025 的 SWE-bench Full 排行榜</em>

#### Rovo Dev CLI 的五大優勢

![Rovo Dev CLI 的五大優勢，包括自然語言互動、客製化 Task、深度整合、安全性管理、使用者管理](./image-07.webp)
<em>Rovo Dev CLI 的五大優勢，包括自然語言互動、客製化 Task、深度整合、安全性管理、使用者管理</em>

1. <strong>自然語言互動</strong>：你不用再去實際這些大語言模型，在 Coding 的時候你可以不用再去怎麼講，你再去把 Code 記住，但功能記住 Code 可能還是會好一點，但你可以用自然語言的方式去跟你的程式碼去做互動，可以更快速的了解這段程式碼是在做什麼。
1. <strong>客製化 Task</strong>：你可以客製化一些 Task，這有點像是一個指令，譬如說我把一些指令去做 aggregate，我 PR review 完了通過之後直接 commit，然後或者是再去做一些相關的 release，其實可以做到這個動作。
1. <strong>深度整合</strong>：因為它一開始就有跟 Atlassian 相關的產品線去做整合，包含了 Jira、包含了 Confluence，還有它的一些 Codebase 管理工具像 Bitbucket，這個跟相較於其他的 AI 工具就沒有這個功能，你還是要去做另外的設定。
1. <strong>安全性管理</strong>：這個安全性的管理特別講就是說，如果你在用到大語言模型的時候，一般方式在導入的時候會最考慮就是權限管理，我不希望這個大語言模型權限好像就是到處都可以。他這個你在應用這個 Rovo Dev 的時候，他會一起綁定你的組織的帳號，所以你的比如說你在存取 Confluence 透過這個大語言模型去存取你的 Confluence 的時候，你一樣還是有當時你 Confluence 裡面的權限，也就是說你沒有辦法 bypass 因為你的權限是 follow 你的帳號的。
1. <strong>使用者管理</strong>：這個在企業內部在做使用者管理的時候會比較好管，因為剛剛提到就是它是 follow 你既有的管理帳號去做權限的控管跟人員的控管。

### Live Demo

#### 技術整合展示項目

Demo 過程展示 Rovo Dev CLI 與本機端 Excel 、三個 Atlassian 產品互動：

- <strong>Jira</strong>：需求管理
- <strong>Confluence</strong>：知識文件
- <strong>Bitbucket</strong>：版本控制

![Live Demo 內容](./image-08.webp)
<em>Live Demo 內容</em>

#### 環境設置與登入

- 首先進入開發目錄，使用 "acli rovodev run" 指令登入。
- 登入後可以看到使用量狀況，目前官方提供每天每個人有 2000 萬的 Token 使用量，每天台灣時間早上 8 點會 reset。目前使用的是 Claude 4 的大語言模型。

值得注意的是，Rovo Dev 在一開始剛推出來的時候其實還是不支援影像辨識的，但在一兩天前有做一個改版升級，現在目前是可以看到影像的。Leo 現場測試了一個驗證碼圖片的影像辨識功能，成功辨識出文字內容。

#### 第一階段：需求匯入

Demo 中展示了如何將 Excel 檔案中的需求（包含任務的 title、description 和 acceptance criteria）透過 Rovo Dev CLI 匯入到 Jira 中。AI 成功讀取了 Excel 內容並嘗試將「使用者基本功能登入」等需求匯入到指定的 Jira ticket（WEB-20）中。

#### 第二階段：知識整合

接下來展示如何從 Confluence 中搜尋相關的登入規範並補充到 Jira 的需求中。AI 使用 Confluence CQL（Confluence Query Language）去搜尋相關內容，找到了專案開發的示範標準需求文件，其中包含驗收要求和技術指標。然後將這些規範內容整合到原本比較簡單的需求中，讓需求變得更完整和豐富。

#### 第三階段：程式開發

Leo 展示了一個簡單的 Login 頁面檔案，然後使用自然語言指令要求 AI 修改按鈕顏色。過程中展示了 Rovo Dev CLI 的一些特色：

- <strong>多會話管理</strong>：可以同時開好幾個會話的對話，每一個會話之間會有不一樣的 context，所以 AI 會記住這些 context 內容
- <strong>會話優化</strong>：可以使用指令把之前的內容去做 summary，避免整個對話過程太長影響效率
- <strong>記憶功能</strong>：Rovo Dev 有三種記憶方式 — Personal（個人）、Project（專案）、Team（團隊），可以儲存個人的 coding style 或希望 AI 以中文回答等偏好設定

#### 第四階段：版本控制與文件同步

最後展示了如何將程式碼變更寫回 Git repository，並且將變更內容同步更新到 Confluence 中，完成整個開發流程的閉環。

### 其他重要資訊

#### 企業級安全與權限管理

針對企業用戶關心的資安問題，Leo 強調 Rovo Dev CLI 具備以下特色：

- <strong>權限綁定</strong>：  
   Rovo Dev CLI 採用嚴格的權限綁定設計，AI 的存取權限與企業帳號完全同步。每一筆 AI 操作都必須遵循使用者原本在 Jira、Confluence等Atlassian 產品上的權限設定，確保無法繞過既有資安規範與權限層級，有效防止未經授權的資料查詢與操作。
- <strong>資料保護</strong>：  
   依Atlassian官方說明，所有用戶數據在 AI 存取與傳輸過程中皆經過加密與打亂處理，確保資料傳輸過程不易被竊取、外洩或篡改，極大提升資訊安全性，滿足企業對於機密數據及個資保護的高標準。
- <strong>內建整合</strong>：  
   Rovo Dev CLI 與Atlassian 生態系（如Jira、Confluence、Bitbucket）深度整合，無需進行複雜設置，所有安全控管與資料權限皆自動繼承既有管理架構，減輕IT運維負擔，同時強化整體資安防護。

#### 版本控制整合

目前整合的版本控制系統包括：

- Bitbucket（Atlassian 自家產品）
- GitHub
- 其他如GitLab、TFS 或 Azure DevOps 可能需要另外設定

### Q&amp;A 重點整理

活動中的問答環節涵蓋了以下重點：

<strong>技術問題</strong>：

- 支援 27 種語言包含繁體中文。
- 目前使用 Claude Sonnet 4 模型，暫時無法更換 AI 來源。(分享當日的訊息）2025/8/8 公布，現在 Rovo Dev CLI 已經支援 GPT-5 (Preview)，同時，依然可選用 Claude Sonnet 4，並且享有免費 2,000 萬 Token 的計算額度（自 2025/10/7起開啟收費，有 1個月的試用期），這代表你可以在開發過程中，可以切換最適合的 AI 模型，無論是 GPT-5 的強大推理能力，還是 Claude Sonnet 4 的程式設計，都能靈活應用。
- 支援 MCP Server 協定，使用 n8n 也可以更簡單快速完成 MCP 的功能。
- 整合主流版本控制系統。
- Rovo Dev CLI 與 Claude 的技術關係，雖然確實基於 Claude 做微調，但主要針對軟體開發需求的領域解析進行專門優化，並非完整直接套用。

<strong>安全考量</strong>：

- 權限完全遵循使用者既有權限。
- 資料傳輸經過加密處理。

<strong>使用方式</strong>：

- Rovo（基礎 AI 功能）：可以確認是否已啟用：在工具頁 Jira 或 Confluence 右上角看到 Rovo Chat 按鈕，站台管理員可聯繫代理商了解啟用方式。
- Rovo Dev CLI 和 Rovo Dev Agent 透過技術文件約 10 分鐘可完成安裝。（歡迎與我們聯絡索取文件）

![Rovo Dev CLI 安裝文件](./image-09.webp)
<em>Rovo Dev CLI 安裝文件</em>

![Rovo Dev Agents 安裝文件](./image-10.webp)
<em>Rovo Dev Agents 安裝文件</em>

### 工具效益

根據 Atlassian 調查，使用 AI 工具的工程師每年可節省約 20% 的工作時間。Leo 表示：「這不僅是效率提升，更重要的是讓開發者有更多時間專注於創新和品質提升。」

本活動展示了 AI 工具如何在不改變現有工作流程的前提下，顯著提升開發效率，讓原本被分散在各種支援性任務上的時間，能夠重新投入到高價值的核心開發工作中。

### 鈦坦科技未來動態

本活動吸引了眾多軟體開發背景的參與者，其中 70% 為技術人員，60% 為現有 Atlassian 用戶。鈦坦科技也宣布將持續舉辦相關技術分享活動，包含 8 月份、9 月份、10 月、11 月都會陸續安排活動，協助企業掌握 AI 時代的開發新趨勢。

---

[\[活動報導\]-鈦坦科技實作 Atlassian Rovo Dev CLI 讓 AI 接手重複工作，如何年省 20% 開發時間](https://medium.com/titansoft-atlassian-consultant/%E6%B4%BB%E5%8B%95%E5%A0%B1%E5%B0%8E-%E9%88%A6%E5%9D%A6%E7%A7%91%E6%8A%80%E5%AF%A6%E4%BD%9C-atlassian-rovo-dev-cli-%E8%AE%93-ai-%E6%8E%A5%E6%89%8B%E9%87%8D%E8%A4%87%E5%B7%A5%E4%BD%9C-%E5%A6%82%E4%BD%95%E5%B9%B4%E7%9C%81-20-%E9%96%8B%E7%99%BC%E6%99%82%E9%96%93-9cfba2aeccac) 原文發表於 Medium。
