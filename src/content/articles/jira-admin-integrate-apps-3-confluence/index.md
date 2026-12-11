---
title: "身為 Jira 管理員依使用者需求整合 Apps 應用程式（3）以 Confluence 為例（2024 iThome 鐵人賽 IT管理 第 30 篇）"
seoTitle: "Jira 整合 Apps 教學（3）：串接 Confluence"
description: "Jira 可以連結多個 Atlassian Cloud 產品如 Confluence spaces、Bamboo build projects 和 Bitbucket repositories 等。本篇文章談如何連結 Confluen…"
category: blog
date: 2025-02-01
cover: ./image-01.webp
tags: ["Jira", "Jira 管理員", "Confluence", "iThome 鐵人賽"]
author: "Gobby Chen"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E4%BE%9D%E4%BD%BF%E7%94%A8%E8%80%85%E9%9C%80%E6%B1%82%E6%95%B4%E5%90%88-apps-%E6%87%89%E7%94%A8%E7%A8%8B%E5%BC%8F-3-%E4%BB%A5-confluence-%E7%82%BA%E4%BE%8B-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-30-%E7%AF%87-4d2ad74e90fd"
---

#### Jira 可以連結多個 Atlassian Cloud 產品如 Confluence spaces、Bamboo build projects 和 Bitbucket repositories 等。本篇文章談如何連結 Confluence，包括一、介紹 Confluence。二、如何連結 Jira 和 Confluence。（1）在 Jira 直接 Create Confluence 文章，同步兩個工具。（2）在 Jira 專案中設定 Confluence 快捷鍵。

![身為 Jira 管理員依使用者需求整合 Apps 應用程式（3）以 Confluence 為例（2024 iThome 鐵人賽 IT管理 第 30 篇）](./image-01.webp)

