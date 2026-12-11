---
title: "身為 Jira 管理員依使用者需求整合 Apps 應用程式（2）以 Gitlub 為例(2024 iThome 鐵人賽 IT管理 第 29篇)"
seoTitle: "Jira 整合 Apps 教學（2）：串接 GitLab"
description: "如果 Jira 使用者是軟體開發團隊，他們應該會關心在 Jira 中可以查看哪些開發資料，可以整合到哪些開發工具，因此會需要 Jira 管理員協助下載並開放 Apps 使用。因此，今天分享的是：一、在 Jira 可以查看的開發資料。二…"
category: blog
date: 2025-02-01
cover: ./image-01.webp
tags: ["iThome 鐵人賽", "Jira 管理員", "CI/CD", "GitLab"]
author: "Gobby Chen"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E4%BE%9D%E4%BD%BF%E7%94%A8%E8%80%85%E9%9C%80%E6%B1%82%E6%95%B4%E5%90%88-apps-%E6%87%89%E7%94%A8%E7%A8%8B%E5%BC%8F-2-%E4%BB%A5-gitlub-%E7%82%BA%E4%BE%8B-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-29%E7%AF%87-c1ef6a8cc650"
---

如果 Jira 使用者是軟體開發團隊，他們應該會關心<strong>在 Jira 中可以查看哪些開發資料</strong>，可以整合到哪些<strong>開發工具</strong>，因此會需要 Jira 管理員協助下載並開放 Apps 使用。因此，今天分享的是：<strong>一、在 Jira 可以查看的開發資料。二、下載並整合程式碼版本控制工具（以 Gitlub 為例）。</strong>

![身為 Jira 管理員依使用者需求整合 Apps 應用程式（2）以 Gitlub 為例(2024 iThome 鐵人賽 IT管理 第 29篇)](./image-01.webp)

2024 iThome 鐵人賽 [IT管理](https://ithelp.ithome.com.tw/2023ironman/it-management) 類別文章

[<strong>身為 Jira 管理員，會解這 30 個問題是很正常的！</strong>](https://ithelp.ithome.com.tw/users/20162673/ironman/7236)<strong>系列</strong>

> <em>Jira 和 Confluence 連續三年蟬聯 Asynchronous tools 的一、二名，使用的人多，遇到使用問題的人也多，大家怎麼解呢？問 community？提問題單？還是就放著！  
> 從我加入新加坡商鈦坦科技成為 Atlassian Consultant，就常收到使用者提問，其中不乏重覆提問。我從中挑選 30 個使用 Jira 會遇到的問題、問題情境和建議解法撰寫成文章，希望更多使用者和 IT 管理者受益，進而聰明工作。（請放心沒有任何個資被透露）  
> 如果對文章分享內容有問題，也歡迎來信 gojira@titansoft.com.sg 指正</em>

題目都說了是依使用者需求來整合 Apps 應用程式，那回歸到使用者需求，如果使用者是軟體開發團隊，他們應該會關心<strong>在 Jira 中可以查看哪些開發資料</strong>，可以整合到哪些<strong>開發工具</strong>，因此會需要 Jira 管理員協助下載並開放 Apps 使用，因此，今天分享的是～～

<strong>一、在 Jira 可以查看的開發資料</strong>

<strong>二、下載並整合程式碼版本控制工具（以 Gitlub 為例）</strong>

### 一、在 Jira 可以查看的開發資料

#### (一）在 Jira Issue 可查看哪些資料

如果我們完成連接開發工具後，可以在 Jira 的 Issues 查看和連結的開發資訊，以下是可看到的資訊和設定條件。

1. Branches — Branch 名稱必須包括 Issue Key。
1. Commits — Commits 資訊必須包括 Issue Key (每張 Issues 最多只能提交 100 個 Commit)。
1. Pull requests — Pull requests 的標題或 source branch 名稱必須包括 Issue Key。
1. Reviews — Reviews 的標題必須包括 Issue Key ，或是 Issue 必須有 link 能連結到Reviews。
1. Builds — Builds 必須包括 Commit message 或 有 Issue Key 的 Branch 名稱。
1. Deployments — 與 Deployments 有關係的 commit 資訊，必須包括 Issue Key。

#### （二）在 Jira Issue 可查看的位置

如果設定條件正確，上述資訊可以在 Issue 的 Development panel 開發面板 和 Releases panel 發布面板看到(可詳下方的示意圖），點擊 Icon 可以跳轉到程式碼版本工具。

1. Development panel開發面板： 將滑鼠停在 Branches, Commits, Pull requests, and Builds上，可以查看更多資訊。
1. Releases panel 發布面板：將滑鼠停在 Deployments and Feature flags 上，可以查看更多資訊。

![（二）在 Jira Issue 可查看的位置 示意圖](./image-02.webp)

#### （三）查看程式碼版本工具上的資訊

連接工具並在開發作業中包含問題金鑰後，「程式碼」頁面將顯示與您的軟體專案相關的所有儲存庫。  
如果您在拉取請求標題中包含問題鍵，您還將看到：

- 過去 30 天內與專案中的問題相關的所有拉取請求。
- 之前已連結但在過去 30 天內更新的拉取請求。
- 程式碼頁不支援使用 Applinks 或 DVCS 整合的開發工具。
- 了解有關程式碼功能的更多資訊。
- 使用工作流程觸發器自動執行任務。
- 工作流程觸發器可以幫助使 Jira 問題與開發工具中的資訊保持同步。

您可以設定觸發器來自動轉換問題，而不是依賴開發人員在完成工作後手動更新問題的狀態。例如，您可以設定觸發器，以便在建立分支時自動將問題從「待辦事項」轉換為「進行中」 。

### 二、下載並整合程式碼版本控制工具（以 Gitlub 為例）

我們來動手下載 Gitlab for Jira cloud 的 Apps，並手動把 Jira 與 GitLab 進行連結，步驟如下：

1. 首先從專案 Board 點擊左邊功能區的 \[Project setting\]。

![下載並整合程式碼版本控制工具（以 Gitlub 為例） 示意圖](./image-03.webp)

\2. 點擊左邊功能區的 \[App\]。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 2）](./image-04.webp)

\3. 我們沒有下載太多 Apps，所以不會有太多選擇，可以從右邊出現的 <strong>No Apps available to modify fields</strong>下方看到\[Learn more\]和\[Discover Apps\]，我們點擊 <strong>\[Discover Apps\]</strong>。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 3）](./image-05.webp)

\4. 我們會跳轉到 [Atlassian Marketplace](https://marketplace.atlassian.com/) 網頁，從 Banner 的 Explore Apps for Atlassian products 下方，輸入 GitLab 後按搜尋。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 4）](./image-06.webp)

\5. 從 Search results 中會看到 <strong>GitLab for Jira Cloud</strong> 和 <strong>Gitlab Jira integration</strong>，我的個人GitLab 是雲端版本，所以我選擇 <strong>GitLab for Jira Cloud</strong>，若你的 GitLab 地端的就要選擇<strong>Gitlab Jira integration</strong>。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 5）](./image-07.webp)

\6. 進到 <strong>GitLab for Jira Cloud</strong>詳情頁面後，按下 \[Get it now\]。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 6）](./image-08.webp)

