---
title: "[Atlassian Guard 管理員指南] Guard Detect：異常行為偵測、調查與 SIEM 整合"
seoTitle: "Atlassian Guard Detect：五類異常行為偵測與警示處理"
description: "Guard Detect 監看五類使用者活動，在大量匯出、可疑搜尋或設定變更時產生警示。本文整理偵測的類別、警示的保留與調查方式、Slack 與 SIEM 整合、Automation 觸發，以及降低誤報的做法。"
category: blog
date: 2026-12-26
cover: ./cover.webp
tags: ["Atlassian Guard", "Guard", "資安", "SIEM", "Jira 管理員"]
author: "Leo Chiang"
---

政策設得再完整，仍然擋不住有權限的人做不該做的事：即將離職的員工一次匯出整個空間、新手管理員不小心把專案改成公開、被盜用的帳號在半夜大量搜尋關鍵字。這些行為都在權限之內，政策不會攔下來。

Guard Detect 做的是另一件事：持續監看使用者的活動，發現異常時通知負責的人。

閱讀前的前提：

- 內容依 2026 年 12 月的原廠支援文件整理。畫面截自鈦坦科技的示範環境，本篇不含逐步操作教學。
- Guard Detect 需要 Guard Premium，由組織管理員或 Guard Detect 管理員使用。
- 原廠正逐步把 Guard Detect 併入 Atlassian Administration，操作畫面在這段期間會變動。

<div class="toc"><p class="toc__title">Atlassian Guard 管理員指南</p><ol>
<li><a href="../atlassian-guard-guide-1-three-layers/" data-track="Guard 管理員指南：三層防護篇">三層防護篇：平台內建、Standard、Premium 怎麼分</a></li>
<li><a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a></li>
<li><a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a></li>
<li><a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a></li>
<li><a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：資料出口篇">資料出口篇：data security policy 的六個控制項</a></li>
<li><a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：可視性篇">可視性篇：shadow IT 與稽核紀錄</a></li>
<li><a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a></li>
<li>偵測篇：Guard Detect 的異常行為偵測（本篇）</li>
<li><a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 管理員指南：選版與計費篇">選版與計費篇：怎麼算人數、估費用、決定買哪一版</a></li>
<li><a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較">功能對照表：Atlassian Guard 產品頁的方案比較</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>五類使用者活動偵測</li>
<li>內容掃描的警示</li>
<li>警示的調查</li>
<li>把警示送到既有的工具</li>
<li>用 Automation 自動處置</li>
<li>降低誤報</li>
<li>導入前要先決定的事</li>
<li>限制與常見誤解</li>
<li>三個主要價值</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 五類使用者活動偵測

| 類別 | 偵測的活動 |
| --- | --- |
| 授權與存取 | 管理員以其他使用者身分登入、組織管理員異動、IP allowlist 與驗證政策變更、已驗證網域的新增與移除、Admin API key 建立 |
| 資料外洩 | Confluence 頁面與空間匯出、站台備份、稽核紀錄匯出、短時間內大量下載或預覽附件 |
| 異常使用行為 | Confluence 的可疑搜尋、大量讀取 Jira 工作項目與 Confluence 頁面 |
| app 設定 | application tunnel 的建立與移除，Jira、Confluence、Bitbucket 的匿名或公開存取變更 |
| 整合變更 | Marketplace app 的安裝與移除 |

整合變更這一類，目前只涵蓋 Forge app，以及第一次安裝到組織的 OAuth 2.0 app。

![Guard Detect 的 User activity detections 頁面，列出 36 個偵測項目與各自的 app 及開關狀態。](./shot-detections.webp)
<em>Guard Detect 的 User activity detections 頁面：每個偵測項目可以個別開關（示範環境）。</em>

## 內容掃描的警示

除了使用者活動，Guard Detect 也會在偵測到敏感資料時產生警示。內容掃描的範圍與限制，見<a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 偵測篇：資料分類與 DLP 篇">資料分類與 DLP 篇</a>。

兩種結果目前放在不同的地方：

| 結果 | 位置 |
| --- | --- |
| 使用者活動的警示 | Guard Detect |
| 內容掃描的結果 | Guard Detect，以及 Atlassian Administration 的 Findings |

## 警示的調查

- 警示在清單中保留 180 天，清單最多顯示 5,000 筆。需要長期保存時，要送到外部工具。
- 每一筆警示會附上行為人、時間與建議的處置步驟。
- 清單可以依時間、產品、行為人與類型篩選。

![Guard Detect 的 Alert dashboard，上方是依狀態與行為人統計的圖表，下方是警示清單。](./shot-alerts.webp)
<em>Guard Detect 的 Alert dashboard：警示依狀態與行為人統計，清單可以篩選（行為人已遮蔽）。</em>

