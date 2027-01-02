---
title: "【新功能實測】不用離開 Automation，就能建立 Rovo agent：Use agent 的 New agent 選項"
seoTitle: "Automation Inline agent 實測：在 Use agent 動作直接建立 Rovo agent"
description: "Automation 的 Use agent 動作多了 New agent 選項，可以在流程編輯器裡直接建立 Rovo agent。這篇用實際畫面走一次：建立 agent、寫提示詞、精簡工具、取名、開啟執行動作，最後在工作項目上跑出摘要留言。"
category: blog
date: 2027-01-03
cover: ./cover.webp
tags: ["Automation", "Rovo", "Rovo agent", "Jira", "新功能"]
author: "Leo Chiang"
---

想在自動化流程裡讓 AI 幫忙做事，過去有兩條路。**Use Rovo** 很快，但只看得到你用智慧值傳進去的資料。**Use agent** 功能完整，但要先有一個 agent：離開流程、到 Studio 建立、發佈，再回來選它。

原廠的 Rovo Studio Automations 團隊為此推出 **Inline agent**：在 Use agent 動作裡直接建立 agent，不用離開流程編輯器。這篇用我們站台的實際畫面，從建立到執行走一次。

先講結論：

- Use agent 的 agent 清單最上方多了 **New agent**，點下去就會建立一個 agent 並放進流程。
- 新 agent 預設帶 **8 個工具**（Jira 5 個、Confluence 3 個），可以在步驟裡直接增減。
- 新 agent 的名稱是 **Untitled**，建議馬上取一個看得懂的名字。
- 要讓 agent 新增留言、更新欄位，得打開 **Let this agent take actions**。
- 實測用一句提示詞，就讓 agent 把工作項目整理成三點摘要並新增為留言。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#三種-ai-動作怎麼選">三種 AI 動作怎麼選</a></li>
<li><a href="#步驟一加入-use-agent-動作">步驟一：加入 Use agent 動作</a></li>
<li><a href="#步驟二選-new-agent">步驟二：選 New agent</a></li>
<li><a href="#步驟三寫提示詞">步驟三：寫提示詞</a></li>
<li><a href="#步驟四檢查並精簡工具">步驟四：檢查並精簡工具</a></li>
<li><a href="#步驟五幫-agent-取名字">步驟五：幫 agent 取名字</a></li>
<li><a href="#步驟六開啟執行動作並啟用流程">步驟六：開啟執行動作並啟用流程</a></li>
<li><a href="#步驟七在工作項目上執行">步驟七：在工作項目上執行</a></li>
<li><a href="#使用前的提醒">使用前的提醒</a></li>
<li><a href="#常見問題">常見問題</a></li>
<li><a href="#結語">結語</a></li>
</ol></div>

## 三種 AI 動作怎麼選

![三種 AI 動作的選擇方式：Use Rovo、Use agent 的 New agent、Use agent 的既有 agent](./fig-01-which-ai-action.webp)
<em>原廠建議的選法：看任務需不需要工具，以及 agent 要不要重複使用。</em>

- **Use Rovo**：需要的資料都已經在智慧值裡，只想摘要、翻譯、轉換或擷取。
- **Use agent → New agent**：任務需要工具，但只用在這一條流程，或手邊沒有現成的 agent。
- **Use agent → 既有 agent**：已經有調校好的 agent，想在多條流程、Chat 與團隊之間重複使用。

原廠舉的幾個適合 New agent 的例子：

- 摘要或翻譯工作項目的描述，並新增為留言
- 替新的工作項目分類並加上標籤
- 對每一張新的工作項目套用既有的 skill

## 步驟一：加入 Use agent 動作

在 Studio、Jira 或 Confluence 的 Automation 都可以操作。這次用 Jira 空間的 Automation 示範：

1. 開啟或建立一條流程，設定好觸發條件。
2. 新增一個 **Action**。
3. 在最上方的 **Rovo AI** 區塊選 **Use agent**。

![Add an action 面板最上方的 Rovo AI 區塊，列出 Use agent、Use Rovo、Use Rovo to Classify](./shot-01-rovo-ai-actions.webp)
<em>Rovo AI 區塊有三個動作，這次要用的是第一個 Use agent。</em>

第一次使用時，畫面會要求先把 Atlassian Automation 連到 Rovo。按 **Connect** 完成授權後才會出現 agent 清單。

![Use agent 步驟第一次使用時出現的 Connect 按鈕，下方說明只有你能編輯使用這個連線的步驟](./shot-02-connect-rovo.webp)
<em>連線是跟著個人的：用了這個連線的步驟只有你能編輯，其他人要編輯得用自己的連線。</em>

## 步驟二：選 New agent

連線完成後，agent 清單的最上方就是 **New agent**。

![Use agent 的 agent 清單，最上方是 New agent 卡片，下方是既有的 agent](./shot-03-new-agent-option.webp)
<em>New agent 排在所有既有 agent 的前面。</em>

點下去後，系統會開始建立 agent，畫面依序顯示「Creating your agent…」與「Saving and adding to your flow…」。實測大約等了不到一分鐘。

