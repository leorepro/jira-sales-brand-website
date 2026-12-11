---
title: "身為 Jira 管理員會使用 CSV 檔案將資料匯入到 Jira（2024 iThome 鐵人賽 IT管理 第 25 篇）"
seoTitle: "Jira CSV 匯入教學：用 CSV 檔把資料匯入 Jira"
description: "我們在 Day 22 — 身為 Jira 管理員會知道如何把資料從其他工作轉移 Jira 提過，從其他工具或應用程式匯入數據到 Jira 可分為三種方式，其中，透過 CSV 匯入器，可以輕鬆地將資料從其他專案管理工具傳輸到 Jira，…"
category: blog
date: 2025-06-19
cover: ./image-01.webp
tags: ["iThome 鐵人賽", "Jira", "Jira 管理員", "CSV"]
author: "Gobby Chen"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E6%9C%83%E4%BD%BF%E7%94%A8-csv-%E6%AA%94%E6%A1%88%E5%B0%87%E8%B3%87%E6%96%99%E5%8C%AF%E5%85%A5%E5%88%B0-jira-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-24-%E7%AF%87-9aede58b4395"
---

![身為 Jira 管理員會使用 CSV 檔案將資料匯入到 Jira（2024 iThome 鐵人賽 IT管理 第 25 篇）](./image-01.webp)

2024 iThome 鐵人賽 [IT管理](https://ithelp.ithome.com.tw/2023ironman/it-management) 類別文章

[<strong>身為 Jira 管理員，會解這 30 個問題是很正常的！</strong>](https://ithelp.ithome.com.tw/users/20162673/ironman/7236)<strong>系列</strong>

> <em>Jira 和 Confluence 連續三年蟬聯 Asynchronous tools 的一、二名，使用的人多，遇到使用問題的人也多，大家怎麼解呢？問 community？提問題單？還是就放著！  
> 從我加入新加坡商鈦坦科技成為 Atlassian Consultant，就常收到使用者提問，其中不乏重覆提問。我從中挑選 30 個使用 Jira 會遇到的問題、問題情境和建議解法撰寫成文章，希望更多使用者和 IT 管理者受益，進而聰明工作。（請放心沒有任何個資被透露）  
> 如果對文章分享內容有問題，也歡迎來信 gojira@titansoft.com.sg 指正</em>

### 今天要來分享使用 CSV 檔案將資料匯入到 Jira

我們在 [Day 22 — 身為 Jira 管理員會知道如何把資料從其他工作轉移 Jira](https://ithelp.ithome.com.tw/articles/10365018) 提過，從其他工具或應用程式匯入數據到 Jira 可分為三種方式，其中，透過 CSV 匯入器，可以輕鬆地將資料從其他專案管理工具傳輸到 Jira，方便且省時，這也是為什麼大部份的資料轉換都用這個方法。

#### 如何使用 CSV 檔案導入器

<code>必須是 Jira 管理員才能使用該程式。</code>  
<code>共有 Upload CSV --&gt; Set up project --&gt; Map fields --&gt; Move users --&gt; Review details 五個流程</code>

#### 路徑一：

1. 在 Jira 專案中，找到 Navigation bar 導覽列。

![路徑一： 示意圖](./image-02.webp)

\2. 在 Navigation bar 導覽列中選取 <strong>Projects 專案</strong> → <strong>Create project 建立專案</strong>。

![路徑一：（圖 2）](./image-03.webp)

\3. 在畫面中找到 <strong>Import data to a new project 將資料匯入到新專案</strong>。

![路徑一：（圖 3）](./image-04.webp)

#### 路徑二：

透過 Jira 專案畫面，在右上方找到齒輪(⛭)設定 → Systems 系統 → 外部系統匯入。

![路徑二： 示意圖](./image-05.webp)

#### 上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira

1. 在畫面下方的各種導入圖片中，找到 CSV 並點選。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira 示意圖](./image-06.webp)

\2. 進到 Upload CSV 畫面。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 2）](./image-07.webp)

\3. 在上傳 CSV 檔案畫面中，上傳你的 CSV 檔案後，再選擇 <strong>NEXT 下一步</strong>。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 3）](./image-08.webp)

