---
title: "[實務指南] Rovo agent: from zero to hero，在公司內辦一場 Rovo agent 工作坊的完整教材"
seoTitle: "Rovo agent 工作坊教材：from zero to hero"
description: "想讓團隊開始用 Rovo agent，最快的方法是辦一場半天的工作坊。這套教材包含行前清單、可下載的投影簡報、3.5 小時流程表、八個步驟的主持人提示、架構圖與 Rovo Studio 截圖，參加者最後帶走可貼進 Studio 的 agent 藍圖。"
category: blog
date: 2026-12-18
cover: ./cover.webp
tags: ["Rovo", "AI", "AI Agent", "工作坊", "Jira 管理員"]
author: "Leo Chiang"
---

Rovo agent 是在 Jira、Confluence 和 Slack 裡替團隊做事的 AI 隊友。很多團隊已經有 Rovo，卻不知道第一個 agent 要從哪裡開始。讓大家開始動手最快的方法，是在公司內辦一場半天的工作坊：每個小組帶一件重複的工作進來，離開時帶走一份可以直接建立 agent 的藍圖。

我們把這場工作坊整理成一頁互動教材，名稱是「Rovo agent: from zero to hero」。主辦人照著準備，參加者照著填寫，當天投影用的簡報也已經做好，填寫公司信箱就能索取。

<p><a class="btn btn--primary" href="/ai/rovo-agent-workshop/">打開工作坊教材</a></p>

## 教材裡有什麼

- 給主辦人的準備說明：適合的對象、建議人數、需要的角色，以及活動前、當天、活動後各要做什麼
- 一張 3.5 小時的建議流程表，每個步驟都標了建議時間
- 一份當天投影用的簡報 PDF（78 頁），每一頁都標了預估時間，<a href="https://titansoftjira.atlassian.net/servicedesk/customer/portal/235/group/237/create/464?summary=Rovo%20agent%20%E5%B7%A5%E4%BD%9C%E5%9D%8A%E7%B0%A1%E5%A0%B1" target="_blank" rel="noopener" data-download-form="Rovo agent 工作坊簡報" data-track="索取工作坊簡報 PDF（工作坊教材文章）">填寫公司信箱即可索取</a>
- 八個步驟，每一步都有主持人提示、一張架構圖、Rovo Studio 的實際截圖，以及現場練習的欄位
- 三個可以一鍵載入的完成範例：客戶回饋分析、IT 服務台、品牌規範審查
- 填完之後自動產生的三份成果：Rovo Studio 提示詞、完整設計規格、Evaluation 測試集 CSV

![Rovo Studio 首頁：在輸入框描述需求，Studio 會提出計畫](./home.webp)
<em>Rovo Studio 首頁：在輸入框描述需求，Studio 會提出計畫</em>

## 先認識 agent 的四個組成

每個 Rovo agent 由四個部分組成，工作坊就是依序把它們填滿：

- Instructions：agent 做什麼
- Tools 與 Skills：agent 怎麼做
- Surfaces：agent 出現在哪裡
- Triggers：agent 何時啟動

![Agent 編輯頁：上方是 Triggers、Skills、Tools、Knowledge，下方是 Instructions](./editor.webp)
<em>Agent 編輯頁：上方是 Triggers、Skills、Tools、Knowledge，下方是 Instructions</em>

## 工作坊的八個步驟

1. 選一個值得做的題目：從團隊重複在做、已經有固定做法的工作開始
2. 定義目標：做什麼、多久做一次、在哪裡運作
3. Instructions：寫下 agent 的工作，情境多的時候拆成 sub-agents
4. Tools 與 Skills：決定 agent 能用哪些工具
5. Surfaces：讓 agent 出現在團隊工作的地方
6. Triggers：決定 agent 由人、由事件或依排程啟動
7. 測試與評估：用 evaluation 一次跑完一組測試案例
8. 上線與治理：版本、權限與試點計畫

前四個步驟完成設計，後四個步驟處理上線。時間不夠的團隊可以拆成兩場舉辦。

![Evaluation 頁：建立測試資料集，再執行評估](./evals.webp)
<em>Evaluation 頁：建立測試資料集，再執行評估</em>

## 主辦人要準備什麼

活動前一週最重要的是三件事：

- 確認每位參加者都能開啟 Rovo Studio
- 準備一個測試用的專案或空間，練習時不影響正式資料
- 請每個人帶一件「每週都在重複做」的工作來

當天由主持人帶流程，Rovo 管理員在場協助排除權限問題。參加者不需要會寫程式，Rovo Studio 用自然語言描述需求就能建立 agent。

## 工作坊之後

工作坊結束時，各組手上是藍圖，還不是上線的 agent。建議在一週內把提示詞貼進 Rovo Studio 建立 agent 並開始試點，兩週後回顧使用數據與對話紀錄。

自動執行的 agent 會消耗用量，推廣之前可以先看這兩篇：[Automation 計費新制解析](/blog/automation-step-billing/)與[Rovo credits 計費規則與預算試算](/blog/rovo-credits-mcp-billing/)。

## 開始準備

完整的流程表、每個步驟的架構圖與截圖，以及現場練習的表單，都在教材頁裡：

<p><a class="btn btn--primary" href="/ai/rovo-agent-workshop/">打開「Rovo agent: from zero to hero」工作坊教材</a></p>

需要有人協助規劃或擔任主持人，也歡迎與鈦坦科技聯絡。

> 截圖為 2026 年 12 月的 Rovo Studio 介面。Skills 等功能目前標示為 Beta，agent 自主動作屬於開發中或 early access 功能，實際以 Atlassian 官方公告為準。
