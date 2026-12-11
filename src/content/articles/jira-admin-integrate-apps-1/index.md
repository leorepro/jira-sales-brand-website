---
title: "身為 Jira 管理員依使用者需求整合 Apps 應用程式（1）（2024 iThome 鐵人賽 IT管理 第 28 篇）"
seoTitle: "Jira 整合 Apps 應用程式教學（1）"
description: "本篇文章要分享的是： 一、為何需要整合 Apps二、Marketplace 介紹。三、如何安裝、管理 Apps"
category: blog
date: 2025-02-01
cover: ./image-01.webp
tags: ["iThome 鐵人賽", "Jira 管理員", "Marketplace Apps"]
author: "Gobby Chen"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E4%BE%9D%E4%BD%BF%E7%94%A8%E8%80%85%E9%9C%80%E6%B1%82%E6%95%B4%E5%90%88-apps-%E6%87%89%E7%94%A8%E7%A8%8B%E5%BC%8F-1-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-28-%E7%AF%87-b4b4a17f9b9f"
---

#### 本篇文章要分享的是： 一、為何需要整合 Apps。 二、Marketplace 介紹。 三、如何安裝、管理 Apps。

![身為 Jira 管理員依使用者需求整合 Apps 應用程式（1）（2024 iThome 鐵人賽 IT管理 第 28 篇）](./image-01.webp)

