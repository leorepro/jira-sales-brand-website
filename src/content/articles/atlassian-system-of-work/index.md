---
title: "[Atlassian 協作方法論] System of Work 完整介紹：讓所有團隊對齊目標、共用知識，並與 AI 一起工作"
seoTitle: "Atlassian System of Work 是什麼？四大原則、平台架構與導入步驟"
description: "Atlassian System of Work 是讓科技與業務團隊一起工作的藍圖。本文整理原廠官方頁面、原廠部落格與《State of Teams 2025》報告：四大原則與 12 個實踐、Collections、Rovo 與 Teamwork Graph 如何支撐、原廠公布的成效，以及企業可以從哪裡開始。"
category: blog
date: 2026-12-20
cover: ./cover.webp
tags: ["System of Work", "Rovo", "Teamwork Graph", "原廠消息"]
author: "Leo Chiang"
sourceUrl: "https://www.atlassian.com/system-of-work"
---

<p style="margin: 0.25rem 0 0.6rem"><a class="btn btn--dl3d" href="https://titansoftjira.atlassian.net/servicedesk/customer/portal/235/group/237/create/464?summary=System%20of%20Work%20%E7%B0%A1%E4%BB%8B%E7%B0%A1%E5%A0%B1" target="_blank" rel="noopener" data-download-form="System of Work 簡介簡報" data-track="索取 System of Work 簡介簡報 PDF（System of Work 文章）"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>免費索取 System of Work 中文簡介簡報（PDF，15 頁，5 MB）</a></p>
<p style="margin: 0 0 2.25rem; font-size: 0.9rem; color: var(--muted)">填寫公司信箱後，下載連結會寄到您的信箱。Gmail、Yahoo 等免費信箱不會收到。</p>

多數企業並不缺工具。Jira 裡有工作單、Confluence 裡有文件、聊天群組裡有討論、試算表裡有目標，但當主管問「這個專案現在進行到哪、和公司今年的目標有什麼關係」時，往往還是要開一場會、找三個人、翻五個系統才拼得出答案。

Atlassian 在 2024 年 10 月的 Team '24 Europe 創辦人主題演講中，正式提出 System of Work，試圖回答這個問題：科技團隊與業務團隊，究竟要怎麼用同一套方式一起工作？

這篇文章整理 Atlassian 官方頁面、原廠部落格、《State of Teams 2025》報告與 Team '24 Europe 主題演講的重點，說明 System of Work 是什麼、由哪四大原則組成、如何透過 Atlassian 平台與 Rovo 落地，以及企業可以從哪裡開始。

## 一、System of Work 是什麼

Atlassian 將 System of Work 定位為一份「讓組織內所有團隊一起工作的藍圖」，而不是單一產品。重點有四個：

- **它是一套理念**：說明科技驅動型組織應該如何運作，把科技團隊與業務團隊接在一起，加快進度並放大團隊影響力。
- **它有研究基礎**：來自 Atlassian 二十多年服務企業團隊的經驗，以及內部研究單位 Teamwork Lab 對高績效團隊共同做法的研究。
- **它重新定義了「團隊」**：Atlassian 將團隊定義為「人類或 AI 隊友為了共同目標聚在一起」，AI 不再只是工具，而是團隊的一份子。
- **它的核心是三個槓桿**：讓所有團隊對齊同一組目標（Goals）、在同一個地方規劃與追蹤工作（Work）、共用同一份知識（Knowledge），最終帶來更快實現價值、更投入的團隊與更高的投資報酬。

![System of Work 原則架構：所有團隊對齊目標、規劃追蹤工作、釋放集體知識，帶來更快實現價值、更投入的團隊與更高的投資報酬](./principles.webp)
<em>System of Work 的三個槓桿與成果（圖片來源：Atlassian）</em>

## 二、為什麼需要 System of Work

Atlassian《State of Teams 2025》調查了 12,000 名知識工作者（分布在美國、英國、澳洲、印度、德國與法國）與 200 位 Fortune 1000 企業的高階主管（SVP 以上），結論是：團隊手上的資訊比以往更多，卻比以往更不清楚狀況。

![State of Teams 2025 報告封面](./state-of-teams-2025.webp)
<em>《State of Teams 2025》報告（圖片來源：Atlassian）</em>

