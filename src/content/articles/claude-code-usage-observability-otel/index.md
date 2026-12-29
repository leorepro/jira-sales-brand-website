---
title: "AI 跑得太快了嗎？用可觀測性找出 Claude Code 看不見的用量"
seoTitle: "Claude Code 用量可觀測性：OpenTelemetry 儀表板與五個省 token 工具實測"
description: "團隊的 Claude Code 在下午用完 5 小時額度，卻沒有人知道是誰、做了什麼用掉的。鈦坦科技用 Claude Code 內建的 OpenTelemetry 建立部門儀表板，再依觀測結果實測 TWG CLI、claude-context、graphify、caveman 與 ponytail 五個工具，整理出哪些值得導入。"
category: blog
date: 2026-12-30
cover: ./cover.webp
tags: ["AI", "Claude", "可觀測性"]
author: "新加坡商鈦坦科技"
---

某天下午，團隊開發到一半，Claude Code 突然碰到 5 小時的 rate limit，所有人的工作同時停下來。當時沒有任何用量紀錄，沒有人知道額度是誰用掉的，也不知道是什麼操作用掉的。

這篇文章整理自鈦坦科技 Tech Days '26 的分享「AI 跑得太快了嗎？透過可觀測性實現持續優化」，講者是 Esther。內容分成兩部分：先用 Claude Code 內建的 OpenTelemetry 把整個部門的 AI 用量收進同一個儀表板，再依儀表板上看到的現象，實測五個社群常見的省 token 工具，決定哪些值得導入。

