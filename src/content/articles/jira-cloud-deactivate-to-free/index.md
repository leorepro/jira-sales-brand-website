---
title: "Jira Cloud 停用實作：備份資料、把人數降到 10 人以下、切回 Free 方案"
seoTitle: "Jira Cloud 停用前必看：備份、降到 10 人、切回 Free"
description: "Jira Cloud 不再使用，別直接停用訂閱。實際操作示範三個步驟：備份 Jira 資料、把使用者降到 10 人以下、自行切回 Free 方案，附 13 張新版後台截圖與降級後的限制。"
category: blog
date: 2026-12-16
cover: ./cover.webp
tags: ["Jira 管理員", "Jira Cloud", "授權與訂閱", "備份"]
author: "Leo Chiang"
---

許多團隊在專案結束、組織調整或改用其他工具之後，Jira Cloud 就這樣放著。帳單每個月照常扣款，站台裡多年累積的工作項目、附件與流程設定也沒有人整理。等到有人想起來要處理時，常見的做法是直接停用訂閱，結果資料沒有留存，日後稽核或查詢舊紀錄時才發現找不回來。

比較穩妥的順序是三件事：先備份資料，再把使用者降到 10 人以下，最後自行把方案切回 Free。

這篇文章將透過一次實際操作，在一個 Jira Standard、11 位使用者的示範站台上，逐步走過這三個步驟，所有畫面都是 2026 年 12 月的新版後台介面。

## 前提提醒

- 操作者需要同時具備 Jira 管理員與組織管理員（Organization admin）權限，變更方案另外需要 Billing admin 權限。
- 方案由付費降為 Free 後，變更會在下一個計費週期生效，當期剩餘天數不會退費。
- 年約訂閱的處理方式與月付不同，後台不一定能直接切換，建議先向原廠或代理商確認。
- Atlassian 後台介面持續調整，選單名稱可能與本文截圖略有差異（例如 issue 已改稱 work item、project 改稱 space）。
- 本文示範站台只有 Jira。若站台同時有 Jira Service Management 或 Confluence，每個產品都要個別處理。

## 為什麼不建議直接停用

停用訂閱與切回 Free 是兩種不同的結果。

- 停用（Deactivate）：訂閱終止，站台無法再登入使用，資料在保留期過後會被刪除。
- 切回 Free：站台與資料都保留，仍可登入查詢舊紀錄，只是受 Free 方案的限制。

對多數「暫時不用，但資料還想留著」的團隊來說，切回 Free 是成本最低的保留方式。不論最後選哪一種，備份都應該先做。

## 步驟一：備份 Jira 資料

1. 在 Jira 右上角點選齒輪圖示，於 Jira admin settings 區塊選擇 System。

![圖 1：Settings 選單中的 System](./image-01.webp)
<em>圖 1：Settings 選單中的 System</em>

2. 在左側選單的 Import and export 區塊，選擇 Backup manager。
3. 在 Back up for cloud 區塊，勾選 Include attachments, avatars, and logos in the backup，再按下 Create backup for cloud。

![圖 2：Backup manager](./image-02.webp)
<em>圖 2：Backup manager</em>

4. 系統開始準備資料，畫面顯示 Preparing database for export，並提示最長可能需要 30 分鐘。示範站台資料量小，約一分鐘內完成。

![圖 3：備份進行中](./image-03.webp)
<em>圖 3：備份進行中</em>

5. 完成後出現 Download cloud backup 連結，點選即可下載備份檔。

![圖 4：Download cloud backup](./image-04.webp)
<em>圖 4：Download cloud backup</em>

備份時有幾件事需要留意：

- 備份檔只保留 14 天，逾期系統會自動刪除；重新建立備份也會覆蓋前一份。下載後應立即存放到公司的檔案伺服器或雲端硬碟。
- 若備份包含附件、頭像與標誌，兩次備份之間需間隔 48 小時。
- Back up for server 已經停止提供，Cloud 備份檔只能匯入另一個 Jira Cloud 站台。
- 官方文件註明，自 2026 年 1 月 22 日起，還原僅限 30 天內的備份。備份檔適合短期搬遷，若目的是長期留存，建議另外把重要的工作項目匯出成 CSV。

備份檔包含工作項目與欄位內容、看板與 Sprint 資料、使用者與群組、留言、工作流程與各種 scheme 設定，以及勾選後的附件。以下內容不在備份範圍內，需要另外處理：

- Automation 流程
- 第三方 Marketplace app 與其資料
- Jira Service Management 的 Assets，以及由 Opsgenie 提供的告警與值班排程
- Jira Product Discovery 的 view 設定、insights 與投票欄位

其中 Automation 可以自行匯出：在 System 的 Global automation 頁面，點選右上角「…」，選擇 Export flows，會下載一份 JSON 檔。

![圖 5：Export flows](./image-05.webp)
<em>圖 5：Export flows</em>

## 步驟二：把使用者降到 10 人以下

Jira Free 的上限是 10 位使用者。只要超過，後台就不會開放切換到 Free。

1. 前往 admin.atlassian.com，選擇組織後進入 Apps > Atlassian apps，點選要處理的 Jira。
2. 這個頁面會顯示 Total users、Licenced users 與目前的 Plan，下方列出所有授予 Jira 存取權的群組。示範站台目前是 11 位使用者、Standard 方案。

![圖 6：Jira 的使用者數與方案](./image-06.webp)
<em>圖 6：Jira 的使用者數與方案</em>

3. 點選右上角的 Manage users，會帶到 Directory > Users，並自動套用 Apps: Jira 的篩選條件，列出所有佔用 Jira 授權的帳號。Last seen 欄位可以用來判斷哪些帳號已經很久沒有登入。

