---
title: "Jira Automation 實測：建一張 Story，自動帶出 5 個子任務"
seoTitle: "Jira Automation 教學：建立 Story 時自動產生 5 個子任務"
description: "開發新功能固定要走確認需求、開發、STG 測試、UAT 驗收、Production 上線五個關卡，卻常常要靠人逐一建成子任務。這篇用 12 張實機截圖，示範用一條 Jira Automation 規則，在建立 Story 時自動補齊五個子任務，並說明沒成功時怎麼查。"
category: blog
date: 2026-12-27
cover: ./cover.webp
tags: ["Jira", "Automation", "Jira 管理員"]
author: "Leo Chiang"
---

軟體團隊開發新功能，通常都有固定的關卡：確認需求、開發、STG 測試、UAT 驗收、Production 上線。

問題在於，這些關卡往往要靠人一個一個建成子任務。工作一忙，常見的狀況是：

- 每張單都要重複輸入同樣的五個子任務
- 趕時間就少建一兩個，最常漏掉的是 UAT
- 每個人建的名稱和順序都不同，主管很難比較進度

這篇文章透過一次實際操作，示範如何用一條 Jira Automation 規則，讓系統在建立 Story 的當下自動補齊五個子任務。全程不需要寫程式，跟著五個步驟就能完成。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#jira-automation-是什麼為什麼值得用在這裡">Jira Automation 是什麼，為什麼值得用在這裡</a></li>
<li><a href="#開始前先確認三件事">開始前先確認三件事</a></li>
<li><a href="#步驟一建立一條新的-flow">步驟一：建立一條新的 Flow</a></li>
<li><a href="#步驟二設定觸發與條件">步驟二：設定觸發與條件</a></li>
<li><a href="#步驟三加入建立子任務的動作">步驟三：加入建立子任務的動作</a></li>
<li><a href="#步驟四命名並啟用">步驟四：命名並啟用</a></li>
<li><a href="#步驟五開一張-story-測試">步驟五：開一張 Story 測試</a></li>
<li><a href="#確認執行結果以及沒成功時怎麼查">確認執行結果，以及沒成功時怎麼查</a></li>
<li><a href="#這條規則帶來的三個主要價值">這條規則帶來的三個主要價值</a></li>
<li><a href="#如何得到更好的結果">如何得到更好的結果</a></li>
<li><a href="#結語">結語</a></li>
</ol></div>

## Jira Automation 是什麼，為什麼值得用在這裡

Jira Automation 是 Jira Cloud 內建的自動化功能，在介面上稱為 Flow。每一條 Flow 都由三個部分組成：

- **觸發（Trigger）**：什麼事情發生時開始執行
- **條件（Condition）**：符合什麼條件才繼續
- **動作（Action）**：要系統做什麼

把這次的需求翻成一句話，就是：當有人建立工作項目，而且類型是 Story，就建立五個子任務。

![流程圖：建立 Story 後，經過觸發、條件、動作，在 Story 底下自動產生五個子任務](./01-flow-overview.webp)

這個情境特別適合自動化，因為關卡固定、每次都一樣，也不需要人做判斷。

## 開始前先確認三件事

1. **有專案的管理權限**：在專案的 Space settings 裡看得到 Automation，就代表可以設定。看不到的話，請專案管理員協助。
2. **專案有 Story 和 Subtask 兩種類型**：到 Space settings 的 Work types 查看。
3. **先用測試專案練習**：規則一啟用就會生效，確認沒問題後，再套用到正式專案。

## 步驟一：建立一條新的 Flow

1. 在左側選單找到專案，點選名稱旁的「⋯」，選擇 **Space settings**。
2. 在左側點選 **Automation**。
3. 點選右上角的 **Create flow**，再選 **Create from scratch**。

![Automation 頁面的 Create flow 選單，選擇 Create from scratch](./02-create-flow.webp)

第一次使用時會出現導覽說明，點選 **Skip tour** 略過即可。

## 步驟二：設定觸發與條件

先設定「什麼時候執行」。

1. 在右側的 Add a trigger 清單中，點選 **Work item created**。

![在觸發清單選擇 Work item created](./03-trigger.webp)

接著加上條件，讓規則只對 Story 生效。

2. 點選 **Add condition**，選擇 **Work item fields condition**。

![在條件清單選擇 Work item fields condition](./04-condition-type.webp)

3. Field 選 **Issue Type**，Condition 選 **equals**，Value 選 **Story**。

![條件設定為 Issue Type equals Story](./05-condition-story.webp)

這裡有一個容易卡住的地方：介面其他位置都寫 Work type，但這個欄位的名稱是 Issue Type，輸入「Work type」會找不到。

條件不能省略。少了這一步，連 Bug 和一般 Task 都會產生五個子任務。

## 步驟三：加入建立子任務的動作

1. 點選 **Next**，在 Add a step 中選擇 **Action**。

![在 Add a step 選擇 Action](./06-add-action.webp)