報告裡有幾個值得主管注意的數字：

- 主管與團隊有 **25%** 的工作時間花在找資訊上，等於每週有一天多在找東西。
- Fortune 500 企業每年花在找資訊上的時間，約 **24 億**小時。
- **56%** 的工作者表示，常常只能靠問人或約會議才拿得到需要的資訊。
- 只有 **7%** 的主管有把握知道每個團隊的工作如何支撐公司最重要的目標。

原廠部落格也引用前一年的《State of Teams》報告：Fortune 500 企業每年因協作無效損失約 **250 億**工時；Atlassian 2024 年的企業主管調查則發現，只有 **13%** 的主管認為各團隊完全看得到彼此的優先順序與進度。

問題不在於工具不夠，而在於各團隊朝不同方向前進：研發看自己的看板、業務看自己的報表、管理層看另一份簡報。System of Work 要解決的，就是把這些分散的工作方式收斂成一套共同的運作模式。

## 三、四大原則

2025 年初的原廠部落格與《State of Teams 2025》報告談的都是三項原則，目前的官方頁面已加入第四項「AI 隊友」。每項原則底下，Teamwork Lab 都整理了三個可執行的實踐（Practices），並在 Team Playbook 中提供對應的 Plays。

![System of Work 四大原則：讓工作對齊目標、一起規劃與追蹤工作、釋放集體知識、發揮 AI 隊友的完整力量](./four-principles.webp)
<em>System of Work 四大原則（插圖來源：Atlassian）</em>

### 原則一：讓工作對齊目標（Align work to goals）

當工作對齊目標、而且每個目標對所有團隊都看得見，公司才會把力氣花在對的事情上。Teamwork Lab 的研究指出，目標清楚的團隊生產力高 20%；《State of Teams 2025》也發現，讓工作對齊目標的團隊，產出高品質工作的可能性高 6.4 倍、如期完成的可能性高 4.9 倍。

- 設定清楚而有企圖心的目標
- 讓目標可見
- 用目標排定工作的優先順序

報告建議每個團隊只設 3 到 5 個目標並排出優先順序，每季檢視一次；目標每月寫一次簡短進度，專案每週寫一次。

在 Atlassian 上的做法：用 **Goals** 在同一處設定與追蹤目標，看見各團隊目標如何支撐公司目標；規模更大的組織可以用 **Focus** 把目標、工作、團隊與預算對應到策略優先順序。

### 原則二：一起規劃與追蹤工作（Plan and track work, together）

當團隊對工作的「誰、做什麼、何時、怎麼做」有共同理解，組織就能推進得更快。官方數據顯示，流程清楚的團隊，更有生產力的可能性高 4.6 倍。

- 建立對計畫與目的的共識
- 講清楚要完成什麼
- 從結果學習、調整計畫

報告的建議很具體：每個專案從一份說明問題與預期影響的簡介開始，把工作拆成有負責人、有完成定義的任務，並且每兩週一起檢視一次進度。

在 Atlassian 上的做法：**Jira** 搭配 **Rovo**，可以把 Confluence 頁面與白板上的想法轉成有下一步、有負責人的計畫；Jira 也會顯示工作之間的相依性，協助團隊排序與調整時程。

### 原則三：釋放集體知識（Unleash collective knowledge）

團隊把知識記錄、分享並善用起來，每個人都能自己找到需要的答案，不必一直打斷同事。報告的說法很直接：會議無法規模化，被記錄下來、能被 AI 找到的知識才可以。

- 非同步分享資訊
- 重質不重量
- 用 AI 找出知識

在 Atlassian 上的做法：**Confluence** 作為知識中樞、**Whiteboards** 用於發想、**Loom** 錄製非同步影片更新，對跨時區與分散式團隊特別有幫助；**Rovo** 則負責跨工具搜尋與問答。

### 原則四：發揮 AI 隊友的完整力量（Realize the full power of AI teammates）

成功的團隊把 AI 嵌進團隊、鼓勵 AI 實驗，並用 Agent 打造新的做法，而不只是用 AI 自動化零碎任務。

- 用 AI 加速學習
- 成為打造者（Become a builder）
- 讓 AI 成為團隊的一份子

在 Atlassian 上的做法：**Rovo** 提供搜尋、對話與 Agent，並以 Teamwork Graph 中的組織脈絡為基礎；Rovo 只會呈現使用者本來就有權限看到的內容。

