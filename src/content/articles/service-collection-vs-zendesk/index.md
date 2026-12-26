---
title: "Atlassian Service Collection 與 Zendesk 比較：功能、席位與費用"
seoTitle: "Service Collection 與 Zendesk 比較：功能、席位與費用試算"
description: "依 Atlassian 與 Zendesk 的官方公開資料，對照客服管道、跨團隊協作、IT 資產、席位計算方式與年費，並用 25 席與 35 席兩個情境試算，整理各自適合的團隊。"
category: blog
date: 2026-12-26
cover: ./cover.webp
tags: ["Service Collection", "Jira Service Management", "Customer Service Management", "Zendesk", "客服系統", "選型"]
author: "Leo Chiang"
---

企業評估客服系統時，常把 Atlassian Service Collection 與 Zendesk 放在同一張清單上。兩者都能處理客戶工單，也都提供 AI 客服，但設計起點不同：Zendesk 以客服中心的多管道服務為核心，Service Collection 則把客服、IT 服務與資產管理放在同一個平台。

這篇文章依兩家公司的官方公開資料，對照功能、席位計算方式與費用，並整理各自適合的團隊。

先看三個重點：

- <strong>定位</strong>：客戶問題多半由客服團隊自行結案，Zendesk 的管道與客服中心工具較完整。客戶問題常要轉給研發、IT 或維運，Service Collection 的跨團隊流程較直接。
- <strong>席位</strong>：兩者都以處理工單的客服專員計費，但年繳計算方式、協作者席位與授權涵蓋範圍不同。
- <strong>費用</strong>：以 25 席年繳牌價計算，Service Collection Standard 為 US$6,100、Premium 為 US$14,500；Zendesk Suite Team 為 US$16,500、Suite Professional 為 US$34,500。各方案內容不同，需要連同功能一起評估。

閱讀前的前提：

- 價格查詢日為 2026 年 12 月 26 日，均為美元牌價，實際金額以報價單為準。
- 本文由鈦坦科技撰寫。鈦坦科技是 Atlassian 黃金級合作夥伴，提供 Atlassian 產品的銷售與顧問服務，沒有代理 Zendesk。Zendesk 的內容只引用它的官方定價頁與說明文件。
- 兩家的方案內容並不等值，文中的金額是牌價對照，不代表功能相同。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>兩個產品各自包含什麼</li>
<li>功能對照</li>
<li>席位怎麼算</li>
<li>價格與試算</li>
<li>適合的團隊</li>
<li>如何進行評估</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 兩個產品各自包含什麼

![Service Collection 一個席位涵蓋 Jira Service Management、Assets、Customer Service Management 與 Rovo 四項產品。](./includes.webp)