2. 在搜尋框輸入「sub」，點選 **Create sub-tasks**。

![搜尋 sub 後選擇 Create sub-tasks](./07-create-subtasks.webp)

3. 在 Summary 填入第一個子任務名稱，再點選 **Add another sub-task** 新增下一個，依序填完五個：

- 確認需求
- 開發
- STG 測試
- UAT 驗收
- Production 上線

![五個子任務都填好後的畫面](./08-five-subtasks.webp)

輸入框較窄，只會顯示部分文字，這是正常現象。左側方塊顯示 Create 5 sub-tasks，就代表五個都加進去了。

## 步驟四：命名並啟用

1. 點選左上角的 Untitled flow，改成看得懂的名稱，例如「Story 自動建立子任務」。
2. 點選右上角的 **Enable**。

![修改名稱並點選 Enable](./09-rename-enable.webp)

編輯過程會自動存成草稿，但草稿不會執行，一定要按下 Enable 才會生效。

右上角的開關顯示 **Enabled**，就代表規則已經開始運作。

![規則已啟用，開關顯示 Enabled](./10-enabled.webp)

## 步驟五：開一張 Story 測試

1. 點選上方的 **Create**，類型選擇 **Story**。
2. 輸入標題，例如「新增行動支付付款」，再按 **Create**。

![建立類型為 Story 的測試工作項目](./11-create-story.webp)

3. 等待約十秒，打開剛才建立的 Story。五個子任務應該已經出現在 Subtasks 區塊。

![Story 底下自動產生的五個子任務](./12-subtasks-created.webp)

## 確認執行結果，以及沒成功時怎麼查

回到 Automation 頁面，點選 **Audit log**，可以看到每次執行的紀錄。這次測試的狀態是 Success，用掉 2 個步數，耗時 5.79 秒。

![Audit log 顯示執行成功，使用 2 個步數，耗時 5.79 秒](./13-audit-log.webp)

步數怎麼計算、額度用完會發生什麼事，可以參考 <a href="../automation-step-billing/" data-track="Story 自動建立子任務：內文連到 Automation 計費新制">Automation 計費新制解析</a>。

如果子任務沒有出現，可以依序檢查：

- **Audit log 完全沒有執行紀錄**：確認規則是否為 Enabled，以及 Story 是不是在啟用之後才建立的。舊的單不會自動補上。
- **有紀錄，但沒有執行動作**：檢查條件的 Issue Type 是否選到 Story。
- **狀態顯示錯誤**：展開該筆紀錄看訊息。常見原因是子任務設有其他必填欄位，而這個動作只能填標題。

遇到必填欄位時，可以點選子任務旁的 **Add fields**，改成能設定更多欄位的動作。各個動作能設定的欄位，可以查閱 Atlassian 官方的 Jira Automation actions 說明。

## 這條規則帶來的三個主要價值

1. **不再漏掉關卡**：每張 Story 一開始就有完整的五個關卡，UAT 不會因為趕時間而消失。
2. **流程一致**：名稱和順序都相同，主管可以直接比較每張單走到哪裡。
3. **省下重複動作**：每張 Story 少做五次建立子任務，建單的人只要專心把需求寫清楚。

## 如何得到更好的結果

- **不同類型用不同規則**：Bug 通常只需要開發、STG 測試、上線，可以另外建立一條。
- **關卡先少後多**：先放團隊真的會用到的關卡，沒人更新的子任務只會變成負擔。
- **記得指派負責人**：這條規則只負責建立子任務，不會自動指派，仍需由人確認分工。
- **搭配結案限制**：自動建立只能確保子任務存在。要防止沒做完就結案，還需要在 Workflow 加上限制。

## 結語

流程會走樣，往往不是團隊不願意遵守，而是每次都要靠人記得。把固定的步驟交給系統，團隊就能把注意力留給真正需要判斷的事。

第一次接觸 Jira Automation，從這條規則開始很合適：只有一個觸發、一個條件、一個動作，馬上就能看到效果。

你的團隊開發新功能時，固定會走哪幾個關卡？最常被漏掉的又是哪一個？

想把團隊的流程整理成 Jira Automation 規則，或想檢視既有規則的用量，歡迎與我們聯絡。

<p><a class="btn btn--primary" href="/contact/" data-track="聯絡鈦坦科技（Story 自動建立子任務文章）">聯絡鈦坦科技</a></p>

延伸閱讀：

- <a href="../automation-step-billing/" data-track="Story 自動建立子任務：Automation 計費新制">Atlassian Automation 計費新制解析：改以 step 計量後，管理員該知道的事</a>
- <a href="../jira-automation-best-practices/" data-track="Story 自動建立子任務：Automation 最佳實踐">Jira Automation 最佳實踐與實戰｜打造高效、可控、AI 驅動的自動化架構</a>
- <a href="../../products/jira/" data-track="Story 自動建立子任務：Jira 產品頁">Jira 產品介紹</a>
