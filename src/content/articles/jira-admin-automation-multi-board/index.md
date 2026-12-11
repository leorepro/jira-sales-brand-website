---
title: "身為 Jira 管理員會設定 Automation rule 一次更新不同 Jira Board 的 Tasks（2024 iThome 鐵人賽 IT管理 第 27 篇）"
seoTitle: "Jira Automation 教學：一次更新多個 Board 的 Tasks"
description: "Automation rule — 不同 Jira Board 的 Tasks 會一併更新數值 今天想來設定一個 Automation，這是來自一個使用者的需求，"
category: blog
date: 2025-06-16
cover: ./image-01.webp
tags: ["iThome 鐵人賽", "Jira 管理員", "Automation", "Jira"]
author: "Gobby Chen"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E6%9C%83%E8%A8%AD%E5%AE%9A-automation-rule-%E4%B8%80%E6%AC%A1%E6%9B%B4%E6%96%B0%E4%B8%8D%E5%90%8C-jira-board-%E7%9A%84-tasks-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-27-%E7%AF%87-1dbfd406321f"
---

![身為 Jira 管理員會設定 Automation rule 一次更新不同 Jira Board 的 Tasks（2024 iThome 鐵人賽 IT管理 第 27 篇）](./image-01.webp)

2024 iThome 鐵人賽 [IT管理](https://ithelp.ithome.com.tw/2023ironman/it-management) 類別文章

[<strong>身為 Jira 管理員，會解這 30 個問題是很正常的！</strong>](https://ithelp.ithome.com.tw/users/20162673/ironman/7236)<strong>系列</strong>

> <em>Jira 和 Confluence 連續三年蟬聯 Asynchronous tools 的一、二名，使用的人多，遇到使用問題的人也多，大家怎麼解呢？問 community？提問題單？還是就放著！  
> 從我加入新加坡商鈦坦科技成為 Atlassian Consultant，就常收到使用者提問，其中不乏重覆提問。我從中挑選 30 個使用 Jira 會遇到的問題、問題情境和建議解法撰寫成文章，希望更多使用者和 IT 管理者受益，進而聰明工作。（請放心沒有任何個資被透露）  
> 如果對文章分享內容有問題，也歡迎來信 gojira@titansoft.com.sg 指正</em>

### 設定 Automation rule — 不同 Jira Board 的 Tasks 會一併更新數值

Automation rule — 不同 Jira Board 的 Tasks 會一併更新數值  
今天想來設定一個 Automation，這是來自一個使用者的需求，

> <em>當使用者手動觸發，將觸發動作的當前任務內的指定欄位資訊，複製到關聯票的欄位內。  
> A task 與 B task links 關聯在一起。  
> 當我調整 A task 的 start date 時，希望能讓 B task 的 start date 也一併更新。  
> 請問上述情境，我該如何設定呢？</em>

#### 1. 首先你必須是 Jira Admin

#### 2. 了解 Automation 的設定

Automation Rule 讓你只需點擊幾下，即可自動執行任務或流程，而設定方法有三個過程，  
（1）<strong>WHEN</strong>：設定 triggers 觸發  
（2）<strong>IF</strong>：設定 conditions 條件  
（3）<strong>THEN</strong>：設定 actions 行動

> 口訣：當什麼被觸發，且假如又符合某個條件，然後就會完成自動化行動

這三個過程的設定，決定了自動化是否成功跑完流程。  
詳細內容可詳 [Jira automation template library](https://www.atlassian.com/software/jira/automation-template-library#/rule-list?systemLabelId=all&page=1&pageSize=20&sortKey=name&sortOrder=ASC)

![了解 Automation 的設定 示意圖](./image-02.webp)

#### 3. 名詞了解

以下名詞，今天我們的 Automation 會用到，所以小小的解釋一下。

什麼是 Triggers 觸發？

> <em>每個規則都以 Trigger 開始。  
> 當你設定好自動化規則，trigger 將掃描所有 Jira 的各種事件，例如建立問題或變更欄位值。  
> trigger 可以設定成根據設定或計劃的條件手動運行。</em>

什麼是 Conditions 條件？

> <em>Conditions 可讓您縮小規則的範圍。  
> 必須滿足這些條件，設定的規則才能繼續運作。  
> 如果不符合條件，規則就會停止運作，且不會執行任何操作。</em>

什麼是 Actions 行動？

> <em>Actions 是執行規則所設定的結果。  
> 它們允許您執行許多任務，例如編輯問題、發送通知或建立子任務。</em>

什麼是 Branching 分支？

> <em>此設定不會單獨存在，通常是先設定一個主要的 Conditions 或 Actions，同時運行 Branching。</em>

#### 4. 找到 Automation

- 首先從專案 Board 點擊左邊功能區的 \[Project setting\]

![找到 Automation 示意圖](./image-03.webp)

- 點擊左邊功能區的 \[Automation\]

#### 5. Triger: 當欄位值改變時，將此欄位設成 Start date

![Triger: 當欄位值改變時，將此欄位設成 Start date 示意圖](./image-04.webp)

#### 6. Branch rule / related issues：把需要更新的條件設成 link issue，預設只會關聯到此專案的其他 issue

![Branch rule / related issues：把需要更新的條件設成 link issue，預設只會關聯到此專案的其他 issue 示意圖](./image-05.webp)

#### 7. 如果需要跨專案，需要多加設定，Scope can only be modified in the global administration. 畫面會跳轉到 global automation 的設定

![如果需要跨專案，需要多加設定，Scope can only be modified in the global administration. 畫面會跳轉到 global automation 的設定 示意圖](./image-06.webp)

<code>Automation 跨專案要點這個，只有 Jira admin 才有權限修改</code>

![如果需要跨專案，需要多加設定，Scope can only be modified in the global administration. 畫面會跳轉到 global automation 的設定（圖 2）](./image-07.webp)

#### 8. Action: 更新 link issue start date 欄位值，設定為 copy from trigger issue

![Action: 更新 link issue start date 欄位值，設定為 copy from trigger issue 示意圖](./image-08.webp)

完成，以上是今天的分享～

#### 作者介紹

![作者介紹 示意圖](./image-09.webp)

> <em>想知道更多</em>

---

[身為 Jira 管理員會設定 Automation rule 一次更新不同 Jira Board 的 Tasks（2024 iThome 鐵人賽 IT管理 第 27 篇）](https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E6%9C%83%E8%A8%AD%E5%AE%9A-automation-rule-%E4%B8%80%E6%AC%A1%E6%9B%B4%E6%96%B0%E4%B8%8D%E5%90%8C-jira-board-%E7%9A%84-tasks-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-27-%E7%AF%87-1dbfd406321f) 原文發表於 Medium。