2024 iThome 鐵人賽 [IT管理](https://ithelp.ithome.com.tw/2023ironman/it-management) 類別文章

#### [身為 Jira 管理員，會解這 30 個問題是很正常的！](https://ithelp.ithome.com.tw/users/20162673/ironman/7236)系列

> <em>Jira 和 Confluence 連續三年蟬聯 Asynchronous tools 的一、二名，使用的人多，遇到使用問題的人也多，大家怎麼解呢？問 community？提問題單？還是就放著！  
> 從我加入新加坡商鈦坦科技成為 Atlassian Consultant，就常收到使用者提問，其中不乏重覆提問。我從中挑選 30 個使用 Jira 會遇到的問題、問題情境和建議解法撰寫成文章，希望更多使用者和 IT 管理者受益，進而聰明工作。（請放心沒有任何個資被透露）  
> 如果對文章分享內容有問題，也歡迎來信 gojira@titansoft.com.sg 指正</em>

今天是鐵人賽最後一天，本來想做個回顧湊篇數，但想了想看了看，發現之前都是分享第三方 Apps 的整合，應該要寫一個整合自己人，也就是 Atlassian 自己開發的工具，還是可以多寫一篇 整合 Apps 應用程式（3）一次跨多個 Apps。

今天的主題有

一、Jira 可以連結哪些自有產品

二、介紹 Confluence

三、連結 Confluence

### 一、Jira 可以連結哪些自有產品

如果你的團隊，除了使用 Jira 外，還有使用多個 Atlassian Cloud 產品，Jira 的 Project 可以與 Confluence spaces、Bamboo build projects 和 Bitbucket repositories。  
這樣可以達成自動連結 Jira issue、文件、Project plan 和 Build results。

以下就為這三個產品做個簡單介紹：

1. [Confluence](https://www.atlassian.com/software/confluence?gclsrc=aw.ds&&campaign=18380611883&adgroup=141041029346&targetid=kwd-22737151&matchtype=e&network=g&device=c&device_model=&creative=696317320977&keyword=confluence&placement=&target=&ds_eid=700000001542923&ds_e1=GOOGLE&gad_source=1&gclid=Cj0KCQjwgrO4BhC2ARIsAKQ7zUkbBGHv1IBwuKrZNpU4nSkFmZ4AlwLBEJzcRaqSzEHkGGzZ07lu7hsaApDwEALw_wcB) 是一款協作工具，可將人員、知識和想法匯集到一個共享工作空間中，因此您可以放心地在整個組織的專業知識的支持下出色地完成工作。
1. [Bamboo](https://www.atlassian.com/software/bamboo) 是用於 Jira Data Center 版本，一個 CI/CD 管道，可為任意規模的團隊提供彈性、可靠性和可擴展性的工具，其功能與 Jenkins 類似。
1. [Bitbucket](https://bitbucket.org/product/) 是一款基於 Git 的程式碼託管與協作工具，專為團隊打造。 Bitbucket 可以跟 Jira 、Trello 整合，讓整個軟體團隊快速共同處理一個專案。

今天我主要就示範 Confluence，主因有：

- 我們所服務的團隊大多一定會使用 Jira 和 Confluence，而且一定會把兩者共同協作。
- Jira 和 Confluence 的用戶大都會把它們在電腦同框使用，因此他們是 the Stackoverflow 2024 Developer Survey 連續三年非同步工具的第一和第二名。

![Jira 可以連結哪些自有產品 示意圖](./image-02.webp)

註：Stack Overflow 的研究深受程式開發人員的認同，此研究報告產生於 2024 年 5 月，對超過 65,000 名開發人員進行調查，內容包括程式、使用和想要學習的技術、工具、AI 以及開發人員的工作經驗。  
報告原文 [https://survey.stackoverflow.co/2024/technology#most-popular-technologies-office-stack-async](https://survey.stackoverflow.co/2024/technology#most-popular-technologies-office-stack-async)

### 二、介紹 Confluence

上面有簡單的介紹什麼是 Confluence，以下會做仔細的說明。  
Confluence 是一個內容創建和協作平台，它將團隊與他們需要的內容、知識和同事聯繫起來，以更快地完成工作。 Confluence Space 非常適合使用 Confluence page 建立和組織與 Jira 專案相關的內容 — 會議記錄、專案計劃、需求文件、發行說明、Roadmaps等。

讓您的團隊能夠在 Confluence 中分享、討論和處理 Jira 應用程式問題，並為您的服務專案客戶建立知識文章，包括：

1. Bugs:建立知識庫文章來記錄 Bugs 的解決方法。
1. New features:建立新功能產品需求文件。
1. Self-service:建立知識文章，使用者可以在頁面上依分類自行查找解決方案。
1. 一般用法:與你的工作團隊進行文件記錄達成合作。

Confluence 功能方面：

1. Share pages 分享頁面
1. Watch pages 觀看頁面
1. 根據 Jira 專案 Issues 撰寫知識文章
1. 共同編輯、留言，可使用 @mentions
1. 組建團隊網絡並透過狀態更新同步資訊
1. 放置圖形、圖片、影片等
1. 啟動內容巨集指令

### 三、連結 Confluence

我們團隊很喜歡將 Jira 專案連結到所有專案文件所在的 Confluence Space，這會讓我們節省很多 Paperwork 的時間。

#### （一）工具之間的連結：

1. 你必須是 jira 管理員。
1. 在 Jira 專案的左側邊欄中，找到 <strong>Project pages 專案頁面</strong>。

![（一）工具之間的連結： 示意圖](./image-03.webp)

\3. 點擊進入 <strong>Project pages 專案頁面</strong>，在中間的位置找到 點擊 <strong>Connect to Confluence 連接到 Confluence</strong>。

![（一）工具之間的連結：（圖 2）](./image-04.webp)

\4. 選擇你想把此 Jira 專案連結到哪一個 Confluence Space 或 Page，Page 就是一份文件，而 Space 是存放 Page 的環境。

![（一）工具之間的連結：（圖 3）](./image-05.webp)

\5. 選好後按下 <strong>Connect 連結</strong>。

![（一）工具之間的連結：（圖 4）](./image-06.webp)

<strong>6. Project pages 專案頁面</strong>出現 Confluence 的Page 清單和連結，點擊即可直接導向 Confluence。

![（一）工具之間的連結：（圖 5）](./image-07.webp)

#### （二）在 Jira 直接 Create Confluence 文章，兩個工具會同步。

1. 在 Confluence 清單上方有個（＋）

![（二）在 Jira 直接 Create Confluence 文章，兩個工具會同步。 示意圖](./image-08.webp)

\2. 按下後輸入文件名稱和內容，再按下 Publish。

![（二）在 Jira 直接 Create Confluence 文章，兩個工具會同步。（圖 2）](./image-09.webp)

\3. Confluence 創建好一個 Page，此處直接嵌入 Confluence Pages 清單，可以點擊左上方的 Open in Confluence 去看文件。

![（二）在 Jira 直接 Create Confluence 文章，兩個工具會同步。（圖 3）](./image-10.webp)

\4. Page 已經同步開好在 Confluence 上

![（二）在 Jira 直接 Create Confluence 文章，兩個工具會同步。（圖 4）](./image-11.webp)

#### (三）在 Jira 專案中設定 Confluence 快捷鍵

1. 複製你預定要導向的 Confluence Page URL 網址。
1. 在你選擇的 Jira 專案中，在左側邊欄中找到 <strong>Add shortcut 新增快捷鍵</strong>。

![(三）在 Jira 專案中設定 Confluence 快捷鍵 示意圖](./image-12.webp)

\3. 選擇 shortcut 快捷方式。

![(三）在 Jira 專案中設定 Confluence 快捷鍵（圖 2）](./image-13.webp)

\4. 貼上 Confluence Page URL 並命名您的快捷名稱。

![(三）在 Jira 專案中設定 Confluence 快捷鍵（圖 3）](./image-14.webp)

\5. 完成後，其 Confluence 快捷鍵即會出現在 jira 專案的左側。

![(三）在 Jira 專案中設定 Confluence 快捷鍵（圖 4）](./image-15.webp)

#### 作者介紹

![作者介紹 示意圖](./image-16.webp)

> <em>想知道更多</em>

> <em>在 Jira 中使用嵌入式 Confluence 頁面、  
> 將 Confluence 頁面直接加入 Jira 問題、  
> 從 Confluence 創建 Jira 問題、  
> 將 Jira 問題加入 Confluence 頁面、  
> 在 Confluence 頁面上顯示 Jira 問題的動態列表 等⋯⋯ 教學內容。</em>

---

[身為 Jira 管理員依使用者需求整合 Apps 應用程式（3）以 Confluence 為例（2024 iThome 鐵人賽 IT管理 第 30 篇）](https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E4%BE%9D%E4%BD%BF%E7%94%A8%E8%80%85%E9%9C%80%E6%B1%82%E6%95%B4%E5%90%88-apps-%E6%87%89%E7%94%A8%E7%A8%8B%E5%BC%8F-3-%E4%BB%A5-confluence-%E7%82%BA%E4%BE%8B-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-30-%E7%AF%87-4d2ad74e90fd) 原文發表於 Medium。