<code>若有設定檔需要上傳，需要先上傳的設定檔再上傳 CSV 檔案，關於 CSV 文件的準備和設定檔將在下篇文章另行說明。</code>

\4. 在 Jira 中設定一個新專案。  
（1）選擇 Jira 專案類型，Bussiness Project 或 Software Project。  
（2）填寫 Project 名稱來自動生成專案編號，若想變更 Project 名稱和專案編號，可以 專案設定 中修改。  
（3）按 NEXT 下一步。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 4）](./image-09.webp)

- 上述 （1）如果選擇 Software Project，會進一步要選擇 Kanban 或 Scrum 模版。
- 選擇 Show more 顯示更多，還可以設定 Project type （Team managed project 或 Company managed project）和 Access 權限。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 5）](./image-10.webp)

\5. 完成專案設定後，來到 Map fields 畫面，左邊列的文字是原本 CSV 檔中的 Columns 欄位，需要對應到左邊的 Jira fields 欄位，可從下拉式選單中選擇，如果選好後再按 NEXT 下一步。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 6）](./image-11.webp)

想知道更多 Map fields細節，例如：可參考 [Mapping CSV data to Jira fields](https://support.atlassian.com/jira-software-cloud/docs/mapping-csv-data-to-jira-fields/)

\6. 若 CSV 的 Columns 欄位需要客製，可以在下拉式選單中點擊 CREATE A NEW CUSTOM FIELD 客製化 fields 欄位，依照指示完成即可。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 7）](./image-12.webp)

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 8）](./image-13.webp)

\7. 如果 CSV 的 Columns 欄位與客製化 fields 欄位不相容，系統會提醒請我們修正。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 9）](./image-14.webp)

\8. 來到 Move users to Jira 的畫面，系統會自動抓取 CSV 的 Columns 欄位所對應的 fields 欄位，如果 fields 欄位是設定人名，將會請我們手動填寫帳號，CSV 的欄位中有包含帳號 email，系統會自動填入。填寫完畢再按 NEXT 下一步。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 10）](./image-15.webp)

如果我們選擇不匯入帳號，則 Assignee、Reporter等人員欄位會被取消，評論中的人員 @ 會轉換為純文字，comment 人員將顯示為 Anonymous 匿名。

\9. 最後來到了 Review details 檢視設定細節，檢查剛剛的設定結果，本次的設定檔也可以下載備用，最後再按下匯入。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 11）](./image-16.webp)

\10. 讓子彈再飛一下。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 12）](./image-17.webp)

\11. 如果匯入成功，資料將會自動呈現在頁面上，管理員也會收到一封工作成功的 email。不過，匯入失敗或部分完成，也會出現提醒畫面（如下圖所示），你也可以下載 <strong>log 錯誤日誌</strong>，參閱  
<strong>View troubleshooting page</strong> [<strong>故障排除指南</strong>](https://support.atlassian.com/jira-software-cloud/docs/fix-errors-in-a-project-import/) 修復錯誤並嘗試再次匯入專案。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 13）](./image-18.webp)

\12. email 也會寄送失敗訊息。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 14）](./image-19.webp)

以上是今天的分享～

#### 作者介紹

![作者介紹 示意圖](./image-20.webp)

> <em>想知道更多</em>

---

[身為 Jira 管理員會使用 CSV 檔案將資料匯入到 Jira（2024 iThome 鐵人賽 IT管理 第 25 篇）](https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E6%9C%83%E4%BD%BF%E7%94%A8-csv-%E6%AA%94%E6%A1%88%E5%B0%87%E8%B3%87%E6%96%99%E5%8C%AF%E5%85%A5%E5%88%B0-jira-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-24-%E7%AF%87-9aede58b4395) 原文發表於 Medium。
