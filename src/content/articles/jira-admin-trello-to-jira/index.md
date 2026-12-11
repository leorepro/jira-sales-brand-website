---
title: "身為 Jira 管理員會知道如何把 Trello 資料搬遷到 Jira（2024 iThome 鐵人賽 IT管理 第 24 篇）"
seoTitle: "Trello 資料搬遷到 Jira 教學"
description: "你是否跟我一樣，是 Trello 的愛用者？ 2024 年我們接收到許多想把 Trello 資料搬遷到 Jira 的提問，原因可能是："
category: blog
date: 2025-06-19
cover: ./image-01.webp
tags: ["iThome 鐵人賽", "Jira 管理員", "Trello", "資料搬遷"]
author: "Gobby Chen"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E6%9C%83%E7%9F%A5%E9%81%93%E5%A6%82%E4%BD%95%E6%8A%8A-trello-%E8%B3%87%E6%96%99%E6%90%AC%E9%81%B7%E5%88%B0-jira-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-24-%E7%AF%87-0ee8b9d529c4"
---

![身為 Jira 管理員會知道如何把 Trello 資料搬遷到 Jira（2024 iThome 鐵人賽 IT管理 第 24 篇）](./image-01.webp)

2024 iThome 鐵人賽 [IT管理](https://ithelp.ithome.com.tw/2023ironman/it-management) 類別文章

[<strong>身為 Jira 管理員，會解這 30 個問題是很正常的！</strong>](https://ithelp.ithome.com.tw/users/20162673/ironman/7236)<strong>系列</strong>

> <em>Jira 和 Confluence 連續三年蟬聯 Asynchronous tools 的一、二名，使用的人多，遇到使用問題的人也多，大家怎麼解呢？問 community？提問題單？還是就放著！  
> 從我加入新加坡商鈦坦科技成為 Atlassian Consultant，就常收到使用者提問，其中不乏重覆提問。我從中挑選 30 個使用 Jira 會遇到的問題、問題情境和建議解法撰寫成文章，希望更多使用者和 IT 管理者受益，進而聰明工作。（請放心沒有任何個資被透露）  
> 如果對文章分享內容有問題，也歡迎來信 gojira@titansoft.com.sg 指正</em>

#### 今天要來分享如何把 Trello 資料搬遷到 Jira ？

你是否跟我一樣，是 Trello 的愛用者？  
2024 年我們接收到許多想把 Trello 資料搬遷到 Jira 的提問，原因可能是：

1. Trello 取消免費使用。  
   因為彈性高且內崁外部連結，方便討論或追踪工作，最棒的是，可以不限人數免費協作，因此這個工作很受社群愛用。

但～自 2024 年 4月 8 日起，Trello 改為 10 人內協作免費，其功能還是很棒，只是協作人數受限。

![今天要來分享如何把 Trello 資料搬遷到 Jira ？ 示意圖](./image-02.webp)

1. 工作進階需求增加。  
   很多團隊在使用 Jira 的前身也是 Trello 使用者，隨著工作複雜度變高，團隊規模變大，或是有跟開發工具整合的需求，或是對於例行性的工作想更有效率，因此有意把專案遷移到 Jira 去。  
   以下做個工具簡易比較，大家會更清楚。

![今天要來分享如何把 Trello 資料搬遷到 Jira ？（圖 2）](./image-03.webp)

<code>有 Trello 資料搬遷到 Jira 需求的朋朋，有福啦！！</code>

可以使用 Trello 導入器，跳過手動轉移資料的過程，直接從 Trello 中抓取資料，直接匯入到 Jira 中，不但讓 Trello 資料搬遷到 Jira 變得更加容易，還確保專案資料的相關性和正確性，著實造福不少朋朋啊。

### 如何使用 Trello 導入器

<code>必須是 Jira 管理員才能使用該程式。</code>  
<code>流程共有 Select board --&gt; Invite users --&gt; Create project --&gt; Import data 四個</code>

#### 路徑一：

1. 在 Jira 專案中，找到 Navigation bar 導覽列。

![路徑一： 示意圖](./image-04.webp)

\2. 在 Navigation bar 導覽列中選取 <strong>Projects 專案</strong> → <strong>Create project 建立專案</strong>。

![路徑一：（圖 2）](./image-05.webp)

\3. 在畫面中找到 <strong>Import data to a new project 將資料匯入到新專案</strong>。

![路徑一：（圖 3）](./image-06.webp)

#### 路徑二：

透過 Jira 專案畫面，在右上方找到齒輪(⛭)設定 → Systems 系統 → 外部系統匯入。

![路徑二： 示意圖](./image-07.webp)

#### 上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira

1. 在畫面下方的各種工具圖片中，選擇 Trello。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira 示意圖](./image-08.webp)

\2. 選擇您想要轉移資料的 <strong>Trello workspace</strong> 和 <strong>Trello board</strong>，以下圖範例中，我在下拉式選單中選擇了 <strong>工作</strong> 和 <strong>CRM &amp; Sales Pipeline</strong>，再點擊 <strong>NEXT 下一步</strong>。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 2）](./image-09.webp)

\3. 為每個使用者新增有效的電子郵件地址，以將其資訊匯入 Jira。完成後選擇 NEXT 下一步 。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 3）](./image-10.webp)

<code>注意：</code>

- 確保為每個使用者提供正確的電子郵件地址，以避免資料遺失並將正確的使用者匯入到新專案中。
- 沒有電子郵件地址的使用者不會新增到項目中。這些用戶將在新項目中顯示為「匿名」或「@trellousername」。
- 產品管理員只能從網站新增現有使用者。若要新增用戶，請聯絡組織管理員以邀請他們，然後再繼續匯入。產品管理員在此頁面新增的任何新使用者資訊都不會匯入。

\4. 選擇你的 Jira template

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 4）](./image-11.webp)

\5. 為新的 Jira 專案命名，可以解開 Show more ，進行更精準的設定，設定完畢後按下 Import。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 5）](./image-12.webp)

\6. 讓子彈飛一下，導入器將自動開始在後台從 Trello 移動數據，進度條將指示導入的狀態。您的資料將會遷移到新的 Jira Board 中。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 6）](./image-13.webp)

\7. 轉換成功，天啊，它連原本在 Trello 的可愛 Template 風格都可以轉換過來，真是太棒了。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 7）](./image-14.webp)

\8. 匯入資料後，它將在 Board 中顯示為新專案中的 Issues，我們做新舊比對，其 8 張 Issues 都完整轉換。

![上述兩種路徑都可以來到 Import data into Jira 將資料導入 Jira（圖 8）](./image-15.webp)

#### 作者介紹

![作者介紹 示意圖](./image-16.webp)

> <em>想知道更多</em>

---

[身為 Jira 管理員會知道如何把 Trello 資料搬遷到 Jira（2024 iThome 鐵人賽 IT管理 第 24 篇）](https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E6%9C%83%E7%9F%A5%E9%81%93%E5%A6%82%E4%BD%95%E6%8A%8A-trello-%E8%B3%87%E6%96%99%E6%90%AC%E9%81%B7%E5%88%B0-jira-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-24-%E7%AF%87-0ee8b9d529c4) 原文發表於 Medium。