\7. 進到設定連結 Jira 的頁面，我的設定如下：

- 看到 \[Select a site to install this App\] 欄位，從下拉式選單中找到你建的專案所屬的 Site URL ，即是 Domainname.atlassian.net。
- 選擇好 URL 下方會自動出現該 URL 中可以跟 GitLab 連動的產品，包括 Jira Service Desk（即 Jira Service Managemant) 和 Jira Software。
- 點擊 \[Install App\]

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 7）](./image-09.webp)

\8. 你已下載了 <strong>GitLab for Jira Cloud</strong> App，即刻點擊 \[Get started\]。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 8）](./image-10.webp)

\9. 進入 Welcome to GitLab for Jira 設定畫面，到了這裡我們就要準備跟 GitLab 做連結啦！！選項有 GitLab.com(SaaS) 和 GitLab(Self-managed)，我是用雲端版本所以選 <strong>GitLab.com(SaaS)</strong>。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 9）](./image-11.webp)

\10. 點擊 Get Started，我們要開始設定啦

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 10）](./image-12.webp)

<code>如果你不是 Jira administrator 就只能看到畫面上的 added，而不會看到 Get Started</code>

\11. 好像又看到和 9. 一樣的畫面，我仍再選擇一次 <strong>GitLab.com(SaaS)</strong>，再按下\[Save\]。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 11）](./image-13.webp)

\12. 需要登入你的 GitLab 帳號，我們點擊 \[Sign in to GitLab\]。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 12）](./image-14.webp)

\13. 我們進到 User Setting 授權的畫面 ，看到 Authorize GitLab for Jira App to use your account ? 的對話框，我們按下 \[Authorize\]。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 13）](./image-15.webp)

\14. 進到 GitLab for Jira Configuration 畫面，因為我們尚未連結任何一個 GitLab 土group，因此我們要在這裡按下 \[Link groups\]。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 14）](./image-16.webp)

\15. 在 Link groups 彈跳式對話框中，我們透過搜尋我的 GitLab中，找到我要的 group \[python-learning\]，按下 \[Link\]就會看到我們成功連結\[Python-learning\] 。

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 15）](./image-17.webp)

![下載並整合程式碼版本控制工具（以 Gitlub 為例）（圖 16）](./image-18.webp)

<code>如果你不是 Site administrator 就不能成功連結 group。</code>

<code>恭喜你成功下載 Gitlab for Jira cloud 的 Apps，並手動把 Jira 與 GitLab 進行連結啦！</code>

#### 作者介紹

![作者介紹 示意圖](./image-19.webp)

> <em>想知道更多</em>

---

[身為 Jira 管理員依使用者需求整合 Apps 應用程式（2）以 Gitlub 為例(2024 iThome 鐵人賽 IT管理 第 29篇)](https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E4%BE%9D%E4%BD%BF%E7%94%A8%E8%80%85%E9%9C%80%E6%B1%82%E6%95%B4%E5%90%88-apps-%E6%87%89%E7%94%A8%E7%A8%8B%E5%BC%8F-2-%E4%BB%A5-gitlub-%E7%82%BA%E4%BE%8B-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-29%E7%AF%87-c1ef6a8cc650) 原文發表於 Medium。
