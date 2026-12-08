---
title: "[FAQ]Atlassian 組織管理員指南：如何設定 User Access Settings"
description: "Atlassian 提供了強大的組織管理工具，讓管理員能夠有效管理使用者的存取權限，確保團隊的安全性與效率。本篇文章將介紹 User Access Settings 的各項功能，以及如何設定這些權限。"
category: blog
date: 2025-04-02
cover: ./image-01.webp
tags: ["Jira", "Jira 管理員", "權限控管", "FAQ"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/atlassian-%E7%B5%84%E7%B9%94%E7%AE%A1%E7%90%86%E5%93%A1%E6%8C%87%E5%8D%97-%E5%A6%82%E4%BD%95%E8%A8%AD%E5%AE%9A-user-access-settings-f51c4f5366dd"
---

![Atlassian 組織管理員指南：如何設定 User Access Settings](./image-01.webp)

Atlassian 提供了強大的組織管理工具，讓管理員能夠有效管理使用者的存取權限，確保團隊的安全性與效率。本篇文章將介紹 <strong>User Access Settings</strong> 的各項功能，以及如何設定這些權限。

### 什麼是 User Access Settings？

<strong>User Access Settings</strong> 允許 Atlassian 組織管理員管理使用者如何存取組織內的各種產品（如 Jira、Confluence、Jira Service Management）。透過這些設定，你可以控制使用者是否需要特定驗證方式、哪些使用者可以加入組織，以及是否允許來賓存取。

### 進入 User Access Settings

1. 登入 Atlassian Admin。
1. 在上側選單中，點選 Product。
1. 在左側選單中，點選 User access settings。
1. 進入 <strong>User access settings</strong>，你會看到三個分頁：

- <strong>Approved domains</strong>
- <strong>User invites</strong>
- <strong>Invitation links</strong>

![進入 User Access Settings 示意圖](./image-02.webp)

### User Access Settings 的三大功能

### 1. Approved Domains（核准網域）

- 此功能可讓管理員設定允許哪些網域的使用者自動加入組織，而無需手動邀請。
- 適合企業內部使用，確保只有特定網域的員工可以存取組織的 Atlassian 產品。

![Approved Domains（核准網域） 示意圖](./image-03.webp)

<strong>設定步驟</strong>

1. 進入 <strong>User access settings &gt; Approved domains</strong>。
1. 點擊 <strong>Add domain</strong>，輸入要核准的網域。
1. 選擇要授予該網域使用者的產品角色。
1. 如果要批准訪問該產品的請求 ，請選中 Required 選框。如果您取消選取此選框，則已批准域中的使用者可以立即加入您的產品。。
1. 設定是否在有新使用者加入時通知組織管理員。
1. 儲存設定。

<strong>注意</strong>

- 若網域為公共信箱（如 <code>gmail.com</code>），建議謹慎核准，以避免未經授權的存取。
- 可設定「任何網域」的存取請求，決定未核准網域的使用者是否能申請存取組織。

### 2. User Invites（使用者邀請）

- 可以允許使用者邀請其他人使用的產品。
- 可針對不同產品設定不同的邀請選項。

![User Invites（使用者邀請） 示意圖](./image-04.webp)

<strong>設定步驟</strong>

1. 進入 <strong>User access settings &gt; User invites</strong>。
1. 從每個產品的 Existing user permissions （現有使用者許可權 ） 列中選擇一個選項。如果您不希望使用者能夠邀請他人使用該產品，請選擇「不允許邀請」。組織管理員和使用者訪問管理員（集中式使用者管理體驗）仍將能夠邀請使用者。。
1. 儲存設定。

![各選項說明與使用時機](./image-05.webp)
<em>各選項說明與使用時機</em>

### 3. Invitation Links（邀請連結）

- 允許管理員產生可共享的邀請連結，供使用者自行點擊註冊加入組織。
- 當你共用邀請連結時，任何人都可以使用它加入你選擇的產品。因此，你應該只與你信任的人共享連結。作為一項額外的安全措施，邀請連結將在 30 天后自動過期。此外，你可以隨時關閉邀請連結或重新生成新連結。。

![Invitation Links（邀請連結） 示意圖](./image-06.webp)

<strong>設定步驟</strong>

1. 進入 <strong>User access settings &gt; Invitation links</strong>。
1. 點擊 <strong>Create invitation link</strong>。
1. 打開要為其創建邀請鏈接的產品的切換開關。該鏈接將顯示在切換開關下方。
1. 複製邀請連結並將其共用給您想要授予該產品訪問許可權的人員。
1. 當您要取消邀請連結時，請關閉切換開關。使用者將無法再使用此邀請連結訪問您的產品。

<strong>注意</strong>

- 建議定期檢查並更新邀請連結，以確保安全性。
- 對於具有敏感存取權限的組織，建議使用手動邀請方式，以確保只有授權人員能夠存取。

### 總結

設定 <strong>User Access Settings</strong> 能夠有效強化組織安全性，確保只有授權的使用者能夠存取 Atlassian 產品。透過 <strong>Approved Domains、User Invites 和 Invitation Links</strong>，你可以靈活地控制使用者的加入方式。

如果你的團隊使用 Atlassian，建議定期檢查這些設定，確保符合最新的安全標準！

📌 參考官方文件：[Control how users get access to products](https://support.atlassian.com/user-management/docs/control-how-users-get-access-to-products/)

---

[\[FAQ\]Atlassian 組織管理員指南：如何設定 User Access Settings](https://medium.com/titansoft-atlassian-consultant/atlassian-%E7%B5%84%E7%B9%94%E7%AE%A1%E7%90%86%E5%93%A1%E6%8C%87%E5%8D%97-%E5%A6%82%E4%BD%95%E8%A8%AD%E5%AE%9A-user-access-settings-f51c4f5366dd) 原文發表於 Medium。
