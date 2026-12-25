---
title: "[Confluence 實戰] Confluence Approvals 實測：把「口頭說 OK」變成可稽核的發佈流程"
seoTitle: "Confluence Approvals 核准功能教學：設定、發起核准到留下紀錄的七個步驟"
description: "Confluence Cloud Premium 與 Enterprise 方案內建的 Approvals，可以要求頁面經指定核准者同意後才能發佈。本文以官網改版的隱私權政策頁為例，用 13 張實機截圖走完空間設定、發起核准、核准者回應與核准紀錄，並整理導入前要先知道的限制。"
category: blog
date: 2026-12-25
cover: ./cover.webp
tags: ["Confluence", "Approvals", "知識管理", "空間治理"]
author: "Leo Chiang"
---

一份政策或規格文件寫完後，常見的做法是把連結貼到 Slack 或 Email，請主管「看一下」。接下來的情況很多團隊都遇過：

- 回覆散落在聊天室、信件與頁面留言，沒有一個地方可以確認結果。
- 有人回了「OK」之後，作者又改了內容，**被核准的到底是哪一版**沒有人說得清楚。
- 稽核或交接時，找不到誰在什麼時間同意了什麼。

這篇文章用一次實機操作，示範 Confluence Cloud 內建的 Approvals：讓文件必須經過指定核准者同意才能發佈，並把核准紀錄留在頁面上。

> 使用前提：依 Atlassian 官方文件，Approvals 提供給 Confluence Cloud **Premium 與 Enterprise** 方案，而且目前只支援頁面（Page），不支援 Blog、Live Doc 與 Whiteboard。空間設定裡如果看不到「Status and approvals」，請先確認站台的方案。

<div class="toc"><p class="toc__title">目錄</p><ul><li>一、Approvals 是什麼</li><li>二、示範情境</li><li>三、七個步驟</li><li>四、三個主要價值</li><li>五、導入前要先知道的事</li><li>結語</li></ul></div>

## 一、Approvals 是什麼

Approvals 把核准流程放在頁面本身。作者從頁面發起核准、指定核准者；核准者在同一頁按下「Approve」或「Request changes」；頁面狀態會顯示為 **In review**、**Approved** 或 **Changes requested**。

頁面在這幾個狀態之間的轉換，可以畫成下面這張狀態圖：

![Confluence Approvals 的頁面狀態圖：編輯中、In review、Approved、Changes requested 四個狀態與轉換條件](./states.webp)
<em>發起核准後頁面鎖定；所有核准者同意才會進入 Approved，之後每次編輯都要重新核准。</em>

從操作的角度看，整個流程分成四段：

| 階段 | 由誰操作 | 做什麼 |
| --- | --- | --- |
| 1. 空間設定 | 空間管理員 | 開啟核准功能，決定是否強制核准、由誰核准 |
| 2. 發起核准 | 作者 | 寫下請核准者注意的重點，送出後頁面鎖定 |
| 3. 核准者回應 | 核准者 | 在頁面上核准，或要求修改 |
| 4. 發佈與紀錄 | 系統 | 核准後發佈，並保留核准者、時間與說明 |

空間管理員另外有三個控制項：

- **Require approval before publishing**：沒有經過核准的頁面，不能發佈也不能更新。
- **Required approvers**：整個空間的核准一律由指定人員負責，最多 5 位。
- **Set approval expiration**：核准在設定的期間後到期，最長 1 年。依官方文件，到期前 7 天會以 Email 與站內通知提醒頁面擁有者與上一次的申請者。

## 二、示範情境

示範空間是一個官網改版專案的文件空間，裡面已經有需求文件、Sprint 報告與會議記錄。這次要新增「隱私權政策（官網改版 v2.0）」，內容有兩項對外承諾的異動：

- 資料保存期限由 5 年調整為 3 年。
- Cookie 同意橫幅改為分級同意（必要／分析／行銷）。

這類內容一旦發佈就代表公司立場，所以目標很明確：**沒有經過指定核准者同意，任何人都不能把它發佈出去**。

> 示範中申請者與核准者是同一個帳號，實務上應由不同角色擔任。

## 三、七個步驟

### 步驟一：找到 Status and approvals

