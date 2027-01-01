---
title: "【搶先體驗】Jira Automation 草稿（Draft flows）：規則改到一半先存著，按下 Enable 才上線"
seoTitle: "Jira Automation Draft flows 搶先體驗：草稿、自動儲存與 Changes not enabled"
description: "Atlassian Automation 新增草稿狀態：編輯規則時自動儲存，按下 Enable 或 Update flow 才會上線。這篇用實際畫面示範新建規則、修改已上線規則、捨棄草稿，以及使用前要知道的限制。"
category: blog
date: 2027-01-01
cover: ./cover.webp
tags: ["Jira", "Automation", "Draft flows", "新功能", "操作教學"]
author: "Leo Chiang"
---

改 Jira 自動化規則最怕兩件事：規則做到一半沒辦法存，或是改到一半，線上正在跑的規則就跟著出事。

Atlassian Automation 新增的<strong>草稿（Draft）</strong>狀態處理的就是這兩件事：編輯規則（flow）時會自動儲存，但要等你按下 **Enable** 才會正式上線。我們在自己的站台實際操作了一輪，這篇用畫面說明它怎麼運作。

先講結論：

- 新規則一建立就是草稿，沒有 trigger 和 action 也能先存起來。
- 修改後大約 10 秒自動儲存，關掉頁面再回來，內容還在。
- 已上線的規則打開時是唯讀的檢視模式，按 **Edit** 才開始修改；修改期間線上照跑舊版本。
- 改完按 **Update flow** 才會發布；還沒發布的規則，清單上會標示 **Changes not enabled**。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#草稿解決了什麼問題">草稿解決了什麼問題</a></li>
<li><a href="#一條規則的三種狀態">一條規則的三種狀態</a></li>
<li><a href="#實測一建立新規則">實測一：建立新規則</a></li>
<li><a href="#實測二修改已上線的規則">實測二：修改已上線的規則</a></li>
<li><a href="#復原與重做undo--redo">復原與重做（Undo / Redo）</a></li>
<li><a href="#適用範圍與限制">適用範圍與限制</a></li>
<li><a href="#三個主要價值">三個主要價值</a></li>
<li><a href="#常見問題">常見問題</a></li>
<li><a href="#結語">結語</a></li>
</ol></div>

## 草稿解決了什麼問題

過去的 Automation 編輯器只有兩個選擇：把規則存成「啟用」或「停用」。不管選哪一個，都得先設好至少一個觸發條件（trigger）和一個動作（action）才能存檔。要修改正在執行的規則，也得先把它停用。

有了草稿之後，「改規則」和「規則上線」分開了：

- **不怕做到一半**：不必先湊齊 trigger 和 action 才能存檔，想法可以先記下來。
- **不怕改壞線上規則**：已上線的規則進入編輯後，舊版本會繼續執行，直到你發布新版本。
- **不怕忘記存**：修改後大約 10 秒自動儲存。
- **一眼看出狀態**：清單和標題列會標示 Draft 或 Changes not enabled，不用猜哪些修改已經生效。

![原廠公告中的功能示意：Draft 標籤、自動儲存、Changes not enabled 與檢視模式](./shot-00-official.webp)
<em>原廠公告中的功能示意。上：新規則的 Draft 狀態與自動儲存；下：已上線規則有未啟用的變更，處於檢視模式。</em>

## 一條規則的三種狀態

![一條規則的三種狀態：Draft、Enabled、Changes not enabled](./fig-01-three-states.webp)
<em>新規則從草稿開始，按 Enable 上線；之後每次修改都先存成草稿，按 Update flow 才發布。</em>

畫面上的標籤會直接告訴你規則在哪個狀態：

| 畫面上看到的 | 意思 | 會不會執行 |
|---|---|---|
| **Draft**（草稿） | 新規則，還沒啟用過 | 不會 |
| **Saving… / Saved** | 草稿正在儲存或已存檔 | 不會 |
| **Changes not enabled**（變更尚未啟用） | 已上線，但有修改還在草稿裡 | 會，跑舊版本 |
| **Enabled**（已啟用） | 規則正式上線 | 會 |

要特別留意的是 **Saved**：它代表「草稿已存檔」，不代表「規則已上線」。

## 實測一：建立新規則

### 步驟 1：新規則一建立就是草稿

從 **Create flow › Create from scratch** 建立規則，標題旁會出現 **Draft** 標籤。這時還沒加 trigger，**Enable** 按鈕是灰色的，但規則已經被建立並存下來。

