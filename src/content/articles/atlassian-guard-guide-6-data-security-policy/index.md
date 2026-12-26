---
title: "[Atlassian Guard 管理員指南] data security policy：六個資料出口一次管"
seoTitle: "Atlassian Guard data security policy：六個控制項怎麼用"
description: "data security policy 在組織層控制匿名存取、資料匯出、附件下載、公開連結、app 存取與 Atlassian MCP server。本文整理六個控制項、各方案可用的範圍，以及設定前要先決定的事。"
category: blog
date: 2026-12-23
cover: ./cover.webp
tags: ["Atlassian Guard", "Guard", "資安", "MCP", "Jira 管理員"]
author: "Leo Chiang"
---

權限設定回答的是「誰能看到這份內容」。但看得到的人，還可以把頁面匯出成 PDF、建立公開連結、下載附件，或讓 AI 工具讀走。這些都是資料離開 Jira 與 Confluence 的出口，一般的空間與專案權限管不到。

data security policy 是組織層的政策，專門管這些出口。

閱讀前的前提：

- 內容依 2026 年 12 月的原廠支援文件整理。畫面截自鈦坦科技的示範環境，本篇不含逐步操作教學。
- 六個控制項全部可用需要 Guard Standard；依分類等級設定範圍需要 Guard Premium。
- 政策由組織管理員在 Atlassian Administration 設定，套用到組織內的 Jira 與 Confluence。

<div class="toc"><p class="toc__title">Atlassian Guard 管理員指南</p><ol>
<li><a href="../atlassian-guard-guide-1-three-layers/" data-track="Guard 管理員指南：三層防護篇">三層防護篇：平台內建、Standard、Premium 怎麼分</a></li>
<li><a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a></li>
<li><a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a></li>
<li><a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a></li>
<li>資料出口篇：data security policy 的六個控制項（本篇）</li>
<li><a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：可視性篇">可視性篇：shadow IT 與稽核紀錄</a></li>
<li><a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a></li>
<li><a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：偵測篇">偵測篇：Guard Detect 的異常行為偵測</a></li>
<li><a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 管理員指南：選版與計費篇">選版與計費篇：怎麼算人數、估費用、決定買哪一版</a></li>
<li><a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較">功能對照表：Atlassian Guard 產品頁的方案比較</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>六個控制項</li>
<li>各方案可以用到哪裡</li>
<li>政策的範圍怎麼設</li>
<li>Atlassian MCP server 這一項</li>
<li>設定前要先決定的事</li>
<li>限制與常見誤解</li>
<li>三個主要價值</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 六個控制項

| 控制項 | 封鎖的行為 | 適用範圍 |
| --- | --- | --- |
| 匿名存取 | 未登入的人檢視內容 | Jira 與 Confluence |
| 資料匯出 | 匯出頁面、空間與工作項目 | Jira 與 Confluence |
| 附件下載 | 下載附件 | Jira 與 Confluence |
| 公開連結 | 建立與使用公開連結 | Confluence，範圍可另外指定 Jira Product Discovery |
| Marketplace 與自訂 app 存取 | 指定的 app 讀取內容 | Jira 與 Confluence |
| Atlassian MCP server | AI 工具透過 MCP 讀取內容 | Jira 與 Confluence |

![Data security policy 頁面列出六個控制項：Export data、Attachment download、Public links、Anonymous access、Marketplace and custom app access、Atlassian MCP server。](./shot-policy.webp)
<em>Security 下的 Data security policy 頁面：六個控制項的預設狀態、適用產品與例外數量（示範環境）。</em>

## 各方案可以用到哪裡

| 方案 | 可用的控制項 | 範圍的設定方式 |
| --- | --- | --- |
| 沒有 Guard | 只有 Marketplace 與自訂 app 存取 | 可以依空間設定，但只能封鎖全部 app，不能挑選 |
| Guard Standard | 六項全部 | 可以依空間或 app 設定 |
| Guard Premium | 六項全部 | 另外可以依分類等級設定 |

## 政策的範圍怎麼設

每個控制項預設套用到組織內所有的 Jira 與 Confluence，再依需要調整範圍：

