---
title: "身為 Jira 管理員會知道如何把資料從其他工作轉移 Jira（2024 iThome 鐵人賽 IT管理 第 23 篇）"
seoTitle: "Jira 資料轉移教學：把其他工具的資料搬進 Jira"
description: "1. 用 CSV 格式匯入數據到 Jira Cloud 產品，例如：Axosoft、Excel、Github、Pivotal Tracker、Rally、Redmine、Azure DevOps、Trac、VersionOne、You…"
category: blog
date: 2025-06-19
cover: ./image-01.webp
tags: ["iThome 鐵人賽", "Jira", "Jira 管理員", "資料搬遷"]
author: "Gobby Chen"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E6%9C%83%E7%9F%A5%E9%81%93%E5%A6%82%E4%BD%95%E6%8A%8A%E8%B3%87%E6%96%99%E5%BE%9E%E5%85%B6%E4%BB%96%E5%B7%A5%E4%BD%9C%E8%BD%89%E7%A7%BB-jira-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-23-%E7%AF%87-3fe3ec44e785"
---

![身為 Jira 管理員會知道如何把資料從其他工作轉移 Jira（2024 iThome 鐵人賽 IT管理 第 23 篇）](./image-01.webp)

2024 iThome 鐵人賽 [IT管理](https://ithelp.ithome.com.tw/2023ironman/it-management) 類別文章

[<strong>身為 Jira 管理員，會解這 30 個問題是很正常的！</strong>](https://ithelp.ithome.com.tw/users/20162673/ironman/7236)<strong>系列</strong>

> <em>Jira 和 Confluence 連續三年蟬聯 Asynchronous tools 的一、二名，使用的人多，遇到使用問題的人也多，大家怎麼解呢？問 community？提問題單？還是就放著！  
> 從我加入新加坡商鈦坦科技成為 Atlassian Consultant，就常收到使用者提問，其中不乏重覆提問。我從中挑選 30 個使用 Jira 會遇到的問題、問題情境和建議解法撰寫成文章，希望更多使用者和 IT 管理者受益，進而聰明工作。（請放心沒有任何個資被透露）  
> 如果對文章分享內容有問題，也歡迎來信 gojira@titansoft.com.sg 指正</em>

#### 我們的開發團隊及客戶都問過一個類似的問題～

> <em>如何把 Trello 資料搬遷到 Jira ？  
> 如何把 Anasa 資料轉換到 Jira ？  
> 如何把 Bitbucket 資料匯到 Jira ？  
> 如何從 Redmine 把資料轉入 Jira ？  
> ……….等</em>

#### 簡單的說，就是

> 如何從其他工具和應用程式匯入數據到 Jira？

在此我簡單做個整理，  
從其他工具或應用程式匯入數據到 Jira 可分為三種方式。

\1. <strong>用 CSV 格式匯入數據到 Jira Cloud 產品，例如：Axosoft、Excel、Github、Pivotal Tracker、Rally、Redmine、Azure DevOps、Trac、VersionOne、YouTrack等</strong>。

<strong>2. 用 JSON 格式匯入數據到 Jira Cloud 產品，例如：Bitbucket</strong>

<code>大部份情形下或非程式背景者，我們建議使用 CSV。</code>

另外，想從 Asana、ClickUp、monday 和 Trello 轉移資料的用戶們不要急，你們一定覺得很奇怪，為什麼上面沒有提到你們，因為啊～～還有 3.

<strong>3. Asana、ClickUp、monday 和 Trello 轉移資料，可直接匯入數據，無需轉成 CSV 或 JSON 檔案。</strong>

![簡單的說，就是 示意圖](./image-02.webp)

驚呆了，不止上面幾個工具，還有更多工具可以直接匯入，可詳下圖。

![簡單的說，就是（圖 2）](./image-03.webp)

> 如何匯入呢？以下分享兩種路徑

#### 路徑一：

1. 在 Jira 專案中，找到 Navigation bar 導覽列。

![路徑一： 示意圖](./image-04.webp)

\2. 在 Navigation bar 導覽列中選取 <strong>Projects 專案</strong> → <strong>Create project 建立專案</strong>。

![路徑一：（圖 2）](./image-05.webp)

\3. 在畫面中找到 <strong>Import data to a new project 將資料匯入到新專案</strong>。

![路徑一：（圖 3）](./image-06.webp)

#### 路徑二：

1. 透過 Jira 專案畫面，在右上方找到齒輪(⛭)設定 → Systems 系統 → 外部系統匯入。

![路徑二： 示意圖](./image-07.webp)

下一篇會分享 Trello 匯入 Jira 喔～  
那個～因為我有點怕 JSON （看不懂中），所以從 JSON 匯入（以 Bitbucket 為例）我先測試看看才能決定。

敬請期待。

#### 作者介紹

![作者介紹 示意圖](./image-08.webp)

> <em>想知道更多</em>

---

[身為 Jira 管理員會知道如何把資料從其他工作轉移 Jira（2024 iThome 鐵人賽 IT管理 第 23 篇）](https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E6%9C%83%E7%9F%A5%E9%81%93%E5%A6%82%E4%BD%95%E6%8A%8A%E8%B3%87%E6%96%99%E5%BE%9E%E5%85%B6%E4%BB%96%E5%B7%A5%E4%BD%9C%E8%BD%89%E7%A7%BB-jira-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-23-%E7%AF%87-3fe3ec44e785) 原文發表於 Medium。
