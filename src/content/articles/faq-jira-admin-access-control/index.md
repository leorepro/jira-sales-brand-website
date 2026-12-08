---
title: "[FAQ]-Jira 管理員如何進行控管權限：避免用戶未經同意新增產品或用戶，造成預算增加"
description: "當企業規模逐漸成長，最容易在 Atlassian Cloud 遇到的一個隱性風險，就是使用者自行啟用新 App（例如 Jira Product Discovery、Bitbucket）或自行邀請他人加入 Jira 專案。"
category: blog
date: 2025-07-01
cover: ./image-01.webp
tags: ["Jira", "Jira 管理員", "權限控管", "FAQ"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E6%8A%80%E8%A1%93%E5%82%B3%E6%95%99%E5%A3%AB-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E5%A6%82%E4%BD%95%E9%80%B2%E8%A1%8C%E6%8E%A7%E7%AE%A1%E6%AC%8A%E9%99%90-%E9%81%BF%E5%85%8D%E7%94%A8%E6%88%B6%E6%9C%AA%E7%B6%93%E5%90%8C%E6%84%8F%E6%96%B0%E5%A2%9E%E7%94%A2%E5%93%81%E6%88%96%E7%94%A8%E6%88%B6-%E9%80%A0%E6%88%90%E9%A0%90%E7%AE%97%E5%A2%9E%E5%8A%A0-63939e9efbd5"
---

![Jira 管理員如何進行控管權限：避免用戶未經同意新增產品或用戶，造成預算增加](./image-01.webp)

當企業規模逐漸成長，最容易在 Atlassian Cloud 遇到的一個隱性風險，就是使用者自行啟用新 App（例如 Jira Product Discovery、Bitbucket）或自行邀請他人加入 Jira 專案。

這不僅會導致預算無預警暴增、管理權限失控，甚至有可能讓外部人士存取到你的機敏資料。

本篇文章將針對 Jira 系統管理員與 IT 人員，從 <strong>基礎設定 → 進階控管</strong> 角度出發，教你怎麼從源頭建立防線，避免權限失控。

<div class="toc"><p class="toc__title">目錄</p><ol><li>理解 Atlassian Cloud 的三層存取架構</li><li>基本控管：User Access 設定</li><li>防止用戶啟用新 App：App Requests 審核機制</li><li>進階安全政策：使用 Atlassian Guard 限制登入與帳號管理</li><li>常見誤解：Approved domains 不等於登入限制</li><li>建議流程</li><li>參考資料與原廠連結</li></ol></div>

### 一、理解 Atlassian Cloud 的三層存取架構

在 Atlassian Cloud 中，帳號與網站的結構可分為三層：

![理解 Atlassian Cloud 的三層存取架構 示意圖](./image-02.webp)

<strong>重點：</strong> 就算某人能登入你的網站（Site），只要沒加入 App（Product）、沒被授權，就看不到任何內容。

### 二、基本控管：從 User Access 設定開始

請到：<strong>Admin &gt; Directory &gt; User access settings</strong>  
 這裡是防止亂邀請與用戶自動加入 App 的第一道防線，分成三個 tab：

在 Atlassian Cloud 管理後台中，你可以透過 <strong>User Access</strong> 頁面設定誰有權限存取各個 <strong>Apps（原 Products）</strong>，並防止使用者未經授權就加入 Jira、Confluence 等應用。

進入路徑：

- <strong>Admin &gt; Apps&gt; User access settings</strong>

![基本控管：從 User Access 設定開始 示意圖](./image-03.webp)

這個頁面下分為三個管理分頁（tabs）：

#### 1. Approved domains

這裡可以設定哪些公司信箱網域（例如 <code>@yourcompany.com</code>）的使用者，可以被自動信任與加入組織，通常會搭配「自動加入 app」的功能使用。

✅ <strong>建議做法：</strong>  
 僅設定公司內部正式網域，避免如 <code>gmail.com</code> 這類開放網域，減少風險。

將需要設定給予權限的產品 Role 地方設為「User」，並且把 Admin Approval 的 Required 勾選起來，由管理員確認該為用戶是否需要加入；其他產品的 Role 則設為 None，以避免增加其他產品的授權數量。

![Internal domain app access setting](./image-04.webp)
<em>Internal domain app access setting</em>

✅ <strong>建議做法：</strong>  
 針對 Any domain 的設定，可以將所有產品的 Role 設定為 None，以避免增加其他產品的授權數量。

![Any domain app access setting](./image-05.webp)
<em>Any domain app access setting</em>

#### 2. User invites

你可以決定誰有權限邀請新使用者加入你的 Atlassian Cloud 站點。

- 預設情況下，所有已加入組織的使用者都可以邀請其他人
- 你可以限制只有 <strong>Admins</strong> 有權邀請新成員

✅ <strong>建議做法：</strong>  
 將邀請權限限制給管理員，防止部門成員自行擴大團隊規模，導致授權成本不透明。

![User invites 示意圖](./image-06.webp)

#### 3. Invitation links

這裡可以開啟或關閉「開放式邀請連結」功能，允許你建立一個 invite link，讓外部人員透過連結快速註冊帳號並加入組織。

- 適合短期內 onboarding 大量員工或專案協作夥伴
- 風險在於連結若被外流，可能會造成未經控管的使用者加入

✅ <strong>建議做法：</strong>  
 平時保持關閉，僅在特殊情境（例如公司 onboarding）才短暫開啟並設有效期限。

![Invitation links 示意圖](./image-07.webp)

以上三個分頁，搭配每個 App 下的「Access 設定」，就能建立起一層基本的使用者控管網，避免無預警的人數增加。

### 三、防止用戶啟用新 App：App Requests 設定

用戶可能透過以下方式請求啟用新的 App：

- 首次登入導引頁面（Welcome screen）上的 app 推薦
- 左上角 App 九宮格裡的「Try other Atlassian apps」選單
- 點到尚未啟用產品的連結（例如其他人邀請開啟 Jira Product Discovery 專案）

請到：<strong>Admin &gt; Security &gt; App requests</strong>

有兩個選項：

1. <strong>Require admin review（建議）</strong>：使用者請求後，需管理員審核才會啟用
1. <strong>Allow new apps</strong>：所有人可自由啟用

✅ 建議：選擇 Require admin review，保留控管權限。

![防止用戶啟用新 App：App Requests 設定 示意圖](./image-08.webp)

注意：此功能適用於以下方案，參考來源：[Update app request settings](https://support.atlassian.com/organization-administration/docs/update-product-request-settings/)

```text
Teamwork Collection Enterprise (excludes Loom)
Jira Enterprise
Jira Service Management Enterprise
Confluence Enterprise
Trello（若有 Enterprise Plan）
Bitbucket Premium
```

若非適用方案，將無法設置並會看到需要升級的提醒訊息，如下圖：

![防止用戶啟用新 App：App Requests 設定（圖 2）](./image-09.webp)

### 四、進階安全政策：使用 Atlassian Guard 限制登入與帳號管理

要做到真正限制「誰能登入」你的 Jira Cloud 網站，必須使用 <strong>Atlassian Guard</strong>。

Guard 功能包括：

- 設定允許登入的信箱網域
- 停用自助註冊，防止個人帳號亂入
- 整合 SSO（SAML）與 SCIM，自動同步/移除帳號
- 設定登入政策，只允許公司帳號登入指定網站

### 五、常見誤解：Approved domains 不等於登入限制

很多人會以為「我在 Approved domains 加了 @acme.com，就代表外部人不能進來」。

<strong>錯誤！</strong>  
 Approved domains 只能幫助同網域用戶更快加入組織，但無法限制誰能登入網站。

![常見誤解：Approved domains 不等於登入限制 示意圖](./image-10.webp)

請參考下表更詳細「Approved domains」與 Guard 的差異

![、](./image-11.webp)
<em>、</em>

有些管理員可能會覺得「User Access 裡的 Approved domains 就可以限制信箱了啊」，但其實這個設定<strong>只影響使用者是否可以自動加入 Apps</strong>，並<strong>無法真正阻止其他網域的帳號登入你們的 Cloud 網站</strong>。

若要做到「只有公司信箱能登入」，或完全禁用 Atlassian ID 的自助註冊，還是需要啟用 <strong>Atlassian Guard</strong>（原 Atlassian Access）來設定登入政策、SSO 與帳號同步。

### 六、建議流程

為避免權限亂象與帳號暴增，建議按下列順序建立控管：

1. 關閉自動加入，避免自動加入 app
1. 關閉/限制 user invites 與 invitation links
1. 設定 App requests 為 require admin review
1. 啟用 Guard 並設 Login Policy 限制登入
1. 使用 SCIM/SSO 做帳號同步與清除

### 七、參考資料與原廠連結

- [Control how users get access to apps](https://support.atlassian.com/user-management/docs/control-how-users-get-access-to-products/)
- [Update app request settings](https://support.atlassian.com/organization-administration/docs/update-product-request-settings/)
- [Atlassian Guard（原 Access）介紹](https://www.atlassian.com/software/guard)

---

[\[FAQ\]-Jira 管理員如何進行控管權限：避免用戶未經同意新增產品或用戶，造成預算增加](https://medium.com/titansoft-atlassian-consultant/%E6%8A%80%E8%A1%93%E5%82%B3%E6%95%99%E5%A3%AB-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E5%A6%82%E4%BD%95%E9%80%B2%E8%A1%8C%E6%8E%A7%E7%AE%A1%E6%AC%8A%E9%99%90-%E9%81%BF%E5%85%8D%E7%94%A8%E6%88%B6%E6%9C%AA%E7%B6%93%E5%90%8C%E6%84%8F%E6%96%B0%E5%A2%9E%E7%94%A2%E5%93%81%E6%88%96%E7%94%A8%E6%88%B6-%E9%80%A0%E6%88%90%E9%A0%90%E7%AE%97%E5%A2%9E%E5%8A%A0-63939e9efbd5) 原文發表於 Medium。