![新建規則：標題旁顯示 Draft，尚未加入 trigger，Enable 按鈕為灰色](./shot-01-new-draft.webp)
<em>新規則的標題旁顯示 Draft。還沒有 trigger，所以 Enable 不能按。</em>

### 步驟 2：加入 trigger 後自動儲存

加入「Work item created」這個 trigger 之後，右上角出現 **Saved**，Enable 按鈕也變成可以按。打開 **More actions（⋯）** 選單，可以看到 **Discard draft**，用來捨棄草稿。

![加入 trigger 後顯示 Saved，More actions 選單中有 Discard draft](./shot-02-saved-discard.webp)
<em>右上角的 Saved 表示草稿已自動儲存；More actions 選單裡有 Discard draft。</em>

### 步驟 3：關閉後，清單上仍看得到這條規則

不按 Enable，直接按 **Close** 離開。回到規則清單，這條規則的名稱下方有 **Draft** 標籤，**Enabled** 欄位是空的，代表它不會執行。之後隨時可以點進去繼續編輯。

![規則清單中的草稿規則：名稱下方有 Draft 標籤，Enabled 欄位是空的](./shot-03-list-draft.webp)
<em>草稿規則留在清單上，Enabled 欄位是空的。</em>

### 步驟 4：確認無誤後按 Enable

規則設定完成後按 **Enable**，這時才會正式上線並開始執行。

## 實測二：修改已上線的規則

### 步驟 1：打開規則，預設是檢視模式

打開一條已啟用的規則，上方會顯示「You're in view-only mode. Switch to edit mode…」。第一次打開時還會跳出「Automation now has drafts」的提示，說明規則會以檢視模式開啟，要修改請按 **Edit**。

![已上線規則以檢視模式開啟，並顯示 Automation now has drafts 的提示](./shot-04-view-only.webp)
<em>已啟用的規則預設是唯讀的檢視模式，右上角的按鈕是 Edit。</em>

### 步驟 2：按 Edit 進入編輯模式

這一段我們另外建立一條測試規則來操作，避免動到既有的規則。規則內容是「手動觸發，再寫一筆稽核日誌（Log action）」，訊息設為「v1」並啟用。

按下 **Edit** 之後進入編輯模式，右上角的按鈕變成 **Update flow**，按下去才會發布。第一次進入時，畫面會提示「You're in edit mode」，說明修改會自動存成草稿。把訊息從「v1」改成「v2」，標題列同樣會出現 Saved。

![編輯模式：訊息改成 v2，標題列顯示 Saved，右上角是 Update flow](./shot-05-edit-mode.webp)
<em>編輯模式下把訊息改成 v2，標題列顯示 Saved；右上角的 Update flow 用來發布修改。</em>

### 步驟 3：不發布就關閉，清單出現 Changes not enabled

把訊息改成「v2」之後直接按 **Close**，不按 Update flow。回到清單，規則名稱下方出現 **Changes not enabled**，右邊的開關仍然是啟用的狀態。

![規則清單：名稱旁顯示 Changes not enabled，開關仍為啟用](./shot-06-list-changes-not-enabled.webp)
<em>Changes not enabled 提醒你這條規則還有修改沒發布。</em>

### 步驟 4：重新打開，線上執行的仍是舊版本

再打開這條規則，標題旁一樣顯示 Changes not enabled。重點在畫布上：動作的訊息還是「**v1**」。這表示線上執行的仍然是舊版本，「v2」只存在草稿裡。

![檢視模式顯示 Changes not enabled，畫布上的動作仍是 v1](./shot-07-view-v1.webp)
<em>草稿裡已經改成 v2，但檢視模式看到的、線上在跑的都還是 v1。</em>

### 步驟 5：發布或捨棄

- 要讓修改生效：按 **Edit** 回到編輯模式，再按 **Update flow**。
- 要放棄修改：按 **Edit** 回到編輯模式，從 **More actions（⋯）** 選 **Discard draft**，規則會回到已發布的版本。

提醒：檢視模式的 More actions 選單裡沒有 Discard draft，要先按 Edit 進入編輯模式才看得到。

## 復原與重做（Undo / Redo）

這次同時推出的還有編輯器的復原與重做，一次誤點不再需要整段重做。