實際的調查與停權流程，見 <a href="../atlassian-guard-premium-detect-respond/" data-track="Guard 偵測篇：Detect 與 Respond 實戰">Atlassian Guard (Premium) 的 Detect & Respond 實戰示範</a>。

## 把警示送到既有的工具

警示可以送到以下工具，讓資安團隊在原本的流程裡處理：

- Slack 與 Microsoft Teams。
- SIEM，以 webhook 傳送，例如 Splunk。
- Jira 與 Opsgenie。

![Guard Detect 的 SIEM webhooks 頁面，說明在外部工具建立 webhook 後把網址加到這裡，並有 Add webhook URL 按鈕。](./shot-siem.webp)
<em>Guard Detect 的 Integrations 選單有 Slack、Microsoft Teams、SIEM webhooks 與 Splunk，圖為 SIEM webhooks 頁面（示範環境）。</em>

稽核紀錄另外有自己的 webhook，可以把稽核事件即時送到外部工具，每個組織最多註冊 3 個。

## 用 Automation 自動處置

內容掃描的警示可以當成 Jira 與 Confluence Automation 的觸發條件。常見的用法是通知作者、限制頁面的檢視權限，或建立工作項目追蹤。

使用前要注意兩點：

- 除了 Guard Premium，還需要 Jira 與 Confluence 的 Premium 或 Enterprise 方案。
- 規則要在每個站台各自建立。

## 降低誤報

- <strong>排除使用者：</strong> 可以把特定使用者排除在使用者活動偵測之外，例如固定執行備份的帳號。只能排除個別使用者，不能排除群組或角色。
- <strong>排除頁面：</strong> 可以把特定頁面排除在內容掃描之外，例如放測試資料的頁面。
- <strong>樣本資料：</strong> 已知的樣本資料不會產生警示，例如測試用的信用卡號。

## 導入前要先決定的事

以下是鈦坦科技建議的準備工作：

- <strong>誰負責看警示。</strong> 沒有負責人時，警示只會持續累積。
- <strong>警示送到哪裡。</strong> 送到資安團隊每天會看的頻道或 SIEM，不要只留在 Guard Detect 裡。
- <strong>每一類警示怎麼處理。</strong> 先寫好處置流程，例如誰有權停用帳號、什麼情況要通報。
- <strong>哪些帳號要先排除。</strong> 備份、搬遷與整合用的帳號，會固定觸發大量匯出的警示。

## 限制與常見誤解

- <strong>Guard Detect 只通知，不攔截。</strong> 使用者活動偵測是在事情發生時通知負責人，不會阻止匯出或下載。要事先封鎖，用的是 data security policy。
- <strong>排除使用者不適用於內容掃描。</strong> 內容掃描只能排除頁面；個別的誤判可以在 Findings 標記。
- <strong>取消 Guard Premium 之後偵測就停止。</strong> 不再產生警示，也不再送到 SIEM。

## 三個主要價值

- <strong>權限之內的異常行為看得見。</strong> 大量匯出與可疑搜尋，不再要等到事後才發現。
- <strong>警示進入既有的流程。</strong> 資安團隊在原本使用的工具裡處理，不必多看一個後台。
- <strong>常見的處置可以自動化。</strong> 偵測到敏感資料時，自動通知作者或限制頁面。

## 結語

Guard Detect 的價值來自有人持續處理警示。導入前先確定負責人、通知管道與處置流程，再開啟偵測，效果會比先開再說好得多。

- 上一篇：<a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：上一篇 資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a>
- 下一篇：<a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 管理員指南：下一篇 選版與計費篇">選版與計費篇：怎麼算人數、估費用、決定買哪一版</a>
- 功能對照表：<a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較（文末）">Atlassian Guard 產品頁的方案比較</a>

## 參考資料

- [What is Guard Detect?](https://support.atlassian.com/security-and-access-policies/docs/what-is-guard-detect/)
- [What events are detected?](https://support.atlassian.com/security-and-access-policies/docs/what-events-are-detected/)
- [View an alert](https://support.atlassian.com/security-and-access-policies/docs/view-an-alert/)
- [Send alerts to your own tools](https://support.atlassian.com/security-and-access-policies/docs/send-alerts-to-your-own-tools/)
- [How does Automation work with Guard Detect?](https://support.atlassian.com/security-and-access-policies/docs/how-does-automation-work-with-guard-detect/)
- [Exclude a user from a detection](https://support.atlassian.com/security-and-access-policies/docs/exclude-a-user-from-a-detection/)
- [Exclude a page from detection](https://support.atlassian.com/security-and-access-policies/docs/exclude-a-page-from-detection/)
- [Key differences between the Findings page and Guard Detect](https://support.atlassian.com/security-and-access-policies/docs/key-differences-between-the-findings-page-and-guard-detect/)
- [Learn more about audit log webhooks](https://support.atlassian.com/security-and-access-policies/docs/learn-more-about-audit-log-webhooks/)