<strong>Atlassian Service Collection</strong> 是一個組合授權，[包含四項產品](https://www.atlassian.com/collections/service/pricing)：

- <strong>Jira Service Management（JSM）</strong>：IT、人資等內部服務台，以及告警、值班與事件管理。
- <strong>Customer Service Management（CSM）</strong>：對外客服，包含支援網站、客戶與組織資料、AI 客服專員。
- <strong>Assets</strong>：資產與設定項目管理。
- <strong>Rovo</strong>：AI 搜尋、對話與代理。

<strong>Zendesk</strong> 依使用情境分成兩組方案，各自標價：

- <strong>[客戶服務方案](https://www.zendesk.com/pricing/)</strong>：Support Team、Suite Team、Suite Professional、Suite Enterprise + Copilot。
- <strong>[員工服務方案](https://www.zendesk.com/pricing/employee-service-pricing/)</strong>：Suite Team、Growth、Professional、Enterprise + Copilot，用於 IT、人資等內部支援。
- <strong>附加元件</strong>：Copilot、Workforce Engagement Bundle、Contact Center 等，可依需求加購。

## 功能對照

有四個項目最常影響選型結果。

![Service Collection 與 Zendesk 的功能對照表，涵蓋產品組成、客服管道、語音、AI 客服、客服主管工具、IT 資產、IT 維運與開發協作。](./features.webp)

### 客服管道

![各客服管道在兩家產品中從哪個方案開始提供：支援網站、Email、AI 聊天、真人即時聊天、WhatsApp、LINE 與電話語音。](./channels.webp)

- Zendesk Suite 各方案都包含 Email、即時聊天、電話與社群訊息，並支援[串接 LINE](https://support.zendesk.com/hc/en-us/articles/4408844138394)。
- CSM 支援[網站、Email、嵌入式聊天、語音與訊息應用程式](https://support.atlassian.com/customer-service-management/docs/about-channels/)。AI 聊天從 Standard 起提供，[真人即時聊天](https://support.atlassian.com/customer-service-management/docs/about-chat-in-customer-service-management/)與 WhatsApp 需要 Premium 以上。
- CSM 的[語音功能](https://support.atlassian.com/customer-service-management/docs/get-started-with-voice-support/)目前為公開測試，開放美國、英國、澳洲與瑞士；另外也可以整合 Amazon Connect。官方管道文件未列出 LINE，台灣團隊若以電話或 LINE 進線為主，應先確認這一點。

### 與研發團隊的協作

![客戶回報錯誤後的處理流程：Service Collection 在同一個平台轉給研發並更新進度，Zendesk 透過整合或 API 連到開發工具。](./bug-flow.webp)

- CSM 與 Jira 在同一個平台，客服可以把客戶問題[轉到開發團隊的 Jira 空間](https://www.atlassian.com/software/customer-service-management/product-guide)。
- Zendesk 可透過 Marketplace 的整合或 API，與開發工具串接。

### IT 服務與資產

- Service Collection 依方案包含 5,000、50,000 或 500,000 個資產物件，變更管理與進階事件管理在 Premium 提供。
- Zendesk 的 IT 資產管理從 Suite Growth 起[包含 500 筆紀錄](https://support.zendesk.com/hc/en-us/articles/10627195903258-Announcing-the-general-availability-of-IT-asset-management)，可以加購；員工服務的 Professional 方案包含變更管理。

### 客服中心管理

- Zendesk 可加購人力管理與品質保證，用於排班、預測與對話品質檢核。
- CSM 提供 AI 客服專員的模擬測試、評測與對話檢視；官方產品指南未列出排班功能。

## 席位怎麼算

兩者的計費單位都是客服專員（agent），以下三點會影響實際要買的數量。

![四種角色在兩家產品中的席位計費方式：回覆客戶的專員、內部協作同事、提出請求的客戶，以及同時處理內外部工單的專員。](./seats.webp)

### 1. 一個席位涵蓋的範圍

- Service Collection 的一個授權[同時涵蓋 JSM 與 CSM](https://community.atlassian.com/forums/discussion/3239226/csm-service-collection-what-you-need-to-know-about-pricing-and-packaging)。同一位專員處理內部與外部工單，只需要一個席位。
- Zendesk 的客戶服務與員工服務分開標價。兩種情境都要使用時，建議直接向 Zendesk 確認組合方式。

### 2. 只需要查看或協助的同事

- Service Collection：已有 Jira 授權的同事不需要專員席位，就能在工單上新增內部留言。提出請求的客戶不計費，數量不限。
- Zendesk：提供 [light agent](https://support.zendesk.com/hc/en-us/articles/6510562911770) 角色，可查看工單並新增內部留言。Suite Professional 含 100 位，Suite Enterprise 含 1,000 位，Suite Team 需要加購。

### 3. 年繳的計算方式

- Service Collection 月繳依實際人數計費，單價隨人數分段遞減：第 1 至 15 席，Standard 每席 US$26.90、Premium US$61.60；第 16 至 100 席分別為 US$20.15 與 US$53.70。年繳則依級距計價，例如 26 至 50 席為同一個價格。
- Zendesk 以每席單價乘上席數計算，年繳單價低於月繳。Suite Team 年繳每月 US$55、月繳 US$69；Suite Professional 年繳每月 US$115、月繳 US$149。

Service Collection 的 Free 方案可供 3 位專員使用。Zendesk 提供 14 天免費試用。

## 價格與試算

### 席位年費

席位年費的差距會隨人數增加而擴大。100 席時，Service Collection Premium 為 US$55,000，Zendesk Suite Professional 為 US$138,000。這是牌價比較，兩個方案的內容並不等值。

![10、25、50、100 席的席位年費比較圖，四個方案依公開牌價計算，不含附加元件與 AI 用量。](./annual-fee.webp)

Atlassian 官方計算機，50 席、年繳：

![Atlassian 定價頁截圖：50 席年繳，Standard 為 11,000 美元，Premium 為 28,000 美元。](./pricing-atlassian.webp)

Zendesk 官方定價頁，每席每月、年繳：

![Zendesk 定價頁截圖：Suite Team 每席每月 55 美元，Suite Professional 每席每月 115 美元。](./pricing-zendesk.webp)

畫面取自兩家公司的官方定價頁，2026 年 12 月 26 日查詢。

以 25 席換算，四個方案的單價與內含項目如下：

| 方案 | 年繳，每席每月（US$） | 月繳，每席每月（US$） | 內含 AI 客服解決次數 | 主要內含項目 |
| --- | ---: | ---: | --- | --- |
| Service Collection Standard | 20.33 | 24.20 | 無，每次 US$1 | JSM、CSM、Rovo、5,000 個資產物件 |
| Service Collection Premium | 48.33 | 58.44 | 無，每次 US$1 | Standard 全部，加上真人即時聊天、WhatsApp、變更管理、50,000 個資產物件 |
| Zendesk Suite Team | 55 | 69 | 每席每月 5 次 | Email、即時聊天、電話、社群訊息、知識庫 |
| Zendesk Suite Professional | 115 | 149 | 每席每月 10 次 | Suite Team 全部，加上技能分派、IVR、100 位 light agent |

Service Collection 的單價為 25 席的平均值，會隨人數改變。

### AI 客服的用量費

兩家都以「AI 成功解決且未轉真人」為計費基礎：

- <strong>CSM AI 客服專員</strong>：[每次解決 US$1](https://www.atlassian.com/licensing/service-collection)，沒有內含額度，自 2026 年 12 月 3 日起計費。
- <strong>Zendesk AI 專員</strong>：承諾用量每次 US$1.50，隨用隨付每次 US$2。Suite Team 每席每月含 5 次，Suite Professional 含 10 次。部分帳號改用[金額制額度](https://support.zendesk.com/hc/en-us/articles/10479587390106)，以合約為準。

以 25 席計算，每月解決次數低於 750 次時，Suite Professional 的 AI 用量費較低；高於 750 次時，CSM 較低。與 Suite Team 相比，分界點是每月 375 次。

![AI 用量費隨每月解決次數變化的折線圖：以 25 席計算，CSM 與 Suite Team 在每月 375 次相同，與 Suite Professional 在每月 750 次相同。](./ai-usage.webp)

### 情境一：25 席客服，AI 每月解決 1,000 次

以年繳席位加上全年 AI 用量計算，Zendesk 採承諾用量單價：

| 方案 | 席位年費 | 全年 AI 用量費 | 合計（US$） |
| --- | ---: | ---: | ---: |
| Service Collection Standard | 6,100 | 12,000 | <strong>18,100</strong> |
| Service Collection Premium | 14,500 | 12,000 | <strong>26,500</strong> |
| Zendesk Suite Team | 16,500 | 15,750 | <strong>32,250</strong> |
| Zendesk Suite Professional | 34,500 | 13,500 | <strong>48,000</strong> |

![25 席客服、AI 每月解決 1,000 次的年費試算圖，分別列出席位年費與 AI 用量費。](./scenario-25.webp)

AI 用量較低時，結果會改變。若每月解決 250 次，Suite Professional 的內含額度剛好足夠，AI 費用為 0；CSM 則為每年 US$3,000。

### 情境二：20 席客服加 15 席 IT 服務台

- <strong>Service Collection Premium</strong>：共 35 席，年繳適用 26 至 50 席級距，為 <strong>US$28,000</strong>；改採月繳依實際人數計費，全年為 <strong>US$23,976</strong>。
- <strong>Zendesk</strong>：20 席 Suite Professional（27,600）加 15 席員工服務 Suite Professional（17,820），合計 <strong>US$45,420</strong>。這是兩組公開牌價的加總，實際組合請向 Zendesk 確認。

若兩邊都採入門方案，Service Collection Standard 年繳為 US$11,000，Zendesk 兩組 Suite Team 合計為 US$18,420。

![20 席客服加 15 席 IT 的席位年費比較圖，分為入門方案與進階方案兩組。](./scenario-35.webp)

人數落在級距中段時，建議把 Service Collection 的月繳與年繳都算一次。

### 試算以外的費用

- <strong>Service Collection</strong>：Assets 超過內含數量後，每個物件每月 US$0.02 起；Rovo 與自動化也有各方案的內含額度。
- <strong>Zendesk</strong>：Copilot 與 Workforce Engagement Bundle 各為每席每月 US$50（年繳）；部分功能超出方案額度後依用量計費。
- <strong>兩者共通</strong>：導入、資料移轉、教育訓練與 Marketplace 應用程式的費用。

## 適合的團隊

判斷的關鍵是：客戶提出問題之後，由誰完成處理。

![兩者適合的團隊特徵：Service Collection 適合服務工作需要跨團隊完成的組織，Zendesk 適合以客服中心為營運核心的組織。](./fit-teams.webp)

- <strong>軟體、SaaS 與科技產品公司</strong>：客戶回報常是錯誤或功能需求，需要研發接手。團隊已使用 Jira 時，Service Collection 能讓客服與研發在同一個平台追蹤進度。
- <strong>IT 與內部服務團隊</strong>：需要資產、事件與變更管理，Service Collection 的涵蓋範圍較符合需求。
- <strong>零售、電商與消費服務</strong>：進線量大，且集中在電話、LINE 與即時聊天，Zendesk 的管道較符合需求。
- <strong>具規模的客服中心</strong>：需要排班、預測與品質檢核，可優先評估 Zendesk 及相關附加元件。
- <strong>兩種需求並存的企業</strong>：可以由 Zendesk 負責對外客服，Service Collection 負責 IT 與內部服務，再透過整合連接兩邊的工單。

## 如何進行評估

1. <strong>盤點進線管道</strong>：統計過去三個月各管道的案件比例，確認必要管道是否已正式納入候選方案，並支援台灣。
2. <strong>追蹤問題流向</strong>：抽樣 50 件工單，計算需要客服以外團隊處理的比例。
3. <strong>分類席位</strong>：區分需要回覆客戶的專員，以及只需查看或內部留言的同事。
4. <strong>估算 AI 用量</strong>：以每月案件量乘以預估解決率，分別計算低、中、高三種情境。
5. <strong>用真實案例試用</strong>：以相同的 10 個案例測試兩個平台。AI 產出的回覆仍需人工審核。

## 結語

Zendesk 與 Service Collection 解決的問題有重疊，但重心不同。以多管道客服中心為核心的團隊，可以從 Zendesk 開始評估；服務工作需要客服、研發與 IT 共同完成的團隊，Service Collection 可用一個授權涵蓋內外部服務，席位成本也更容易集中管理。

評估時可以先回答一個問題：目前團隊收到的客戶問題，有多少比例需要客服以外的同事協助處理？比例越高，跨團隊流程的重要性就越高。

延伸閱讀：

- <a href="../../collections/service/" data-track="Zendesk 比較文：Service Collection 介紹頁">Service Collection 包含哪些產品</a>
- <a href="../../products/jsm/" data-track="Zendesk 比較文：JSM 產品頁">Jira Service Management 產品介紹</a>
- <a href="../../products/csm/" data-track="Zendesk 比較文：CSM 產品頁">Customer Service Management 產品介紹</a>
- <a href="../jsm-to-service-collection/" data-track="Zendesk 比較文：JSM 進化為 Service Collection">從 JSM 進化成 Service Collection：既有用戶的轉換說明</a>

## 參考資料

- [Service Collection pricing](https://www.atlassian.com/collections/service/pricing)
- [Service Collection licensing](https://www.atlassian.com/licensing/service-collection)
- [CSM & Service Collection: what you need to know about pricing and packaging](https://community.atlassian.com/forums/discussion/3239226/csm-service-collection-what-you-need-to-know-about-pricing-and-packaging)
- [About channels in Customer Service Management](https://support.atlassian.com/customer-service-management/docs/about-channels/)
- [About chat in Customer Service Management](https://support.atlassian.com/customer-service-management/docs/about-chat-in-customer-service-management/)
- [Get started with voice support](https://support.atlassian.com/customer-service-management/docs/get-started-with-voice-support/)
- [Customer Service Management product guide](https://www.atlassian.com/software/customer-service-management/product-guide)
- [Zendesk pricing](https://www.zendesk.com/pricing/)
- [Zendesk employee service pricing](https://www.zendesk.com/pricing/employee-service-pricing/)
- [Zendesk：LINE 管道說明](https://support.zendesk.com/hc/en-us/articles/4408844138394)
- [Zendesk：light agent 說明](https://support.zendesk.com/hc/en-us/articles/6510562911770)
- [Zendesk：Announcing the general availability of IT asset management](https://support.zendesk.com/hc/en-us/articles/10627195903258-Announcing-the-general-availability-of-IT-asset-management)
- [Zendesk：AI 專員金額制額度說明](https://support.zendesk.com/hc/en-us/articles/10479587390106)