進入空間的 Space settings，在「Jump to setting」輸入 status，就能在 General 分類下找到「Status and approvals」。

![在空間設定的搜尋框輸入 status，General 分類下出現標有 New 的 Status and approvals](./01-find-setting.webp)
<em>空間設定的搜尋框是最快的入口。</em>

Availability 選擇「Enable statuses with approvals」之後，頁面下方會出現 Approvals 區塊與三個核准狀態。原本的內容狀態（Rough draft、In progress 等）仍然可以並用。

![Status and approvals 設定頁，Availability 選擇 Enable statuses with approvals，下方列出預設狀態與 Approvals 區塊](./02-status-approvals.webp)
<em>核准狀態與原有的內容狀態可以並存。</em>

### 步驟二：先處理 Live Docs 的互斥限制

第一次進來時，「Require approval before publishing」的開關是灰色的，無法點選。說明文字寫得很清楚：這個設定只能在空間停用 Live Docs 時開啟。

![Approvals 區塊中 Require approval before publishing 的開關呈現灰色，說明文字指出需先停用 live docs](./03-approvals-greyed.webp)
<em>實務上最容易卡住的地方：開關按不下去，原因在另一個設定頁。</em>

點選說明文字裡的「Manage live docs」，會進到空間的 Features 頁，在這裡把 Live docs 關閉。

![空間的 Features 設定頁，Live docs 的開關已關閉，其他功能維持開啟](./04-livedocs-off.webp)
<em>關閉後，這個空間不能再建立 Live Doc；需要即時共編的內容，建議放在另一個空間。</em>

### 步驟三：開啟強制核准並指定核准者

回到 Status and approvals，開關已經可以使用。開啟「Require approval before publishing」後，畫面左下角會提示 Approval is now required；接著開啟「Required approvers」。

![Require approval before publishing 與 Required approvers 都已開啟，左下角提示此空間的頁面必須核准後才能發佈或更新](./05-require-on.webp)
<em>提示訊息確認：這個空間的頁面必須核准後才能發佈或更新。</em>

在「Add required approvers」搜尋人員、按 Add 加入清單，再按 Save。沒有按 Save，設定不會生效。

![Required approvers 清單已加入一位核准者，顯示 1 of 5 approvers 與 Save 按鈕](./06-required-approver.webp)
<em>必要核准者的上限是 5 位。</em>

儲存時會出現一則警告：空間裡如果已經有 Automation 規則會用其他核准者發起核准，這些規則會失敗，要改成使用必要核准者。

![警告視窗：啟用必要核准者可能影響既有的自動化規則，需改用此空間的必要核准者](./07-automation-warning.webp)
<em>已經在用 Automation 的空間，開啟前先盤點相關規則。</em>

### 步驟四：作者嘗試發佈

作者寫完草稿後，編輯器上方多了一行提示「Approval is required before you can publish this draft」，發佈按鈕也變成「Publish...」。

![草稿編輯畫面上方出現需要核准才能發佈的提示，右側有 Start approval 連結](./08-draft-editor.webp)
<em>提示列右側可以直接點「Start approval」。</em>

按下 Publish 並不會發佈，而是跳出對話框，給兩個選擇：現在就發起核准，或回到草稿、之後再處理。

![Approval required before publishing 對話框，提供 Return to draft 與 Start approval 兩個選項](./09-approval-required-dialog.webp)
<em>強制核准的效果在這裡最明顯：發佈的動作被攔下來了。</em>

### 步驟五：發起核准

選擇 Start approval 後，右側開啟 Approval 面板：

1. 核准者已經由空間設定帶入。依官方文件，設定了必要核准者的空間不能再加入其他核准者。
2. 在 Message 寫下希望核准者注意的重點，上限 255 字元。
3. 視需要設定 Due date。尚未回應的核准者會在到期前 24 小時收到提醒；面板上也註明，過了這個日期仍然可以回應。
4. 開啟「Publish automatically when approved」，核准完成後自動發佈。
5. 按下 Start。

![Start approval 面板，已帶入必要核准者、填寫訊息，並開啟核准後自動發佈](./10-start-approval.webp)
<em>面板上方提醒：發起核准後，頁面會鎖定編輯。</em>