- <strong>依 app：</strong> 指定某幾個 Jira 或 Confluence 站台。
- <strong>依空間：</strong> 指定特定的空間。
- <strong>依分類等級：</strong> 指定某個等級以上的內容，需要 Guard Premium。

公開連結這一項比較特別，範圍可以選空間、Confluence 站台，或 Jira Product Discovery。

用分類等級設定範圍的好處是政策會跟著內容走。只要頁面被標為最高機密，不論放在哪個空間，匯出都會被封鎖。分類等級的建立與自動分類，見<a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 資料出口篇：資料分類與 DLP 篇">資料分類與 DLP 篇</a>。

## Atlassian MCP server 這一項

這個控制項決定 Claude、ChatGPT 這類外部 AI 工具，能不能透過 Atlassian MCP server 讀取 Jira 與 Confluence 的內容。

![Atlassian MCP server 控制項的頁面，上方是預設設定 Allowed 與適用的 Jira、Confluence，下方是 Overrides 清單。](./shot-mcp.webp)
<em>點進 Atlassian MCP server 控制項：上方是預設設定，下方的 Overrides 用來對特定空間、app 或分類等級設定例外（示範環境）。</em>

- Guard Standard 可以依站台或空間封鎖。
- Guard Premium 可以依分類等級封鎖，例如機密以上的內容不讓 AI 讀取。
- 這項政策只對 OAuth 連線生效，以 API token 連線的工具不受約束。要完整管控，還要搭配 API token 的設定。

MCP 的其他控制點，見 <a href="../atlassian-mcp-server-admin-controls/" data-track="Guard 資料出口篇：MCP 管理設定">Atlassian MCP server 管理設定：六個控制點與十二個情境</a>。

## 設定前要先決定的事

以下是鈦坦科技建議的準備工作：

- <strong>列出不能外流的內容在哪裡。</strong> 是特定幾個空間，還是散在各處。前者用空間設定範圍就夠，後者要靠分類等級。
- <strong>確認誰真的需要匯出。</strong> 法務、稽核或對外提供文件的團隊，可能需要保留匯出的能力。
- <strong>盤點現有的公開連結與匿名存取。</strong> 封鎖前先確認哪些團隊正在使用，並事先通知。
- <strong>先從一個空間開始。</strong> 確認封鎖的效果符合預期，再擴大範圍。

## 限制與常見誤解

- <strong>data security policy 不能取代權限。</strong> 它管的是看得到內容的人能做什麼，誰看得到仍然由空間與專案權限決定。
- <strong>MCP 控制項不涵蓋 API token。</strong> 這是最常被忽略的一點。
- <strong>取消訂閱後政策不會消失。</strong> 既有政策會繼續執行，但無法編輯，只能停用或刪除。重新訂閱之後才能再編輯。
- <strong>依分類等級設定需要先有分類。</strong> 內容沒有標上等級，以等級為範圍的政策就不會生效。

## 三個主要價值

- <strong>出口在組織層一次設定。</strong> 不必到每個站台、每個空間分別調整。
- <strong>AI 工具的讀取範圍可以控制。</strong> 開放 AI 之前，先把不該被讀取的內容排除。
- <strong>訂閱中斷時仍有保護。</strong> 既有政策繼續執行，不會因為帳務問題突然失去控制。

## 結語

data security policy 補上的是權限管不到的那一段。先用空間與站台設定範圍，等資料分類上線之後，再改用分類等級，讓政策跟著內容走。

- 上一篇：<a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：上一篇 憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a>
- 下一篇：<a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：下一篇 可視性篇">可視性篇：shadow IT 與稽核紀錄</a>
- 功能對照表：<a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較（文末）">Atlassian Guard 產品頁的方案比較</a>

## 參考資料

- [What is a data security policy?](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-data-security-policy/)
- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/)
- [Unsubscribe from Atlassian Guard](https://support.atlassian.com/subscriptions-and-billing/docs/unsubscribe-from-atlassian-guard/)
- [Atlassian Guard at Team '26 Europe（社群公告）](https://community.atlassian.com/forums/discussion/3313678/atlassian-guard-at-team-26-europe-protecting-the-data-that-powers-ai)