## 四、平台如何支撐：Collections、Rovo 與 Teamwork Graph

理念要能落地，需要工具與資料的支撐。Atlassian 官方頁面用一張半圓形的平台圖說明這件事：Atlassian 的 Apps、Agents 與平台，把組織的知識與 AI 驅動的工作流程集合在一起。

![Atlassian 平台與 Collections，中心為 Rovo，底座為 Atlassian Platform](./platform.webp)
<em>Atlassian 平台與 Collections（圖片來源：Atlassian）</em>

平台圖的外圈是五組 Collections：

- **Teamwork Collection**：Jira、Confluence、Loom，是所有團隊的協作基礎。
- **Strategy Collection**：Focus、Talent、Align，把公司策略連到執行。
- **Service Collection**：Jira Service Management、Customer Service Management、Assets，處理內外部服務。
- **Software Collection**：DX、Pipelines、Bitbucket 等研發工具。
- **Product**：Jira Product Discovery、Feedback，協助產品團隊決定要做什麼。

圓心是 **Rovo**，底座是 **Atlassian Platform**。原廠部落格進一步把雲端平台拆成三層：

![Atlassian Cloud Platform 三層架構：Experiences、Teamwork Graph、Enterprise Infrastructure](./cloud-platform.webp)
<em>Atlassian Cloud Platform 三層架構（依原廠部落格內容重繪）</em>

- **Experiences（體驗層）**：資料視覺化、Automation、AI 與搜尋等應用與整合，把每個人連到整個組織。
- **Teamwork Graph（資料層）**：描繪團隊、目標、工作與知識之間的關係，並可透過 Connectors 集中第三方工具的知識。這一層是 Rovo 能「懂你的組織」的關鍵，也是 AI 隊友能給出有脈絡答案的基礎。
- **Enterprise Infrastructure（企業基礎設施）**：隱私、資安、法遵、可靠度、規模與效能。

## 五、Marketplace：把系統補到剛剛好

System of Work 提供的是骨架，每家企業特有的流程、報表與整合需求，則可以透過 Atlassian Marketplace 補齊。目前 Marketplace 有超過 7,000 個 App、2,200 多家合作夥伴與 140 萬次以上的安裝。

與 System of Work 特別相關的是幾個分類：

- **Atlassian Rovo**：以 Rovo Agents 強化的 App，直接擴充 AI 隊友能做的事。
- **Agents**：收錄可以在 Jira 裡協作的 Agent。
- **Runs on Atlassian 與 Atlassian Enterprise Certified**：建構在 Forge 上、符合企業資安要求的 App。

付費 App 通常可以先免費試用，適合先在小範圍驗證，再決定是否擴大。

## 六、原廠公布的成效

Atlassian 在 System of Work 官方頁面列出三項成效數據：

- **專案成功率 75%**：讓工作流程對齊產出後，從 57% 提升到 75%。
- **工作被打斷的次數減少 35%**。
- **實現價值的速度快 40%**。

原廠部落格另引用 2024 年 TechValidate 調查，87% 的 Atlassian 客戶表示，採用 System of Work 之後工作集中在同一處、能見度更好。需要提醒的是，這些都是原廠公布的數據（TechValidate 為原廠內部委託的調查），實際導入成效仍取決於組織現況與推動方式。

## 七、主管可以怎麼開始：五個步驟

依照原廠部落格給高階主管的建議，可以整理成五個導入步驟：

1. 在全組織開通 Jira、Confluence、Loom 與 Rovo，讓每個團隊都在同一個平台上。
2. 把各團隊的工作對齊公司層級的目標。
3. 跨團隊規劃與追蹤工作，並用 Rovo 協助起草計畫。
4. 把知識沉澱到 Confluence 與 Loom，讓每個人都能取用。
5. 用 Atlassian Cloud 平台整合資料、發揮 AI 的效益，並讓團隊在策略上保持一致。

原廠提到 Riverty、Air France-KLM 與 Flo 等企業已採用 System of Work。

## 八、System of Work 的三個主要價值