- **可以復原的範圍**：新增、刪除、移動、複製與設定步驟，也包含 trigger。
- **操作方式**：編輯器上的復原與重做按鈕，或鍵盤快捷鍵。Mac 是 `⌘Z` 與 `⇧⌘Z`；Windows 是 `Ctrl+Z` 與 `Ctrl+Shift+Z`（或 `Ctrl+Y`）。
- **可以回溯多遠**：最近 20 次變更。
- **不在範圍內**：規則名稱、擁有者、詳細資料、設定、範圍、連線，以及啟用或停用。

這項功能是逐步推出的。如果在編輯模式按了快捷鍵沒有反應，畫面上也沒有復原按鈕，代表你的站台還沒開放，過一陣子再試。

## 適用範圍與限制

草稿功能適用於所有方案，涵蓋 Jira、Jira Service Management、Confluence、Rovo Studio，以及 Admin Hub 的全域自動化（global automation）。

使用前請留意以下幾點：

- **一條規則只有一份共用草稿**：兩個人同時編輯會互相覆蓋，以最後一次儲存為準。多人共同維護的規則，修改前先彼此確認。
- **草稿不執行**：不會觸發、不計入用量，也不會出現在 REST API 或批次匯出的結果中。
- **從未啟用過的規則，只有擁有者看得到**：它只會出現在擁有者的規則清單中。
- **捨棄草稿無法復原**：如果規則從未啟用過，捨棄草稿等於刪除整條規則。站台管理員，以及專案、空間或工作區的管理員可以捨棄草稿。
- **匯入的規則仍是停用狀態**：匯入時會建立為「停用」，不是草稿。

## 三個主要價值

1. **修改線上規則更安全**：修改過程不影響正在執行的版本，確認後再發布。
2. **規則可以分次完成**：複雜的規則不必一次做完，也不必為了存檔先塞一個暫時的動作。
3. **狀態清楚，方便交接**：清單上直接看得出哪些規則是草稿、哪些有未發布的修改，管理員盤點時不用一條一條點開。

## 常見問題

<details class="steps">
<summary>右上角顯示 Saved，規則是不是已經生效了？</summary>

還沒有。Saved 只代表草稿已經存檔。新規則要按 Enable、已上線的規則要按 Update flow，修改才會生效。

</details>

<details class="steps">
<summary>修改已上線的規則時，線上的規則會不會停下來？</summary>

不會。按 Edit 之後產生的是草稿，已發布的版本會照常執行，直到你按 Update flow。

</details>

<details class="steps">
<summary>草稿會不會計入 Automation 用量？</summary>

不會。草稿不會觸發，也不計入用量。

</details>

<details class="steps">
<summary>找不到 Discard draft 在哪裡？</summary>

它在編輯模式的 More actions（⋯）選單裡。如果規則目前是檢視模式，先按 Edit，再打開選單。

</details>

<details class="steps">
<summary>兩個人可以同時編輯同一條規則嗎？</summary>

可以，但每條規則只有一份共用草稿，後存檔的人會蓋掉前一個人的修改。建議同一時間只由一個人修改。

</details>

<details class="steps">
<summary>同事建立的草稿，我在清單上為什麼看不到？</summary>

從未啟用過的規則只會出現在擁有者自己的清單中。規則啟用之後，其他人才看得到。

</details>

## 結語

草稿功能把「存檔」和「上線」分成兩個動作：編輯時自動存檔，按下 **Enable** 或 **Update flow** 才上線。下次修改自動化規則時，可以記住三件事：Saved 不等於生效、清單上的 Changes not enabled 代表還有修改沒發布、多人共用的規則先講好由誰修改。

## 需要協助嗎？

自動化規則越來越多之後，命名、擁有者、修改流程與用量都需要有一套管理方式。鈦坦科技是 Atlassian 黃金級解決方案合作夥伴，可以協助盤點既有規則、規劃自動化的治理做法。

<p><a class="btn btn--primary" href="/contact/" data-track="聯絡鈦坦科技（Automation 草稿實測）">聯絡鈦坦科技</a></p>

延伸閱讀：

- <a href="../jira-automation-best-practices/" data-track="Automation 草稿實測：延伸閱讀 最佳實踐">[技術傳教士] Jira Automation 最佳實踐與實戰｜打造高效、可控、AI 驅動的自動化架構</a>
- <a href="../automation-step-billing/" data-track="Automation 草稿實測：延伸閱讀 步驟計費">Atlassian Automation 計費新制解析：改以 step 計量後，管理員該知道的事</a>

## 參考資料

- Atlassian Community：Introducing draft flows in Automation（Atlassian Automation 團隊）

畫面與選項名稱可能隨原廠更新而調整，實際可用功能依方案而異。