2024 iThome 鐵人賽 [IT管理](https://ithelp.ithome.com.tw/2023ironman/it-management) 類別文章

[<strong>身為 Jira 管理員，會解這 30 個問題是很正常的！</strong>](https://ithelp.ithome.com.tw/users/20162673/ironman/7236)<strong>系列</strong>

> <em>Jira 和 Confluence 連續三年蟬聯 Asynchronous tools 的一、二名，使用的人多，遇到使用問題的人也多，大家怎麼解呢？問 community？提問題單？還是就放著！  
> 從我加入新加坡商鈦坦科技成為 Atlassian Consultant，就常收到使用者提問，其中不乏重覆提問。我從中挑選 30 個使用 Jira 會遇到的問題、問題情境和建議解法撰寫成文章，希望更多使用者和 IT 管理者受益，進而聰明工作。（請放心沒有任何個資被透露）  
> 如果對文章分享內容有問題，也歡迎來信 gojira@titansoft.com.sg 指正</em>

本篇文章要分享的是：

<strong>一、為何需要整合 Apps</strong>

<strong>二、Marketplace 介紹</strong>

<strong>三、如何安裝、管理 Apps</strong>

### 一、為何需要整合 Apps

#### 關於 Apps 應用程式

又稱為 Add-on 附加元件 或 Plug-in 外掛程式。  
Jira 對於非同步溝通、進度追踪和專案管理是強大的工作平台，另一個優點是具備對內外部工具的開放性，也就是整合性，因為每個工作團所需要的工作流程、溝通方式、開發工具等不盡相同，因此，Atlassian 以高整合性來發展成全球第三方程式的生態系，可以在 [Atlassian Marketplace](https://marketplace.atlassian.com/search?hosting=cloud&product=jira) 上找到更多用於 Jira Cloud 的 Apps，來因應用戶各式不同的需求，以此補充或增強 Jira Cloud 功能。  
你也可以選擇開發出專屬的 Apps ，請參閱 [Jira 開發人員文件](https://developer.atlassian.com/display/JIRADEV/JIRA+Developer+Documentation)。

### 二、Marketplace 介紹

（一）Marketplace 簡介  
[Atlassian Marketplace](https://marketplace.atlassian.com/) 於 2012 年推出，是可協助客戶下載適合的 Apps，達到客製化 Atlassian 產品功能以滿足用戶需求，同時，讓具有軟體開發能力的團隊，在此銷售和分享自行開發出可增加 Atlassian 產品功能的 apps，進而商業化。

（二）Marketplace 好處

1. 易於存取： Atlassian 擁有超過 260,000 名客戶。在尋找應用程式時，Atlassian 會將所有用戶引導至 Marketplace。
1. 易於試用和購買：客戶可以使用 Atlassian [Universal Plugin Manager(UPM)](https://marketplace.atlassian.com/apps/23915/atlassian-universal-plugin-manager?tab=overview&hosting=datacenter) 直接從其產品介面存取 Marketplace 以安裝或購買應用程式。
1. Support 支援：使用 Marketplace 授權解決方案，讓使用者透過 Atlassian 為您的應用程式付費，簡化了各方的流程。在 my.atlassian.com，代理商和用戶都可以管理他們的授權，達成查看和管理計費帳戶、產品、訂單、報價、付款等。
1. 所有人的利潤：收入由開發商和 Atlassian 分配，Apps 可以增強 Atlassian 的產品，Marketplace 可以促進開發商的 Apps 銷售。  
   更多想成為 Atlassian 第三方開發商者，可詳見[這篇文章](https://developer.atlassian.com/platform/marketplace/)。

（三）可擴增的 Atlassian 產品分類

- Jira
- Confluence
- Jira Service Management
- Compass
- Bitbucket
- Bamboo
- Crowd
- Fisheye
- Crucible

![Marketplace 介紹 示意圖](./image-02.webp)

（四）功能分類  
許多 Apps 的功能涵蓋好幾個分類，分類只是方便查找。

![Marketplace 介紹（圖 2）](./image-03.webp)

1. 專案管理：簡化、管理和追蹤專案階段，例如：Jira Misc Workflow Extensions (JMWE)、eazyBI Reports and Charts for Jira、Checklists for Jira。
1. 管理工具：管理和配置 Atlassian 產品以滿足組織的需求，例如：ScriptRunner for Jira、OKR Board for Jira by Oboard 等。Jira 也有預設的 DashBoard 功能，若要啟用各種 Jira Gadget，請參閱[配置預設儀表板](https://confluence.atlassian.com/adminjiracloud/configuring-the-default-dashboard-776636251.html)。
1. 內容和傳播：透過內容創作、協作、溝通和推廣，例如：draw.io Diagrams &amp; Whiteboards、Google Drive Connector for Jira — Sheets, Docs, Slides。
1. 數據和分析：報告的數據管理和分析，例如：Power BI Connector for Jira等。
1. 軟體開發：開發、測試和部署軟體應用程式，例如：Git Integration for Jira (Azure DevOps, GitHub, GitLab)等。
1. IT支援與服務：適度協助，改善服務管理，例如：Status Time Reports — Time in Status等。
1. 設計和圖表：策劃和視覺化藝術、圖形和數位設計，例如：Custom Charts for Jira -Reports, Dashboards, Graphs &amp; Tables等。
1. 安全性和合規性：符合合規性要求和安全實踐，例如：SAML SSO Single Sign On — Jira SSO OAuth + User Sync等。
1. 人力資源與團隊建設：入職並激勵員工生產力，例如：Agile Retrospectives for Jira等。
1. 銷售和客戶關係：簡化銷售並管理客戶支援互動，例如：Connector for Salesforce &amp; Jira 等。

### 三、如何安裝、管理 Apps

上面有提到，UPM 是一個用於管理 Jira Apps 的 Apps。

<code>我好像繞口令喔 ╮(╯\_╰)╭</code>

它是由 Atlassian 自行開發放置在 Marketplace 供安裝的 Apps，你可以把 UPM 安裝在 Jira 中，達到以下好處：

- 從 Atlassian Marketplace 發現並安裝新的 Apps。
- 配置 Apps 的設定。
- 更新你所管理的 Apps。  
   更多資訊可參閱 [Universal Plugin Manager documentation](https://confluence.atlassian.com/upm/universal-plugin-manager-documentation-273875696.html)。

#### （一）如何安裝 Apps

為了鼓勵鼓勵大家安裝並使用 UPM ，我就以安裝此 Apps 來示範安裝步驟：

1. 必須是 Jira 管理員。
1. 直接從 Issue 介面中，尋找並嘗試新的 Atlassian Marketplace 應用程式。點選 Issue summary 的 (…)，選擇 Add apps。

![（一）如何安裝 Apps 示意圖](./image-04.webp)

![（一）如何安裝 Apps（圖 2）](./image-05.webp)

\3. 在搜尋欄中填入 Apps <strong>Universal plugin manager</strong> 名稱，按下搜尋。

![（一）如何安裝 Apps（圖 3）](./image-06.webp)

\4. 按下 Apps 的名稱後，進到 Apps 的資料介紹頁面，詳閱後按下 <strong>Try it free</strong>。

![（一）如何安裝 Apps（圖 4）](./image-07.webp)

\5. 確認是我們需要的 Apps 後，按下 Start free trial，Apps 大都提供 30 天的試用期。

![（一）如何安裝 Apps（圖 5）](./image-08.webp)

\6. 安裝完畢後，可以看到 Apps 的資料介紹頁面右上方，有顯示 <strong>Added</strong> 即是已安裝完成，我們點選 <strong>Manage App</strong>。

![（一）如何安裝 Apps（圖 6）](./image-09.webp)

除了上述的安裝步驟，你也可以直接到 Atlassian Marketplace 進行安裝。

#### （二）如何查詢已安裝的 Apps

1. 從 Jira 使用界面的右上方，找選擇設定(）。  
   選擇管理應用程式。  
   選擇使用者安裝或其他過濾器。  
   如果您是組織管理員，您也可以在組織中執行此操作。要查看應用程式列表：
1. 請造訪 admin.atlassian.com 如果您有多個組織，請選擇您的組織。  
   選擇產品。  
   對於您要查看的產品實例，選擇更多操作() &gt;管理應用程式。  
   選擇使用者安裝或其他過濾器。  
   取消應用程式訂閱  
   若要取消對某個應用程式的訂閱，請前往 「設定」 &gt; “應用程式” &gt; “管理應用程式”，選擇該應用程序，然後選擇 “取消訂閱”。
1. 使用產品事件（例如 Jira 問題建立）來觸發出站 Webhook 的應用程式在未經許可的情況下會繼續發送其事件。
1. 若要刪除所有資料並停止出站 Webhook，請解除安裝應用程式。了解有關卸載應用程式的更多資訊。
1. 查看 Jira 應用程式審核日誌  
   審核日誌顯示與 Jira Cloud 網站上的應用程式相關的管理活動。例如，日誌顯示應用程式何時啟用或停用，並顯示進行變更的管理員的使用者名稱。  
   選擇&gt;應用程式。  
   點選 管重應用程式。  
   選擇 頁面左下角的審核日誌。
1. 若要接收 RSS 來源中的審核日誌活動，請按一下清單右上方的橘色 RSS 圖示。

#### 作者介紹

![作者介紹 示意圖](./image-10.webp)

> <em>想知道更多</em>

---

[身為 Jira 管理員依使用者需求整合 Apps 應用程式（1）（2024 iThome 鐵人賽 IT管理 第 28 篇）](https://medium.com/titansoft-atlassian-consultant/%E8%BA%AB%E7%82%BA-jira-%E7%AE%A1%E7%90%86%E5%93%A1%E4%BE%9D%E4%BD%BF%E7%94%A8%E8%80%85%E9%9C%80%E6%B1%82%E6%95%B4%E5%90%88-apps-%E6%87%89%E7%94%A8%E7%A8%8B%E5%BC%8F-1-2024-ithome-%E9%90%B5%E4%BA%BA%E8%B3%BD-it%E7%AE%A1%E7%90%86-%E7%AC%AC-28-%E7%AF%87-b4b4a17f9b9f) 原文發表於 Medium。