- **讓所有人看見同一張地圖**：目標、工作與知識連在一起，主管不必再靠開會拼湊全貌，團隊也知道自己的工作為什麼重要。
- **把找答案的時間還給團隊**：知識被記錄下來、AI 能跨工具找到它，減少重複詢問與打斷。
- **讓 AI 真正成為隊友**：有了 Teamwork Graph 的組織脈絡，Rovo 的回答與 Agent 的行動才會貼近團隊的實際狀況。

## 九、如何得到更好的結果

- **不必一次全導入**：先挑一個原則、一個團隊試行，看到成效再擴大。
- **從現成的 Plays 開始**：Team Playbook 中的 Weekly Team Updates（不開會也能同步進度）、Page-Led Meetings（會前先寫一頁目的與預期成果）、User Manual（讓隊友知道如何與你合作）都很容易上手。
- **先整理資料，再談 AI**：目標、工作與文件放在哪、權限怎麼設，決定了 Rovo 能找到多少有用的脈絡。
- **AI 產出仍需人工審核**：Rovo 起草的計畫與內容，建議由負責人確認後再發布。

## 十、鈦坦科技為什麼認同 System of Work

新加坡商鈦坦科技本身是一家軟體開發公司，2014 年起全面導入敏捷，並以六項核心價值經營團隊：價值導向（Value Driven）、持續學習（Continuous Learning）、自發領導（Emergent Leadership）、戮力務實（Practical）、隨機應變（Adaptive）與坦率透明（Transparency）。鈦坦只代理自己正在使用、願意推薦的產品，公司內部全體同仁都使用 Confluence。

對照 System of Work 的四大原則，鈦坦的核心價值與日常做法有許多相同之處：

### 讓工作對齊目標 ↔ 價值導向、戮力務實

鈦坦用「對客戶、同仁與股東的實際影響」排定工作優先順序，並以事實與數據做決策。目標由團隊自己設定，先從小目標開始，讓失敗的成本變低。

### 一起規劃與追蹤工作 ↔ 自發領導

鈦坦把組織扁平化，以約七人的自主團隊運作。領導是一種行動，而不是職稱：看到需要就主動去做。前提是每個人都能看見工作的全貌，這也是團隊共用 Jira 規劃與追蹤的意義。

### 釋放集體知識 ↔ 坦率透明、持續學習

鈦坦主張把資訊開放給需要的人，連多數職位的薪資與升遷條件都公開；學習是工作的一部分。全員使用 Confluence，讓知識沉澱下來，新同仁也能自己找到答案。

### 發揮 AI 隊友的力量 ↔ 隨機應變、持續學習

鈦坦把變化視為常態，AI 帶來的新工作方式，是下一個要學習與實驗的領域。鈦坦為客戶提供免費的 Rovo 教育訓練，就是把這份實驗精神帶給客戶。

System of Work 強調把科技團隊與業務團隊接在一起；鈦坦推動敏捷時，也一直致力縮小業務與開發人員之間的隔閡。對鈦坦來說，System of Work 不是一套新口號，而是把公司已經在實踐的價值，用 Atlassian 的平台與研究整理成可以複製的方法。這也是鈦坦協助客戶導入 Jira、Confluence 與 Rovo 時，最想傳遞的工作方式。

## 結語

System of Work 的核心並不複雜：讓所有團隊對齊目標、在同一處規劃追蹤工作、共用知識，並讓 AI 一起參與。真正的挑戰在於組織願不願意把分散的工作方式收斂起來。Atlassian 把多年的研究整理成原則與實踐，再用 Collections、Rovo 與 Teamwork Graph 提供落地的工具，企業可以依自己的步調逐步採用。

你的團隊目前在這四大原則中，最需要先補強的是哪一項？歡迎分享你的經驗。

## 參考資料

- [Atlassian System of Work 官方頁面](https://www.atlassian.com/system-of-work)
- [Put the System of Work into Practice](https://www.atlassian.com/system-of-work/practices)
- [How executives can accelerate time to value through Atlassian's System of Work](https://www.atlassian.com/blog/work-management/how-executives-can-accelerate-time-to-value-through-atlassians-system-of-work)
- [State of Teams 2025](https://www.atlassian.com/blog/state-of-teams-2025)
- [Team '24 Europe Founder's Keynote（YouTube）](https://www.youtube.com/live/7kOCbsGumNM?t=1905s)
- [Atlassian Marketplace](https://marketplace.atlassian.com/)