### 步驟六：核准者回應

送出後頁面進入 Approval in progress，進度顯示 0/1，編輯被鎖定。核准者打開頁面會看到「Your approval is needed」與申請者的訊息，可以填寫回覆，再選擇 **Approve** 或 **Request changes**。

![核准進行中的頁面，顯示需要核准的提示、申請者訊息，以及 Approve 與 Request changes 按鈕](./11-in-progress.webp)
<em>核准進行中如果還要修改，作者要先取消核准（Cancel approval）才能編輯。</em>

### 步驟七：自動發佈與核准紀錄

核准者按下 Approve 後，草稿自動發佈。頁面標題下方顯示 Approved 狀態與「Page approved 1/1 approved」。

![頁面已發佈，標題下方顯示 Approved 狀態與 Page approved 1/1 approved 的進度列](./12-approved-published.webp)
<em>讀者不必問任何人，在頁面上就能確認這份文件已經通過核准。</em>

點選 View details 可以看到申請者、核准者、核准時間與核准時留下的說明；View activity 則列出完整的活動紀錄，依官方文件，已取消與已清除的核准也會留在這份紀錄裡。

![Approval 面板顯示申請者、核准者、核准時間與核准時留下的說明](./13-approval-record.webp)
<em>誰、在什麼時候、說了什麼，都留在頁面上。</em>

## 四、三個主要價值

1. **核准綁定版本**。核准期間頁面鎖定，之後的每一次編輯都要重新核准，被同意的內容和發佈出去的內容是同一份。
2. **流程留在頁面上**。申請、回應與狀態都在同一頁完成，不必在聊天室和信件之間追結果。
3. **紀錄可以稽核**。核准者、時間與回覆說明保留在頁面上，交接與稽核時可以直接查閱。

## 五、導入前要先知道的事

- **以空間為單位規劃**。強制核准和 Live Docs 互斥，建議把「需要正式核准的文件」與「協作中的草稿」分成不同空間。
- **所有核准者都要回應**。官方文件說明，目前每一位核准者都必須回應，核准才算完成。核准者名單宜精簡，並事先安排代理人。
- **每次編輯都要重新核准**。開啟強制核准後，既有頁面後續的編輯同樣要核准。新的修改還在審核時，讀者看到的仍是上一次核准的版本。這適合政策與規範類文件，不適合頻繁更新的工作紀錄。
- **善用到期設定**。替政策與 SOP 設定核准到期，形成定期複審的節奏。
- **搭配 Automation**。官方提供「Approval status change」與「Approval expiration」兩個觸發條件，以及發起、取消核准的動作，可以用來通知頻道或建立工作項目。開啟必要核准者之前，先檢查既有規則。
- **人數與流程的上限**。一次核准最多可以加入 10 位核准者，同一個頁面同時只能有一個進行中的核准。官方文件沒有提到多關卡或依條件分流的簽核；有這類需求時，建議先向原廠確認，或評估 Marketplace app。

> 工具只能確保流程有被執行，內容是否正確仍然取決於核准者有沒有實際審閱。草稿如果是由 AI 協助產出，核准者更需要逐項確認。

## 結語

Confluence Approvals 補上了知識庫長期缺少的一塊：一份文件能不能相信，不再靠口頭確認，頁面本身就會說明。政策、程序、規格與對外文件比較多的團隊，值得優先試用這個功能；它也是評估是否升級 Premium 時，一個具體的考量點。

想知道自己的站台能不能使用 Approvals，或想討論哪些空間適合開啟強制核准，歡迎與我們聯絡。

<p><a class="btn btn--primary" href="/contact/" data-track="聯絡鈦坦科技（Confluence Approvals 文章）">聯絡鈦坦科技</a></p>

延伸閱讀：[Confluence 容量滿了，問題可能不在附件](/blog/confluence-storage-single-source-of-truth/)、[Confluence 空間治理：鈦坦科技健檢實戰經驗](/blog/confluence-space-governance/)、[Confluence Best Practices 2 小時實戰課](/products/confluence/training/)。

### 參考資料

- Atlassian Support：[Request and manage approvals in Confluence](https://support.atlassian.com/confluence-cloud/docs/request-and-manage-approvals-in-confluence/)