完整影片可以在鈦坦科技的 YouTube 頻道觀看：[【鈦坦人開講】AI 跑得太快了嗎？透過可觀測性實現持續優化](https://www.youtube.com/watch?v=pX_6g9dRP6c)。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#問題正式環境全部有監控ai-用量卻完全看不到">問題：正式環境全部有監控，AI 用量卻完全看不到</a></li>
<li><a href="#做法claude-code-內建的-opentelemetry">做法：Claude Code 內建的 OpenTelemetry</a></li>
<li><a href="#第一個發現用量集中在-jira-與-confluence-的長時間操作">第一個發現：用量集中在 Jira 與 Confluence 的長時間操作</a></li>
<li><a href="#換完之後成本還是很高input-與-output-分開看">換完之後成本還是很高：input 與 output 分開看</a></li>
<li><a href="#input-面讓-agent-不必讀整個檔案">input 面：讓 agent 不必讀整個檔案</a></li>
<li><a href="#output-面少說一點少寫一點">output 面：少說一點、少寫一點</a></li>
<li><a href="#五個工具的實測結論">五個工具的實測結論</a></li>
<li><a href="#結語工具會一直換回饋循環不會變">結語：工具會一直換，回饋循環不會變</a></li>
</ol></div>

## 問題：正式環境全部有監控，AI 用量卻完全看不到

額度用完的那個下午，團隊發現自己回答不出幾個基本問題：為什麼這麼快用完、用量為什麼這麼高、誰做了什麼、要怎麼用得更有效率。整個部門沒有人知道大家實際上是怎麼使用 AI 的。

換個角度看，正式環境的流量百分之百有監控，有 monitor、dashboard 和 alert；AI 的使用卻完全沒有。要補上這一塊，得先回答三個問題：

1. 怎麼拿到需要的 metrics？
2. AI 的使用紀錄停留在每個人的電腦上，怎麼拿到每個人的資料？
3. 怎麼知道每個 session 裡發生了什麼事？

![正式環境流量 100% 有監控，AI 用量 0%；要先回答的三個問題](./fig-01-monitor-ai-usage.webp)

## 做法：Claude Code 內建的 OpenTelemetry

這三個問題，Claude Code 本身就有答案：

- **Metrics：** 依類型（input、output、cache）區分的 token 用量、成本、session 數與程式碼行數。
- **每個人：** 每筆 metric 都可以帶自訂的 attribute，加上 `user` 與 `department` 就能分辨是誰。
- **每個 session：** 每次 prompt、API 呼叫（token、成本、模型、耗時）與工具決策都有事件，並以 `session.id` 標記。

![Claude Code 內建的 OTel 對應三個問題：metrics、每個人、每個 session](./fig-02-otel-three-answers.webp)

重點是不需要改任何程式碼，只要設定幾個環境變數。講者先在自己的電腦上搭配 VictoriaMetrics 驗證，確認這些 metrics 以目前的需求來說夠用，再往整個部門推廣。

### 從一台電腦推到整個部門

推廣時做了兩件事：

- **資料集中在一個地方：** 在辦公室的 Kubernetes 上架一個 OTel Collector 接收所有成員的資料，整個部門的用量都能在同一個 Grafana 儀表板上看到。
- **打包成 plugin：** 把設定包成一個 Claude Code plugin，安裝後執行它的 setup skill 就完成，不需要每個人自己找設定、手動編輯。plugin 另外補上內建 exporter 沒有送出的 rate limit 額度指標。

<details class="steps">
<summary>每位成員設定檔中的環境變數</summary>

以下是 plugin 幫每位成員寫入 Claude Code 設定的內容，endpoint、部門與使用者請換成自己的值：

```json
"env": {
  "CLAUDE_CODE_ENABLE_TELEMETRY": "1",
  "OTEL_EXPORTER_OTLP_ENDPOINT": "http://<你的 OTel Collector 位址>",
  "OTEL_EXPORTER_OTLP_PROTOCOL": "http/protobuf",
  "OTEL_LOGS_EXPORTER": "otlp",
  "OTEL_LOG_TOOL_DETAILS": "1",
  "OTEL_METRICS_EXPORTER": "otlp",
  "OTEL_METRIC_EXPORT_INTERVAL": "10000",
  "OTEL_RESOURCE_ATTRIBUTES": "department=<部門>,user=<使用者>"
}
```

- 資料送到共用的 OTel Collector。
- 每個人的身分來自 `OTEL_RESOURCE_ATTRIBUTES` 的 `department` 與 `user`。
- `OTEL_METRIC_EXPORT_INTERVAL` 設為 10000，代表每 10 秒送出一次 metrics（預設為 60 秒）。

</details>

![部門儀表板：session 數、使用者數、總成本、token 用量、rate limit 額度，以及依使用者區分的成本與 token](./fig-03-department-dashboard.webp)

## 第一個發現：用量集中在 Jira 與 Confluence 的長時間操作

儀表板上線沒多久，某天下午又快碰到 rate limit。這次不再一無所知：從儀表板可以看到，成本最高的 session 來自一位在同一個 session 裡長時間操作 Jira 與 Confluence 的成員。團隊的 MCP 工具用量中，有 82% 用在 Jira 與 Confluence 的操作，其中 Jira 占 67%（建立、轉換狀態、讀取、編輯），Confluence 占 15%（讀取與更新頁面），可見這是團隊最常交給 AI 處理的工作。

![儀表板上的第一個發現：成本最高的 session 與各 MCP 工具的用量占比](./fig-04-atlassian-mcp-finding.webp)

這位成員做的事情並不複雜，就是編輯文件、讀取資料做分析。用量高的原因不在工具本身，而在長對話的計費方式。

### 原因：每一輪都要把整段對話重送一次

模型本身不會記住任何東西，所以每一輪都要把到目前為止的整段對話重新送出。以「先改 A 段落的一行，再改 B 段落的一行」為例：

- **整頁內容放進對話：** 透過 Atlassian MCP 讀寫頁面時，內容是整頁進入對話。改 A 段落讀一次、寫一次，改 B 段落再讀一次、再寫一次，幾輪之後對話裡會留著好幾份完整的頁面。這種方式適合單次的查詢與更新；在同一個 session 反覆編輯同一頁時，累積的內容就會變多。
- **頁面存成本機檔案：** TWG CLI（Teamwork Graph CLI）把頁面內容存成本機檔案，要編輯哪個區塊，就只讀取那個區塊，適合長時間、反覆編輯的工作。

進入對話的內容，之後每一輪都會再計費一次。快取可以讓重送的 input 便宜許多（約為原價的 10%），但每一輪還是會算，成本會一直累積。

![同一個任務的五輪對話：整頁內容進入對話，與只讀取需要的區塊，兩種方式的差異](./fig-05-mcp-vs-twg-turns.webp)

### 工具一：長時間編輯改用 TWG CLI（推薦）

Atlassian MCP 與 TWG CLI 都是 Atlassian 提供的工具，兩者都能做 Jira 的搜尋、讀取、建立、編輯、轉換狀態與留言，以及 Confluence 的搜尋、讀取、建立與更新頁面。TWG CLI 另外提供兩個做法：把頁面內容存成本機檔案，以及只編輯單一區塊。

講者做了一個長 session 的實驗：在同一個頁面編輯五次，再問三個 Jira 問題。

- **output：** 減少 91%，因為不再整頁重寫。
- **後續提問的 input：** 減少 73%，因為頁面內容沒有跟著對話一起送。
- **整個 session 的成本：** 從 3.41 美元降到 0.76 美元。

![Atlassian MCP 與 TWG CLI 的功能對照，以及長 session 實驗的結果](./fig-06-twg-experiment.webp)

依據這個實驗，部門在這類長時間編輯的工作上改用 TWG CLI，並列入團隊的標準設定。使用時建議把常用指令先寫進 `CLAUDE.md`，讓 agent 一開始就知道怎麼用。

TWG CLI 的安裝與指令用法，可以參考鈦坦整理的教學網站：[twgcli.com](https://twgcli.com/)。

## 換完之後成本還是很高：input 與 output 分開看

事情沒有到此結束。換完 TWG CLI 之後回到儀表板，整體用量還是很高。原因不難理解：日常工作雖然會寫文件，但主要還是在開發。

所以接下來把帳單拆成兩面來看：

- **input tokens：** 把程式碼讀進對話。對應的工具是 claude-context（語意搜尋）與 graphify（程式碼知識圖譜）。
- **output tokens：** 回覆太囉嗦、程式寫得太多。對應的工具是 caveman（精簡回覆）與 ponytail（避免過度設計）。

![帳單的兩面：input tokens 與 output tokens，以及各自對應的工具](./fig-07-input-output-tools.webp)

## input 面：讓 agent 不必讀整個檔案

回到儀表板，有三位成員的用量明顯高於其他人。訪談之後發現，他們大部分時間都在理解既有的程式碼，問的是「這段在哪裡處理」「這個檔案在做什麼」「誰呼叫這段程式」這類問題，讀得多、寫得少。

理解舊程式碼的典型流程是 grep、讀整個檔案、再 grep。每個讀進來的檔案都會留在 session 裡：第 1 輪有 1 個檔案，到第 5 輪有 3 個，到第 20 輪已經有 8 個，而且每一輪全部重送，費用就這樣一路累積。

![讀進來的檔案會留在 session 裡，隨著對話輪數像雪球一樣越滾越大](./fig-08-files-snowball.webp)

目標因此訂為：讓 agent 更有效率地找到對的程式碼。常見的做法有兩種，一種是語意搜尋，把程式碼切成片段建立索引，依語意查詢；另一種是知識圖譜，把每個 class 與 method 變成節點，沿著呼叫關係查詢。兩者的重點都在「搜尋」：不必把整個檔案讀進來就能找到對的程式碼，累積的 input 自然變少。

![兩種找程式碼的做法：語意搜尋（claude-context）與知識圖譜（graphify）](./fig-09-two-search-approaches.webp)

### 工具二：claude-context（不推薦）

claude-context 需要先做一次前置處理：把程式碼依函式切成片段，轉成 embedding 後存進向量資料庫。之後每次提問，會先用 `search_code` 搜尋，只把相關片段放進對話。

它的預設設定會把程式碼送到 OpenAI（embedding）與 Zilliz Cloud（向量資料庫），也就是送到公司網路之外。因此講者改成在本機執行 Ollama 與 Milvus，過程中還修了三個問題。

![claude-context 的前置處理與查詢流程，以及改為本機執行的部分](./fig-10-claude-context-flow.webp)

驗證用的是日常開發會碰到的專案：一個約 1,900 個 C# 檔案、agent 從未看過的服務，問 7 個「在哪裡、怎麼做」的問題，每題跑 3 次取中位數，比較「grep 加讀檔」與「先搜尋」兩種做法。

- **input tokens：** 減少 40.9%（427 萬降到 253 萬）。
- **成本：** 減少 31.2%（3.32 美元降到 2.28 美元）。
- **7 題全部變便宜。**
- **差異大的題目（約減少 60%）：** 答案分散在很多檔案，例如錯誤碼、payload 對應。grep 得一個檔案一個檔案讀，搜尋只回傳片段。
- **差異小的題目（約減少 8%）：** 答案集中在一個明顯的位置，例如 retry、API key，grep 本來就一次找得到。

![claude-context 實驗：input tokens 減少 40.9%、成本減少 31.2%](./fig-11-claude-context-experiment.webp)

效果與官方說的「約減少 40% token」相符，但最後的結論是不推薦，原因是導入與維護成本太高。程式碼要留在本機，每台電腦都得跑 Ollama 與 Milvus；要共用的話，則需要集中的 Milvus、CI 的增量索引，以及每個 repo 的排除規則。

### 工具三：graphify（持續觀察）

graphify 是比較輕量的做法。它用 tree-sitter 解析程式碼建立知識圖譜，前置處理只要離線跑一次、約 1 分鐘，不需要 embedding 模型，也不需要向量資料庫。圖譜存在專案裡的檔案中，可以跟著程式碼一起 commit，團隊成員共同維護，下一個人不必重建。

用同一個專案、同樣 7 個問題測試：

- **input tokens：** 減少 15%（144 萬降到 123 萬）。
- **成本：** 減少 36%（1.00 美元降到 0.64 美元）。
- **7 題中有 6 題變便宜。**
- **差異大的題目（約減少 60%）：** 答案分散在很多檔案時，圖譜可以直接指到對的 symbol。
- **沒有幫助的題目（input 增加 76%）：** 答案只是 repo 裡的一行，grep 一次就找到，圖譜的輸出反而是多出來的，成本大致相同。

![graphify 實驗：input tokens 減少 15%、成本減少 36%，7 題中 6 題變便宜](./fig-12-graphify-experiment.webp)

graphify 目前的結論是持續觀察：先小範圍試用，搭配儀表板看實際效果，再決定要不要推到整個部門。

## output 面：少說一點、少寫一點

### 工具四：caveman（個人喜好）

caveman 主打讓 AI agent「少說一點、少讀一點」，官方數據是減少 65% 的 token。它有兩層：

- **Skill：** 跟著請求一起送出，模型依照規則回覆得比較短，減少的是 output。
- **本機 proxy：** Claude Code 送出的整段對話先經過本機的 proxy 壓縮再送出，減少的是 input。

![caveman 的兩層架構：skill 縮短回覆，本機 proxy 壓縮送出的請求](./fig-13-caveman-flow.webp)

官方數據很好看，但適不適合自己的專案要另外驗證。測試用的是真實的日常開發工作，而不是 benchmark：從工作項目中挑出搜尋、除錯、編輯、說明等短任務，加上一個涵蓋整個專案的長任務，在兩個實際維護的專案上執行，比較四種設定。

| 設定 | 短任務（8 個，各跑 1 次） | 長任務（3 次取中位數） |
|---|---|---|
| ① 什麼都不裝 | 8.99 美元（對照組） | 5.23 美元（對照組） |
| ② 只裝 caveman skill | −9%（8.14 美元） | +9%（5.68 美元） |
| ③ 完整安裝（共 20 個 skill） | −17%（7.42 美元） | −18%（4.29 美元） |
| ④ skill 加本機 proxy | −28%（6.44 美元） | −19%（4.22 美元） |

![caveman 四種設定在短任務與長任務上的成本比較](./fig-14-caveman-results.webp)

幾個觀察：

- 團隊實際的 session 平均約 285 萬 token，屬於長任務的範圍，所以長任務的結果比較有參考價值。
- 只裝 caveman skill 時，長任務的成本是 +9%，落在對照組本身的波動範圍內，等於沒有省到。
- 本機 proxy 的壓縮量只有 0.1%（1,714 萬 token 進、1,712 萬 token 出），幾乎原封不動。這不代表它沒有在壓縮，比較可能是日常開發的內容不符合它的壓縮規則。
- 完整安裝在長任務上少了 18%，來自另外 19 個 skill，三次執行都低於對照組，但原因還沒有被證實。
- 短任務每個只跑一次，差異也在誤差範圍內。
- 四種設定下，回答品質都維持住。

結論是在這次的測試中沒有看到省錢效果，但它還是有好處：回覆精簡直接，閱讀起來比較不累。要不要裝可以當成個人喜好，喜歡這種風格的人可以只開 skill 試試看。

另外要留意幾個風險：一次安裝會裝進 20 個 skill，其中 6 個會改變 agent 的工作方式；proxy 會持有使用者的憑證，並以明文儲存請求；proxy 一旦停止，所有 session 都會連線失敗。

### 工具五：ponytail（推薦）

AI 常見的狀況是：只要一個小東西，它卻做了一個大東西。例如只是要一個日期選擇器，它會安裝套件、寫一個 wrapper 元件、加上樣式，再開始討論時區。

ponytail 處理的就是這種過度設計。它本身只是一段 prompt，沒有執行檔、沒有 proxy，也不會攔截 API 流量，隨時可以關掉。它要求 AI 做「能動的最少量」，但偷懶的是解法，不是理解：會先讀懂程式碼才挑最短的做法，驗證、資料遺失處理、資安與無障礙也不會被跳過。

它的運作方式是依序問七個問題，在第一個答案為「是」的地方停下來：

1. **這個功能需要存在嗎？** 不需要就跳過。不存在的程式碼不會有 bug。
2. **codebase 裡已經有了嗎？** 有就重複使用，它已經在正式環境運作一陣子了。
3. **標準函式庫有嗎？** 有就用，全世界都測試過。
4. **平台原生功能有嗎？** 有就用，瀏覽器或資料庫已經處理好各種邊界狀況。
5. **專案已安裝的套件有嗎？** 有就用，不必再加新的相依套件。
6. **一行可以完成嗎？** 可以就寫一行，出錯的機會比較少。
7. **以上都沒有，才寫最少量的程式碼。** 這些程式碼之後都要自己測試與維護。

以「在網頁表單加一個日期選擇器」為例：功能需要存在；codebase 裡沒有；標準函式庫沒有；瀏覽器有，於是在第四題停下來，用 `<input type="date">` 完成，後面三題完全不必問。

![ponytail 的七個問題，以及日期選擇器的走查範例](./fig-15-ponytail-ladder.webp)

寫得少為什麼會省錢，有三個原因：

- **output 變少：** AI 寫的每個字都要算錢，而且 output 的單價比 input 高。
- **來回次數變少：** 不必安裝套件、建立額外的檔案，工具呼叫與對話輪數都減少。
- **每一輪重讀的內容變少：** 產出的程式碼變小，之後每一輪重送的內容也變小，省下的效果會持續累積，不是只省一次。

ponytail 的數字來自工具作者自己的 benchmark，不是鈦坦的實測：程式碼行數減少 54%、成本減少 20%、時間減少 27%，安全相關的處理全部保留。在除錯與說明這類任務上，可以省的空間不大。

導入前有一件事要先做：整理專案。第二個問題「codebase 裡已經有了嗎？有就重複使用」會放大專案現有的狀態。專案乾淨時，它會找到既有的 helper、沿用原本的風格，新舊程式碼保持一致；專案雜亂時，它會沿用不好的寫法，再疊上一層 `if / else`。

![ponytail 的數據與結論：乾淨的專案與雜亂的專案會得到不同的結果](./fig-16-ponytail-verdict.webp)

結論是推薦導入，但要先清掉最嚴重的問題區塊，並用自己的儀表板追蹤成本。

## 五個工具的實測結論

| 工具 | 解決的問題 | 減少的 token | 實測數據 | 結論 |
|---|---|---|---|---|
| TWG CLI | 長 session 中整頁內容反覆進入對話 | output 與 input（長 session） | 長 session：output −91%、input −22%，3.41 → 0.76 美元 | 推薦 |
| claude-context | grep 加讀整個檔案 | input | token −40.9%、成本 −31.2%；第二個 repo 為 −8.4%（負擔重、不穩定） | 不推薦 |
| graphify | grep 加讀整個檔案 | input | 成本 −36%；執行負擔輕 | 持續觀察 |
| caveman | 回覆太囉嗦 | output（skill）、input（proxy） | 只裝 skill +9%（誤差範圍）、proxy 0.1%、其他 skill −18%（原因未證實） | 個人喜好 |
| ponytail | 過度設計 | output，以及之後的 input | 工具作者的數據：成本 −20%（非鈦坦實測） | 推薦 |

![五個工具的總表：解決的問題、減少的 token、實測數據與結論](./fig-17-summary-table.webp)

整件事的脈絡是：發現成本問題，先問是 input 還是 output，答案是大部分來自每一輪重送的 input，所以解法是在每一步都選最省的操作。

## 結語：工具會一直換，回饋循環不會變

這些工具是兩三個月前驗證的，現在可能已經有更新、更好的選擇。重點不在哪個工具多好用，而在怎麼確認它適不適合自己。官方說可以減少 50% 的成本，套用到自己的工作流程是不是真的有 50%，要驗證過才知道。

整個過程其實是同一個循環不斷重複：

1. **觀測：** 誰用了多少、用在什麼地方。
2. **發現異常：** 用量突然升高，是 input 還是 output 偏多？
3. **提出假設：** 訪談使用者，挑一個工具。
4. **驗證：** 用自己的工作內容做 A/B 比較。
5. **決定：** 推薦或不推薦，再回到儀表板繼續看。

![可觀測性形成的回饋循環：觀測、發現異常、提出假設、驗證、決定](./fig-18-feedback-loop.webp)

文中的工具都來自社群，能這麼快驗證完，是因為站在這些工具的肩膀上。AI 時代還會有更多、更快的工具出現，使用之前先確認它是否適合自己的環境與流程：不要猜，要量測。站在巨人的肩膀上，也要用自己的儀表板看清楚自己站在哪裡。

如果想了解如何在團隊中導入 AI 開發工具並管理用量，可以與[新加坡商鈦坦科技聯繫](/contact/)。