![點選 New agent 後，Agent 欄位顯示 Creating your agent 的進度](./shot-04-creating-agent.webp)
<em>建立期間可以按右側的紅色方塊中止。</em>

建立完成後，這個 agent 已經放進步驟裡，幾件事先知道：

- **名稱是 Untitled**，建立者是你。
- **已經有一份預設指示**，要求 agent 只做流程提示詞交代的事、只處理觸發的那一筆資料。
- **預設帶 8 個工具**，步驟四會來檢查。
- 依原廠說明，新 agent 預設為**私人**，不會出現在其他人的 agent 清單。

## 步驟三：寫提示詞

在 **Prompt** 用白話寫出這一步要 agent 做什麼。這次的提示詞是：

<blockquote>用繁體中文把這張工作項目的內容整理成三點摘要，並把摘要新增為這張工作項目的留言。</blockquote>

![Use agent 步驟面板，Agent 欄位顯示 Untitled，下方的 Prompt 欄位已填入提示詞](./shot-05-prompt.webp)
<em>Prompt 是必填欄位，下方的按鈕可以插入 skill 與智慧值。</em>

## 步驟四：檢查並精簡工具

把步驟面板往下捲到 **Tools and connections**，展開就能看到預設工具。

![Tools and connections 區塊展開後，Jira 有 5 個工具、Confluence 有 3 個工具](./shot-06-default-tools.webp)
<em>預設的 Jira 工具：更新工作項目、更新標籤、更新欄位、新增留言、建立工作項目。</em>

<table>
<thead><tr><th style="white-space:nowrap">產品</th><th>預設工具</th></tr></thead>
<tbody>
<tr><td style="white-space:nowrap">Jira</td><td>Update work items、Update labels、Update field、Comment on work item、Create Jira issues with advanced configuration</td></tr>
<tr><td style="white-space:nowrap">Confluence</td><td>Create label、Create content、Edit content</td></tr>
</tbody>
</table>

這些工具幾乎都會建立或修改資料。原廠的建議是**把用不到的移除**，特別是會建立、編輯或刪除的工具。

要增減工具，按 Tools and connections 右側的 **＋**，會開啟 Add tools 視窗：

1. 左側選 **Added to this agent**，列出目前已加入的工具。
2. 點一下卡片取消勾選，就是移除。
3. 要加新工具，從左側的產品分類挑選。
4. 按 **Add** 儲存。

![Add tools 視窗的 Added to this agent 分頁，只保留 Comment on work item 一個工具](./shot-07-add-tools.webp)
<em>這次的任務只需要新增留言，所以只留下 Comment on work item。</em>

增減工具都從這顆 ＋ 進去，在流程編輯器裡就能完成，不用到 Studio。

## 步驟五：幫 agent 取名字

新 agent 叫 Untitled，多建幾個之後會分不清楚。建議建立後就改名：

1. 先確認流程已經儲存（右上角顯示 Saved）。
2. 在步驟面板的 Agent 欄位按 **⋯**，選 **Edit agent**，會在 Studio 開啟這個 agent。
3. 按 **Edit**，直接點名稱修改。
4. 按 **Publish** 發佈。
5. 回到流程編輯器，**重新整理頁面**，步驟上就會顯示新名稱。

![Studio 裡改名後的 agent 詳細頁，名稱為工作項目摘要助手，狀態 Live，工具只有 Comment on work item](./shot-08-studio-rename.webp)
<em>在 Studio 也能看到這個 agent 的工具、知識來源與預設指示。</em>

![重新整理後，流程編輯器的 Agent 欄位顯示新名稱工作項目摘要助手](./shot-08b-named-agent.webp)
<em>重新整理後，步驟面板顯示新的名稱，提示詞維持不變。</em>

⋯ 選單裡還有 Switch agent、Chat with agent、View agent profile 與 Duplicate agent。之後如果覺得這個 agent 值得重複使用，同樣從 Edit agent 進 Studio 繼續調整。

## 步驟六：開啟執行動作並啟用流程

回到步驟面板往下捲，打開 **Let this agent take actions**。這個開關預設是關閉的，說明文字寫的是：允許 agent 使用會建立、編輯或刪除的工具。這次要新增留言，所以需要打開。

![Let this agent take actions 開關已開啟，下方顯示 agent 會使用誰的權限，以及 Jira 只剩 1 個工具](./shot-09-take-actions.webp)
<em>開關下方會提醒：agent 執行時使用的是你的權限。</em>

按 **Next** 完成步驟，再按右上角的 **Enable** 啟用流程。

## 步驟七：在工作項目上執行

這次的觸發條件用的是 **Manual trigger from work item**，方便在指定的工作項目上測試。打開工作項目，在右側的 **Automation** 區塊點流程名稱就會執行。

![工作項目右側的 Automation 區塊，列出可以手動執行的流程](./shot-10-run-from-work-item.webp)
<em>測試用的工作項目：一張描述了問題、重現步驟與期望結果的 Bug。</em>

回到 Automation 的 **Audit log**，這次執行的狀態是 Success，總共花了約 8 秒。展開後可以看到 agent 回應成功，並呼叫了 Comment on work item。

