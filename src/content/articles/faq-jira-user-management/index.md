---
title: "[FAQ]-身為 Jira 管理員如何進行使用者管理 User Management 產品使用的邀請、查詢、停用或刪除（2024 iThome 鐵人賽 IT 管理第 16 篇）"
seoTitle: "Jira 使用者管理教學：邀請、查詢、停用與刪除"
description: "Jira 管理員必須具備的使用者管理能力，本篇文章將逐步協助你邀請使用者帳號、設定使用者群組、開通產品使用權限、查詢使用者狀態、停用使用者產品權限以及刪除使用者。"
category: blog
date: 2025-04-17
cover: ./image-01.webp
tags: ["Jira 管理員", "使用者管理", "FAQ", "iThome 鐵人賽"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/faq-%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E5%A6%82%E4%BD%95%E9%80%B2%E8%A1%8C%E4%BD%BF%E7%94%A8%E8%80%85%E7%AE%A1%E7%90%86-user-management-%E7%94%A2%E5%93%81%E4%BD%BF%E7%94%A8%E7%9A%84%E9%82%80%E8%AB%8B-%E6%9F%A5%E8%A9%A2-%E5%81%9C%E7%94%A8%E6%88%96%E5%88%AA%E9%99%A4-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it-%E7%AE%A1%E7%90%86%E7%AC%AC-16-%E7%AF%87-3b7f000a5ba4"
---

Jira 管理員必須具備的使用者管理能力，本篇文章將逐步協助你邀請使用者帳號、設定使用者群組、開通產品使用權限、查詢使用者狀態、停用使用者產品權限以及刪除使用者。

![身為 Jira 管理員如何進行使用者管理 User Management 產品使用的邀請、查詢、停用或刪除（2024 iThome 鐵人賽 IT 管理第 16 篇）](./image-01.webp)

此文章為 2024年 iThome 鐵人賽 IT 管理[身為 Jira 管理員，會解這 30 個問題是很正常的！](https://ithelp.ithome.com.tw/users/20162673/ironman/7236)系列 [第 16 篇](https://ithelp.ithome.com.tw/articles/10361234)

<code>今天想要來跟大家分享如何邀請、查詢、停用或刪除使用者</code>

#### 一、邀請使用者帳號加入並開通產品權限

1. 前往您網站的管理員：admin.atlassian.com。如果您是多個網站的管理員或組織管理員，請按一下網站的名稱和 URL 以開啟該網站的管理員。
1. 選擇 Jira 右上角 齒輪 ⚙️ Settings 設定 → User Management 使用者管理

![邀請使用者帳號加入並開通產品權限 示意圖](./image-02.webp)

\3. 從使用者清單頁面選擇 <strong>Invite users</strong> 邀請使用者。

![邀請使用者帳號加入並開通產品權限（圖 2）](./image-03.webp)

\4. 設定受邀者的資料

- 輸入你希望使用者登入時使用的電子郵件地址（您可以一次輸入多個電子郵件地址，也可以使用空格或逗號輸入一串電子郵件地址）。
- 從產品存取清單中選擇產品。當用戶收到邀請時，我們會將用戶新增到您選擇的產品的群組中，以便您隨時可以更改它們。
- 選擇您希望這些使用者在您的網站上擁有的角色。
- 將使用者新增至到其他群組。

![邀請使用者帳號加入並開通產品權限（圖 3）](./image-04.webp)

- 邀請完帳號後，可設定發送個人化 Send invitation 電子郵件給受邀者。
- 若不想發送邀請訊息，可選擇取消「<strong>Send invitation 發送電子郵件</strong>」的選項。（但大部份的邀請都建議有 <strong>Send invitation</strong>，除非是 Migration 專案如 Data Center 遷移到 Cloud）
- 點擊 <strong>Invite users</strong> 邀請用戶，完成邀請工作。

![邀請使用者帳號加入並開通產品權限（圖 4）](./image-05.webp)

#### 二、建立身份群組 Group

（一）Org admin 組織管理員

是 Jira 最高管理員，而此群組也是 Jira 預設的群組，不必手動設定。只需要在邀請帳號進來環境並分配產品權限時，在最下方 <strong>Group membership</strong> 空格中搜尋 <strong>Org</strong> ，即可自動叫出 <strong>Org admin，這些受邀帳號即可具有 Org admin 權限。</strong>

![建立身份群組 Group 示意圖](./image-06.webp)

（二）設定 <strong>User group</strong> 使用者群組

如上述 一、邀請使用者加入 的流程 1. 和 2.

1. 前往您網站的管理員：admin.atlassian.com。如果您是多個網站的管理員或組織管理員，請按一下網站的名稱和 URL 以開啟該網站的管理員。
1. 選擇 Jira 右上角 齒輪 ⚙️ Settings 設定 → User Management 使用者管理
1. 點擊左邊的 Group 群組，再點擊右邊的 Create group 創立新群組。

![建立身份群組 Group（圖 2）](./image-07.webp)

\4. 在 <strong>Group’s name</strong> 填寫 Group 的名稱，例如：建立 「Jira Admins」，並在 <strong>Group’s members</strong> 邀請已需要具備 Jira Admins 權限的使用者帳號，可依群組權限在 <strong>Group’s description</strong> 來描述定義，結束後按下 <strong>Create</strong>。

![建立身份群組 Group（圖 3）](./image-08.webp)

\5. 來到該 Group 的管理畫面（如下方右圖所示），可以看到 <strong>Group menbers 2</strong> 、<strong>Product access 0</strong> ，Members （受邀帳號清單）以及空白的 <strong>Group product access</strong>。我們需要新增這個群組內的產品使用權限，被加入這個群組的帳號，才能統一擁有產品權限，因此，請再按下 <strong>Add product。下方右圖所示，我們來到產品權限分配的畫面，先進行 Jira 的產品授權分配，勾選完成就按下 。</strong>

![建立身份群組 Group（圖 4）](./image-09.webp)

\6. 除了 Jira 外，也手動把需要開啟管理員權限的產品都設定好，如 Confluence 的 User access admin、Project admin；JSM 的 User access admin 等，設定完成別忘了按 <strong>Grant access</strong> 。若還有其他產品要設定就以此類推。

![建立身份群組 Group（圖 5）](./image-10.webp)

\7. 回到該 Group 群組內的管理畫面，即可完成設定。

![建立身份群組 Group（圖 6）](./image-11.webp)

#### 三、查詢使用者狀態

1. 選擇 Jira 右上角 齒輪 ⚙️ <strong>Settings 設定</strong> → <strong>User Management 使用者管理</strong>

![查詢使用者狀態 示意圖](./image-12.webp)

\2. 進入 <strong>User Management 使用者管理</strong>畫面中

![查詢使用者狀態（圖 2）](./image-13.webp)

\3. 直接查看使用者清單的 <strong>Status，項目分為：</strong>

- Invited (invitation not sent) 已邀請（未發送邀請） — 使用者已建立並新增至您的組織，但尚未向他們發送電子郵件邀請。
- Invited 已邀請– 使用者已建立並新增至您的組織，並且已向他們發送電子郵件邀請。他們造訪您的某一產品後，其狀態將變更為「活動」。
- Active 活躍– 使用者至少活躍於他們有權訪問的產品之一。
- Suspended 已暫停– 該使用者已在您的組織內刪除其產品存取權限。他們的存取權限可以隨時重新啟動。他們可能仍然可以訪問其他組織的其他產品。
- Deactivated 已停用– 該使用者由組織管理員管理並已停用。他們無法登入任何組織中的任何 Atlassian 產品。

#### 三、停用或刪除使用者帳號

Org. Admin 組織管理員可以 <strong>Delete 刪除</strong>或 <strong>Deactivate 停用</strong> User 帳戶。

- 當 User 帳號被刪除或停用時，該帳號用戶即失去對 Jira Cloud 和所有其他 Atlassian 服務的存取權限，Atlassian 也將停止為其帳戶計費。
- 被 Org. Admin 停用的帳戶，該帳戶的個人資料仍會保留在 Atlassian 系統中，管理員可以隨時重新啟用其帳戶。
- 被 Org. Admin 刪除的帳戶，該帳戶的個人資料會從 Atlassian 系統中被刪除，任何人都無法重新啟動其帳戶。不用擔心被刪除用戶所創建的內容會消失，刪除的僅是個人資料，其 Page、Issues 和 Commits都會保留。  
   <code>注意：一旦刪除該帳戶，Atlassian 將停用該帳戶 14 天。在此期間，仍可以取消刪除。 14天後，該帳戶將永久刪除，帳戶名稱將在產品中替換為 \[Former user 前用戶\]（如下圖所示）。該帳戶將不再出現在 \[User 使用者\]或 \[Managed accounts 託管帳戶\]中。</code>

因此，我們會建議客戶，可以先停用不須使用的帳戶，以免因為 User 名稱變成 Former user，而難以查詢歷史資料。

![停用或刪除使用者帳號 示意圖](./image-14.webp)

（一）手動刪除帳號步驟：

1. 請造訪 admin.atlassian.com。如果您有多個組織，請選擇您的組織。
1. 選擇 <strong>Directory 目錄</strong> → <strong>Managed accounts 託管帳戶</strong>。
1. 選擇您要刪除的帳號。
1. 選擇更多操作選單 (•••)。
1. 選擇 <strong>Delete account 刪除帳戶</strong>並按照提示操作。

若要取消已計劃的帳戶刪除：請依上述刪除帳戶步驟進行到 2.，再選擇您要 <strong>Cancel deletion取消刪除</strong> 的帳戶，按照提示操作即可。

註1：使用 SAML SSO 的管理員，請先從您的身分提供者中刪除該用戶，然後再刪除他們的帳戶。如果您不從身分提供者中刪除用戶，他們的 Atlassian 帳戶將再次創建，並且他們仍然能夠登入。  
註2:透過 Google Workspace 管理用戶，請從 Google Workspace 移除該用戶。然後 [聯絡支援人員](https://support.atlassian.com/) 請求刪除用戶帳戶。

（二）手動停用帳戶步驟：

1. 請造訪 admin.atlassian.com。如果您有多個組織，請選擇您的組織。
1. 選擇 <strong>Directory 目錄</strong> → <strong>Managed accounts 託管帳戶</strong>。
1. 選擇您要停用的帳號。
1. 選擇 <strong>Deactivate account停用帳戶</strong>並依照指示操作。  
   若要重新啟動帳戶：請依上述停用帳戶步驟進行到 2.，再選擇您要 <strong>Reactivate account重新啟動帳戶</strong> 的帳戶，按照提示操作即可。

> <strong><em>看完文章有任何問題嗎？</em></strong>

---

[\[FAQ\]-身為 Jira 管理員如何進行使用者管理 User Management 產品使用的邀請、查詢、停用或刪除（2024 iThome 鐵人賽 IT 管理第 16 篇）](https://medium.com/titansoft-atlassian-consultant/faq-%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E5%A6%82%E4%BD%95%E9%80%B2%E8%A1%8C%E4%BD%BF%E7%94%A8%E8%80%85%E7%AE%A1%E7%90%86-user-management-%E7%94%A2%E5%93%81%E4%BD%BF%E7%94%A8%E7%9A%84%E9%82%80%E8%AB%8B-%E6%9F%A5%E8%A9%A2-%E5%81%9C%E7%94%A8%E6%88%96%E5%88%AA%E9%99%A4-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it-%E7%AE%A1%E7%90%86%E7%AC%AC-16-%E7%AF%87-3b7f000a5ba4) 原文發表於 Medium。
