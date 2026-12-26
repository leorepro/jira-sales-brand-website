---
title: "[技術傳教士]-Confluence 的 Slack 通知去哪了？改用 /confluence connect，以及兩種連不上的情況"
seoTitle: "Confluence Slack 通知：/confluence connect 設定與排錯"
description: "Confluence 頁面的 Send notification to Slack 不見了、/confluence connect 又回 doesn’t have access to this space？Slack 通知改從 Slack 端訂閱的 5 個步驟、連不上的 2 個原因，附常見問題。"
category: blog
date: 2026-11-27
cover: ./cover.webp
tags: ["技術傳教士", "Confluence", "Slack", "整合設定"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/confluence-slack-notification-confluence-connect-106b2010500c"
---

鈦坦科技是 Atlassian & Salesforce 的 Solution partner，我們提供授權客戶中文技術客服，本文章整理自眾多客戶中詢問的問題，看似 Bug 實則 Feature，我們跟客戶一起找到眉角一起進步。

客戶回報：原本他們設定好好的 Confluence 的 Slack 通知，其設定竟然不見了，還附上一張截圖。

Confluence 頁面的 Apps 選單，原本有一個「Send notification to Slack」。

![客戶截圖裡的舊選單：Apps 底下原本有 Slack Notifications。](./image-02.webp)
<em>客戶截圖裡的舊選單：Apps 底下原本有 Slack Notifications。</em>

現在不見了。

Space settings 的 Integrations 也翻過了，只剩 Application Links 和 RSS feeds。

![客戶空間設定裡的 Integrations：只剩 Application Links 和 RSS feeds。](./image-03.webp)
<em>客戶空間設定裡的 Integrations：只剩 Application Links 和 RSS feeds。</em>

客戶照官方文件，在 Slack 頻道打了 `/confluence connect <頁面網址>`，回來一句：

> <em>Sorry, it looks like Confluence Cloud for Slack doesn’t have access to this space.</em>

（app 也照文件啟用了，到底是誰沒有 access？）

先講結論：

- <strong>入口沒有壞，是搬家了。</strong>要持續收到某一頁或整個空間的更新，現在要在 Slack 頻道裡用 `/confluence connect` 訂閱。
- <strong>只是想把一頁丟到頻道一次</strong>，用頁面右上角的 Share 就好。
- <strong>connect 連不上</strong>，我實測找到兩個原因：頁面有檢視限制，或是網址格式不對。

以下是 2026 年 11 月 19、20 日，我在自己的站台實測的結果。

<div class="toc"><p class="toc__title">目錄</p><ol><li>Confluence 的 Slack 通知（Send notification to Slack）去哪了？</li><li>實測：同一個空間，為什麼有的頁面 connect 得上、有的不行？</li><li>找到失敗原因：頁面有檢視限制、網址沒有 space key</li><li>Confluence Slack 通知怎麼設？/confluence connect 的 5 個步驟</li><li>常見問題</li><li>延伸閱讀</li></ol></div>

## Confluence 的 Slack 通知（Send notification to Slack）去哪了？

簡單說：頁面和空間設定裡的 Slack 通知入口已經移除，改到 Slack 頻道用 `/confluence connect` 訂閱。

我把問題開給 Atlassian 原廠，回覆整理起來是這幾點：

- 頁面 Apps 選單和 Space settings → Integrations 裡的 Slack notifications 已經移除，連線改由 Slack 端管理。
- 把頁面分享到 Slack 頻道，入口整合到頁面右上角的 Share。這是一次性的分享，不是持續的通知。
- 官方文件〈[Use Slack and Confluence together](https://support.atlassian.com/confluence-cloud/docs/use-slack-and-confluence-together/)〉已過時，正在更新。
- 想再從 Confluence 端看、管理 Slack 連線的需求，原廠登記成 [CONFCLOUD-85312](https://jira.atlassian.com/browse/CONFCLOUD-85312)。需要這個功能的人，可以去投一票。

原廠給的做法，是在 Slack 頻道裡打 `/confluence connect <頁面或空間網址>`。

聽起來很簡單。

客戶就是照這樣做，然後撞牆。

所以我自己實測，紀錄如下～～

## 實測：同一個空間，為什麼有的頁面 connect 得上、有的不行？

1. 我開了一個新的 Slack 頻道，加入 Confluence Cloud for Slack，先打 `/confluence login` 確認登入，收到回覆是「You're already logged in」。
2. 接著照文件，輸入 `/confluence connect <頁面網址>`。它沒有直接建立連線，而是回了一個選單。

![打完 /confluence connect，先出現的是這個選單。](./image-04.webp)
<em>打完 /confluence connect，先出現的是這個選單。</em>

3. 點 Connect page，跳出的視窗已經帶好我貼的網址。按下 Done。

> <em>That link doesn’t match anything I can find on Confluence Cloud. Try copying the link again.</em>

換另一頁，一樣。

4. 換成 `viewpage.action?pageId=` 的網址格式，錯誤訊息變了：

> <em>Sorry, it looks like Confluence Cloud for Slack doesn’t have access to this space.</em>

跟客戶的錯誤，一字不差。

更怪的是，同一個空間，用空間網址連線卻成功了。

我一度以為是授權出了問題，把帳號登出、重新授權。

結果重新授權之後，同一頁，照樣連不上。

> 問題不在授權，在我挑的頁面。

## 找到失敗原因

### 一、That link doesn’t match anything，頁面有檢視限制

看到這個錯誤，先檢查頁面和它的上層頁面有沒有檢視限制。

連不上的那兩頁，本身沒有設任何限制。

但它們上面好幾層的一個頁面，設了檢視和編輯限制，只有幾個人看得到。檢視限制會往下繼承，所以這兩頁實際上也是受限的。

我換了一頁沒有任何限制的頁面，用一樣的方式連，十幾秒就成功了。

官方文件〈[Use Slack and Confluence together](https://support.atlassian.com/confluence-cloud/docs/use-slack-and-confluence-together/)〉有寫：同時設了檢視和編輯限制的內容，不會發 Slack 通知。我實測的結果是，這種頁面連訂閱都建不起來，錯誤訊息只寫「That link doesn’t match anything」，完全沒提到權限。

（錯誤訊息叫你重新複製連結。複製一百次也不會過。）

### 二、doesn’t have access to this space，網址沒有 space key

看到這個錯誤，先確認網址裡有沒有 `/spaces/<SpaceKey>/` 這一段。

同一頁、沒有任何限制，我用兩種網址各試一次：

- `/wiki/spaces/<SpaceKey>/pages/<PageID>`：成功。
- `/wiki/pages/viewpage.action?pageId=<PageID>`：doesn't have access to this space。

舊式的 `viewpage.action` 網址裡沒有 space key，錯誤訊息就是客戶看到的那一句。

所以遇到「doesn’t have access to this space」，先看一下你貼的是哪一種網址。打開頁面後，直接從瀏覽器網址列複製，通常就是帶 space key 的格式。

## Confluence Slack 通知怎麼設？/confluence connect 的 5 個步驟

在要接收通知的 Slack 頻道裡操作，頻道裡要先有 <strong>Confluence Cloud for Slack</strong>。

### 1. 確認授權

打 `/confluence login https://<site>.atlassian.net`。

已經授權過，會回「You’re already logged in」。還沒授權，會出現 Log in 按鈕，點下去會開啟這個頁面，按 Connect accounts，再在 Slack 的授權畫面按「允許」。

![還沒授權時，點 Log in 會來到這個頁面。](./image-05.webp)
<em>還沒授權時，點 Log in 會來到這個頁面。</em>

### 2. 叫出連線選單

打 `/confluence connect`。後面要不要帶網址都可以：帶了，等一下的視窗會幫你填好；沒帶，就在視窗裡貼。兩種我都實測成功過。

### 3. 選類型，貼網址，按 Done

點 Connect space 或 Connect page，網址用帶 space key 的格式，勾選要收的通知類型，按 Done。

![網址要是 /wiki/spaces/<SpaceKey>/pages/<PageID> 的格式。（站台名稱與 space key 已遮蔽）](./image-06.webp)
<em>網址要是 /wiki/spaces/&lt;SpaceKey&gt;/pages/&lt;PageID&gt; 的格式。（站台名稱與 space key 已遮蔽）</em>

### 4. 等成功訊息

按下 Done 後，我實測大約十幾秒，頻道會出現「added a page connection to this channel」；連空間則是「added a space connection」。

![頁面連線成功。空間名稱顯示成 undefined，但通知照樣送得到。](./image-07.webp)
<em>頁面連線成功。空間名稱顯示成 undefined，但通知照樣送得到。</em>

### 5. 確認訂閱、測試通知

打 `/confluence list` 可以看到所有訂閱，每筆都有 Edit subscription 和 Delete。

接著去改一下訂閱的頁面。我實測大約一分鐘，頻道就收到通知。

![圖裡更新的頁面，就是這篇文章的草稿。](./image-08.webp)
<em>圖裡更新的頁面，就是這篇文章的草稿。</em>

### 小提醒：/confluence logout 會登出所有站台，不要拿來排錯

我一開始懷疑是授權問題時，所以這樣做。

1. 打了 `/confluence logout`。
2. 它會先列出要斷開的站台，讓你確認。
3. 我綁了七個站台，七個全部列在上面，沒辦法只登出一個。
4. 登出之後，`/confluence whoami` 就一直停在「Thinking…」。要重新 login 授權，才恢復正常。

而且就像前面說的，重新授權並沒有解決頁面連不上的問題。

所以連不上的時候，先查頁面限制和網址格式，不要先登出。

## 常見問題

### 一、Confluence 的「Send notification to Slack」去哪了？

已經移除。要持續收到頁面或空間的更新，改在 Slack 頻道用 `/confluence connect` 訂閱；只想分享一次，用頁面右上角的 Share。

### 二、/confluence connect 出現「doesn’t have access to this space」怎麼辦？

先看網址格式。我實測時，這個錯誤來自 `viewpage.action?pageId=` 這種沒有 space key 的網址；改用 `/wiki/spaces/<SpaceKey>/pages/<PageID>` 就成功了。

### 三、「That link doesn’t match anything I can find on Confluence Cloud」是什麼意思？

我實測時，這個錯誤出現在有檢視限制的頁面，包含從上層頁面繼承的限制。複製連結再試一次不會有用，要先看頁面限制。

### 四、/confluence logout 會登出所有站台嗎？

會。它會列出你在 Slack 綁過的所有 Confluence 站台，確認後一次全部斷開，沒辦法只登出一個。

---

回頭看，功能本身其實沒有壞。

入口搬到 Slack，文件還停在舊版，錯誤訊息又完全不提權限和網址格式。

三件事疊在一起，就像壞了。

我自己也在授權這條路上繞了一圈。

最後發現，卡住的是上層頁面的一個檢視限制。

<em>本文依 2026 年 11 月的 Confluence Cloud for Slack 實測。</em>

## 延伸閱讀

- [Atlassian 官方文件：Use Slack and Confluence together](https://support.atlassian.com/confluence-cloud/docs/use-slack-and-confluence-together/)
- [CONFCLOUD-85312：Add ability to view and manage existing connections between Space and Slack](https://jira.atlassian.com/browse/CONFCLOUD-85312)
- [[技術傳教士] Jira Automation 最佳實踐與實戰｜打造高效、可控、AI 驅動的自動化架構](../jira-automation-best-practices/)

---

[\[技術傳教士\]-Confluence 的 Slack 通知去哪了？改用 /confluence connect，以及兩種連不上的情況](https://medium.com/titansoft-atlassian-consultant/confluence-slack-notification-confluence-connect-106b2010500c) 原文發表於 Medium。