![Audit log 展開這次執行，Use agent 步驟顯示已成功回應指示，並執行 Comment on work item](./shot-11-audit-log.webp)
<em>agent 的回應不如預期時，可以按 Debug agent response 查看。</em>

工作項目上多了一則留言，署名是 agent 的名稱，內容是三點摘要：

![工作項目的留言區，工作項目摘要助手新增了一則三點摘要的留言](./shot-12-agent-comment.webp)
<em>摘要對應了原本描述裡的問題、觀察與期望結果。</em>

## 使用前的提醒

- **先在測試用的工作項目上試**：確認結果符合預期，再啟用正式的流程。
- **工具只留需要的**：預設工具幾乎都能改資料，任務用不到的就移除。
- **留意是用誰的權限**：agent 會以你的權限執行。原廠的安全建議之一是改用 agent 帳號。
- **流程的提示詞要寫清楚範圍**：預設指示會要求 agent 只處理觸發的那一筆，提示詞也照這個原則寫。
- **AI 的結果要檢查**：步驟面板下方也標示了「Uses AI. Verify results.」。
- **後續步驟可以接 agent 的回應**：用智慧值 <code>{{agentResponse}}</code> 引用。
- **功能是分批開放**：如果還沒看到 New agent，可能是還沒輪到你的站台。

## 常見問題

<details class="steps"><summary>Inline agent 和在 Studio 建立的 agent 有什麼不同？</summary>

建立的地方不同，建出來的都是 Rovo agent。Inline agent 是在流程編輯器裡直接建立，適合只用在這一條流程的任務；之後一樣可以到 Studio 編輯、改名與發佈。

</details>

<details class="steps"><summary>New agent 建立後，其他人看得到嗎？</summary>

依原廠說明，新 agent 預設是私人的，不會出現在其他人的 agent 清單。如果要讓團隊共用，可以到 Studio 調整。

</details>

<details class="steps"><summary>預設會帶哪些工具？可以移除嗎？</summary>

實測預設帶 8 個工具：Jira 5 個、Confluence 3 個。按 Tools and connections 右側的 ＋ 開啟 Add tools 視窗，在 Added to this agent 分頁取消勾選就能移除。

</details>

<details class="steps"><summary>為什麼 agent 沒有新增留言或更新欄位？</summary>

先檢查兩件事：步驟裡的 Let this agent take actions 有沒有打開，以及對應的工具有沒有留在 agent 上。再到 Audit log 展開該次執行，用 Debug agent response 看 agent 的回應。

</details>

<details class="steps"><summary>什麼時候該用 Use Rovo，什麼時候用 New agent？</summary>

資料都在智慧值裡、只需要摘要或轉換文字，用 Use Rovo。需要查資料、更新欄位或新增留言這類動作，用 Use agent 的 New agent。

</details>

<details class="steps"><summary>agent 改名後，流程裡為什麼還是顯示 Untitled？</summary>

在 Studio 改名並發佈之後，回到流程編輯器重新整理頁面，再點開步驟就會顯示新名稱。

</details>

## 結語

Inline agent 補上的是「只想讓 AI 做一件小事」的情境。過去得先到 Studio 建好 agent 再回來選，現在一個步驟裡就能完成建立、挑工具與寫提示詞。

建議從一個小任務開始，例如替新的工作項目加摘要或標籤。建好之後記得做三件事：**取名字、移除用不到的工具、先在測試工作項目上跑一次**。等這個 agent 用順了、值得重複使用，再到 Studio 把它調校成團隊共用的 agent。

## 需要協助嗎

想評估哪些流程適合加入 Rovo agent，或需要規劃 agent 的權限與工具範圍，歡迎與我們聯絡。

<p><a class="btn btn--primary" href="/contact/" data-track="聯絡鈦坦科技（Automation Inline agent）">聯絡鈦坦科技</a></p>

## 延伸閱讀

- <a href="../automation-rovo-agent-external-triggers/" data-track="延伸閱讀：18 個新觸發條件">【新功能整理】18 個新觸發條件：用 Google Drive、Salesforce、Teams、GitHub 的事件啟動 Rovo agent 與 Automation</a>
- <a href="../jira-automation-draft-flows/" data-track="延伸閱讀：Automation 草稿">【搶先體驗】Jira Automation 草稿（Draft flows）：規則改到一半先存著，按下 Enable 才上線</a>
- <a href="/news/use-rovo-automation-ga-rovo-credits/" data-track="延伸閱讀：Use Rovo 正式 GA">自動化流程的 Use Rovo 動作 2027 年 2 月 1 日正式 GA：每次成功執行扣 10 個 Rovo credits</a>
- <a href="../rovo-credits-pay-as-you-go-settings/" data-track="延伸閱讀：Rovo credits 設定">【操作指南】Rovo credits 超額使用設定：關閉超額使用、設定每月上限與查看用量</a>

## 參考資料

- Atlassian Community：Announcing: Inline agent creation in Automations（Ben Costello，Rovo Studio Automations Team）
- 原廠的 Inline agent 示範影片（Ben Costello）

畫面與選項名稱可能隨原廠更新而調整，實際可用功能依方案而異。
