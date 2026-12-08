---
title: "[FAQ]-管理員如何掌握 Atlassian Cloud 產品更新"
description: "作為 Atlassian Cloud 管理員，您可以通過以下方式掌握 Atlassian Cloud 產品的更新資訊："
category: blog
date: 2025-01-02
cover: ./image-01.webp
tags: ["產品更新", "Jira 管理員", "FAQ"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/faq-%E7%AE%A1%E7%90%86%E5%93%A1%E5%A6%82%E4%BD%95%E6%8E%8C%E6%8F%A1-atlassian-cloud-%E7%94%A2%E5%93%81%E6%9B%B4%E6%96%B0-d51c7c7a8f68"
---

![管理員如何掌握 Atlassian Cloud 產品更新](./image-01.webp)

作為 Atlassian Cloud 管理員，您可以通過以下方式掌握 Atlassian Cloud 產品的更新資訊：

<div class="toc"><p class="toc__title">目錄</p><ol><li>查看 Atlassian Roadmap</li><li>查看 Atlassian Cloud Blog</li><li>檢查管理員中心 Administration</li><li>版本追蹤與沙盒環境 (Premium or Enterprise plan)</li><li>常見問題</li></ol></div>

### 1. 查看 Atlassian Roadmap

- 查看 [Atlassian Cloud Roadmap](https://www.atlassian.com/roadmap/cloud) 頁面，了解即將推出的功能以及產品的未來方向。
- 輸入 email 訂閱後，每季度會收到電子郵件重點介紹新發布的功能與更新時間範圍。
- 可根據產品、分類或狀態篩選查詢。

![查看 Atlassian Roadmap 示意圖](./image-02.webp)

### 2. 查看 Atlassian Cloud Blog

- 進入 [Atlassian Cloud Blog](https://confluence.atlassian.com/cloud/blog/2024/12/atlassian-cloud-changes-dec-23-to-dec-30-2024#AtlassianCloudchangesDec23toDec30,2024-jira) 頁面，檢視最新版本的功能更新。
- 可根據日期與產品分類查詢所需的更新記錄。

![查看 Atlassian Cloud Blog 示意圖](./image-03.webp)

### 3. 檢查管理員中心 Administration

- 在 Jira Cloud 的 <strong>Administration &gt; Products &gt; Product updates</strong> 區域，檢視近期更新資訊，包括新功能與變更提示。
- 可根據產品、狀態或變更類型篩選。

![檢查管理員中心 Administration 示意圖](./image-04.webp)

### 4. 版本追蹤與沙盒環境 (Premium or Enterprise plan)

- 若您的訂閱版本為 Premium 以上，可以選擇版本追蹤的類型  
   <strong>Administration &gt; Products &gt; Release tracks &gt; Change track</strong>

![版本追蹤與沙盒環境 (Premium or Enterprise plan) 示意圖](./image-05.webp)

- 選擇何時將變更和新功能添加到您的產品中。[Explore release tracks](https://confluence.atlassian.com/x/mdjCP)

<strong>👉 連續發佈 (Continuous track)：</strong>  
變更會在可用時立即添加。如需查看變更，請前往<strong>產品更新 (</strong>[Product updates](https://admin.atlassian.com/o/f886f672-0d5b-4d8a-a844-5bd33411d379/changelog)<strong>)</strong>。

<strong>👉 整合發佈 (Bundled track)：</strong>  
變更會以批量形式每月推出一次。如需查看變更，請選擇下一個發佈日期。將於統一在每月第二個星期二批量變更，若您有使用沙盒環境（Sandbox），可於前一個月在 Sandbox 提前檢視或測試變更。

<strong>👉 預覽發佈 (Preview track)：</strong>  
若您有使用沙盒環境（Sandbox）整合變更會提前添加到沙盒環境中。如需查看變更，請選擇下一個發佈日期。

![版本追蹤與沙盒環境 (Premium or Enterprise plan)（圖 2）](./image-06.webp)

- 若選擇 Bundled 並且啟用 Sandbox，未來將會分別收到兩封 email 通知信，一封是 Sandbox 的變更內容，一封是 Production 的變更內容

<strong>👉</strong> Sandbox 變更內容通知信：將會在每月的第二個星期二收到，該信件中內容已變更完成可立即查閱與測試。

<strong>👉</strong> Production 變更內容通知信：將會在每月的第二個星期五收到，該信件內容將會在下一個月的第二個星期二進行變更。

<strong>👉</strong> 注意：每個站點的變更內容會有所不同，因為每個變更功能在每個站點推出的時程會有所差異，所以依據收到的信件通知與自己站點的 Product update 頁面是最準確的。

![版本追蹤與沙盒環境 (Premium or Enterprise plan)（圖 3）](./image-07.webp)

### 5. 常見問題

1. 當新功能 Release 一定會被強制調整嗎？  
   ✏️ 一般來說是的，除非該功能有標記 EAP (Early Access Programs) ，表示有參與搶先體驗計畫的客戶才會被變更，但未來是否強制變更到貴公司的站點可以查詢管理後台 (Admin &gt; Products &gt; Product updates)。
1. 被強制調整的時間有確切的時間嗎？  
   ✏️ 每個站點的變更時間都不同，因為原廠會在某一段時間上線，然後逐步在每個站點反應變更，並非全球客戶都在同一時間點變更，所以每個站點確切的時間點是要依據各站點的後台顯示的日期。
1. 能否調整回來舊版的功能呢？  
   ✏️ 目前詢問過原廠，若功能上線後是無法自行變更回舊版，雲端的功能上線都會被強制變更至最新版，沒有退版的權限。唯一的可能是該功能若收到很多抱怨或漏洞，原廠可能會再經過改善優化該功能。

透過上述方式，Jira Cloud 管理員可以全面掌握產品的最新變更與未來方向，確保團隊隨時準備好迎接新功能的應用。同時，結合沙盒環境的預覽與測試能力，能降低更新帶來的潛在影響，讓工作流程更順暢、高效。建議管理員定期檢視更新資訊，主動關注站點的版本狀態，充分利用 Atlassian 提供的資源，助力團隊保持競爭力。

---

[\[FAQ\]-管理員如何掌握 Atlassian Cloud 產品更新](https://medium.com/titansoft-atlassian-consultant/faq-%E7%AE%A1%E7%90%86%E5%93%A1%E5%A6%82%E4%BD%95%E6%8E%8C%E6%8F%A1-atlassian-cloud-%E7%94%A2%E5%93%81%E6%9B%B4%E6%96%B0-d51c7c7a8f68) 原文發表於 Medium。