![圖 7：佔用 Jira 授權的使用者清單](./image-07.webp)
<em>圖 7：佔用 Jira 授權的使用者清單</em>

4. 點選要移除的使用者，在 Apps 分頁找到對應站台的 Jira，點選該列右側的「…」，選擇 Remove access。

![圖 8：Remove access](./image-08.webp)
<em>圖 8：Remove access</em>

5. 重複上述動作，直到 Licenced users 為 10 以下。

這個步驟最常卡住的地方是群組。使用者的 Jira 存取權往往來自群組，而非個別授予。以示範站台為例，org-admins 群組同時被賦予 Jira 的 User 角色，因此 9 位組織管理員全部佔用 Jira 授權。遇到這種情況，有兩種處理方式：

- 在圖 6 的群組清單中，把該群組的 Jira 角色移除，一次釋出整個群組的授權。
- 把使用者從該群組移出。

另外，Remove access 只移除單一產品的存取權，帳號本身仍留在組織內。若該人員已離職，應另外停用或移除帳號。

## 步驟三：切換到 Free 方案

1. 在 admin.atlassian.com 左側選單選擇 Billing and subscriptions，可用上方的 Sites 篩選出要處理的站台。清單會列出每個產品的方案、使用者數、下期預估金額與下次扣款日。

![圖 9：Billing and subscriptions](./image-09.webp)
<em>圖 9：Billing and subscriptions</em>

2. 點選 Jira 那一列的 Manage Plan，進入訂閱明細頁，再點選右上角的 Change plan。

![圖 10：訂閱明細頁的 Change plan](./image-10.webp)
<em>圖 10：訂閱明細頁的 Change plan</em>

3. 在方案選擇頁上，若使用者仍超過 10 人，Free 卡片會顯示 You have too many users，只提供 Remove users 按鈕，無法選取。這正是示範站台 11 人時的畫面。

![圖 11：超過 10 人時 Free 無法選取](./image-11.webp)
<em>圖 11：超過 10 人時 Free 無法選取</em>

4. 使用者降到 10 人以下後，Free 卡片會出現選取按鈕。選取後依畫面指示同意條款並確認，即完成變更。
5. 回到 Billing and subscriptions，確認方案已顯示為 Free，且下期預估金額為 0。

若確定不再需要這個站台，訂閱明細頁右上角的「…」選單提供 Deactivate。這個動作會讓站台無法使用，執行前務必確認備份檔已下載並可開啟。

![圖 12：Deactivate 選項](./image-12.webp)
<em>圖 12：Deactivate 選項</em>

## 切回 Free 之後會改變什麼

方案選擇頁下方的 Compare features 列出了各方案的差異。

![圖 13：Compare features](./image-13.webp)
<em>圖 13：Compare features</em>

對停用情境影響最大的幾項如下：

- 使用者上限 10 人，儲存空間 2 GB。若站台附件已超過 2 GB，建議在降級前先確認影響。
- Automation 每月只有 100 次 rule run。
- 技術支援僅限 Atlassian Community。
- 無法自訂 space 權限、角色與 work item 層級的安全性設定；既有權限設定會保留，但匿名存取會被移除。
- 當站台上所有 Jira 產品都是 Free 時，無法使用 audit log。
- 每日通知信上限 100 封。
- 部分 Marketplace app 在 Free 方案下功能受限或無法使用。
- 長期沒有人登入的 Free 站台可能被原廠停用。站台管理員會先收到通知信，需登入並執行操作才能保留。

最後一項最容易被忽略。切回 Free 並不代表資料會永久保留，建議指定一位管理員，定期登入站台。

## 三個主要價值

1. 停止不必要的支出。示範站台 11 人的 Standard 方案每月約 106.70 美元，切回 Free 後歸零。
2. 保留資料與查詢能力。站台仍可登入，舊的工作項目、留言與附件都還在，稽核或交接時可以直接查。
3. 保留重新啟用的彈性。日後團隊若要恢復使用，只需升級方案並加回使用者，不必重新建置。

## 如何得到更好的結果

- 在下次扣款日之前至少一週完成，避免多付一期費用。
- 備份檔下載後，確認檔案大小合理且可以解壓縮，再進行後續步驟。
- 決定保留哪 10 個帳號時，優先保留仍需查詢資料的人，以及至少兩位管理員。
- 先處理群組，再處理個別使用者，可以省下大量逐一點選的時間。
- 降級前檢查已安裝的 Marketplace app，不再需要的付費 app 應一併取消訂閱。
- 透過代理商購買的訂閱，降級與退訂流程可能需要由代理商協助，應先聯絡確認。

## 結語

Jira Cloud 不再使用時，備份、降人數、切回 Free 這三個步驟都可以由管理員自行在後台完成，整體約半小時。真正需要花時間的是事前判斷：哪些資料要留、留多久、由誰負責定期登入。把這些問題想清楚，再動手操作，才不會在停用之後才發現少了什麼。

貴團隊在停用或縮減 Atlassian 訂閱時，遇過哪些沒有預期到的狀況？

## 參考資料

- [Export data from Jira Cloud](https://support.atlassian.com/jira-cloud-administration/docs/export-issues/)
- [What is the Free Jira Cloud plan](https://support.atlassian.com/jira-cloud-administration/docs/what-is-the-free-jira-cloud-plan/)
- [Manage your subscription for Standard and Premium plans](https://support.atlassian.com/subscriptions-and-billing/docs/manage-your-bill-for-standard-and-premium-plans/)
- [Day 16 - 身為 Jira 管理員會管理產品訂購事項](https://ithelp.ithome.com.tw/articles/10361757)
