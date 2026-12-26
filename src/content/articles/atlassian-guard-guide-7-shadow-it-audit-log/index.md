---
title: "[Atlassian Guard 管理員指南] 看得見才管得到：shadow IT 與稽核紀錄"
seoTitle: "Atlassian Guard shadow IT 與稽核紀錄：各方案看得到什麼"
description: "Atlassian Guard Standard 可以找出員工自行建立的站台，並把組織稽核紀錄保存 365 天。本文整理 shadow IT 探索的內容、稽核紀錄的保存期限，以及各方案組合看得到哪些產品紀錄。"
category: blog
date: 2026-12-26
cover: ./cover.webp
tags: ["Atlassian Guard", "Guard", "資安", "稽核", "Jira 管理員"]
author: "Leo Chiang"
---

稽核人員問「上個月誰修改了驗證政策」「公司到底有幾個 Jira 站台」時，管理員要能拿出紀錄。前者要靠稽核紀錄，後者常常連管理員自己都不確定，因為任何員工都可以用公司信箱自行註冊一個新站台。

這篇整理 Guard 在可視性上提供的三件事：找出未列管的站台、查看組織的使用狀況，以及各方案看得到哪些稽核紀錄。

閱讀前的前提：

- 內容依 2026 年 12 月的原廠支援文件整理。畫面截自鈦坦科技的示範環境，本篇不含逐步操作教學。
- shadow IT 探索與 365 天的稽核紀錄需要 Guard Standard；產品內的使用者活動紀錄需要 Guard Premium 或 Cloud Enterprise。
- 原廠不同頁面對稽核紀錄的方案歸屬寫法有出入，本文採用較細的支援文件，並在文中標示。

<div class="toc"><p class="toc__title">Atlassian Guard 管理員指南</p><ol>
<li><a href="../atlassian-guard-guide-1-three-layers/" data-track="Guard 管理員指南：三層防護篇">三層防護篇：平台內建、Standard、Premium 怎麼分</a></li>
<li><a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a></li>
<li><a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a></li>
<li><a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a></li>
<li><a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：資料出口篇">資料出口篇：data security policy 的六個控制項</a></li>
<li>可視性篇：shadow IT 與稽核紀錄（本篇）</li>
<li><a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a></li>
<li><a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：偵測篇">偵測篇：Guard Detect 的異常行為偵測</a></li>
<li><a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 管理員指南：選版與計費篇">選版與計費篇：怎麼算人數、估費用、決定買哪一版</a></li>
<li><a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較">功能對照表：Atlassian Guard 產品頁的方案比較</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>shadow IT 探索</li>
<li>限制員工自行建立站台</li>
<li>組織洞察</li>
<li>稽核紀錄的保存期限</li>
<li>各方案看得到哪些紀錄</li>
<li>把紀錄送到外部工具</li>
<li>限制與常見誤解</li>
<li>三個主要價值</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## shadow IT 探索

受管理帳號自行註冊 Atlassian 產品時，會在公司的組織之外產生新的站台。這些站台不受組織的政策管理，裡面卻可能放了公司的資料。

訂閱 Guard Standard 之後，管理員可以看到這些站台的清單，有人新註冊時也會收到 email 通知。清單的欄位包含：

| 欄位 | 內容 |
| --- | --- |
| App | 產品名稱與網址 |
| User count | 使用人數 |
| Created on | 建立日期 |
| Last active | 最近一次使用的時間 |

![Shadow IT apps 頁面的空白狀態，說明受管理使用者在組織外建立的 app 會列在這裡。](./shot-shadow.webp)
<em>Apps 下的 Shadow IT apps 頁面。示範環境沒有被發現的站台，所以是空白狀態。</em>

管理員可以做的事：

- 查看該站台的組織管理員姓名與 email。
- 以管理員身分加入，直接取得該組織的管理權限。
- 把清單匯出成 CSV。

原廠建議先聯絡該站台的管理員，了解用途之後，再決定刪除、保留或併回公司的組織。

## 限制員工自行建立站台

探索是事後發現。要事先限制，可以把產品設為需要管理員審核，員工註冊時會改為送出申請。

![Shadow IT controls 頁面，說明可以要求使用者註冊 app 前先取得核准，並有 Update settings 按鈕。](./shot-controls.webp)
<em>Apps 下的 Shadow IT controls 頁面（示範環境）。</em>

這項設定需要的不是 Guard，而是各產品的 Enterprise 方案（Bitbucket 為 Premium 方案）。原廠也說明，即使開啟這項設定，使用者在某些情況下仍可能自行註冊，清單還是要持續查看。

## 組織洞察

Atlassian Administration 的 Insights 提供組織層的圖表，多數每 24 小時更新一次：

| 類別 | 圖表 |
| --- | --- |
| 使用者 | 有產品存取權的使用者與網域、待處理的存取申請 |
| 使用者安全 | 受管理帳號的驗證方式（已開兩步驟驗證、使用單一登入、未開兩步驟驗證）、外部使用者的兩步驟驗證 |
| 行動裝置 | 行動 app 的使用狀況 |
| 使用者活動 | 活躍使用者、各產品的活躍使用者 |

原廠只說明部分圖表需要 Guard Standard 或產品的 Premium 方案，沒有逐一標示。

![Analytics 的 User security 分頁，以長條圖顯示受管理帳號與外部使用者啟用兩步驟驗證的比例。](./shot-insights.webp)
<em>Insights 下 Analytics 的 User security 分頁：受管理帳號與外部使用者各有多少人啟用兩步驟驗證（示範環境）。</em>

「受管理帳號的驗證方式」這張圖適合在導入單一登入前後各看一次，確認還有多少帳號沒有受到保護。

## 稽核紀錄的保存期限

| 訂閱狀態 | 保存期限 |
| --- | --- |
| 沒有 Guard | 180 天 |
| 訂閱 Guard | 365 天 |

![Audit log 頁面，上方說明可查詢過去 365 天的活動，並有 Export log 按鈕與 webhook 提示，下方依日期、行為人與活動列出紀錄。](./shot-audit.webp)
<em>Insights 下的 Audit log 頁面：可以依日期、活動、行為人與 app 篩選（行為人已遮蔽）。</em>

365 天的規則自 2026 年 10 月 1 日起適用，原廠文件以 2026 年 10 月 1 日到 2027 年 10 月 1 日的紀錄為例。需要保存超過一年時，要定期匯出，或送到外部工具。

## 各方案看得到哪些紀錄

稽核紀錄分成三種，需要的方案不同：

- <strong>組織的管理操作紀錄：</strong> 組織層的設定變更，例如政策修改、管理員異動。
- <strong>產品的管理操作紀錄：</strong> Jira、Jira Service Management 與 Confluence 裡的管理操作，例如權限與設定的變更。
- <strong>產品的使用者活動紀錄：</strong> 誰檢視、建立、修改了什麼。

後兩種要看訂閱的組合：

| 訂閱組合 | 產品的管理操作紀錄 | 產品的使用者活動紀錄 |
| --- | --- | --- |
| 只有 Guard Standard | 無 | 無 |
| Guard Standard 加產品的 Premium 方案 | 有 | 無 |
| Cloud Enterprise | 有 | 有 |
| Guard Premium | 有 | 有 |

Guard Premium 的定位是所有產品的紀錄都看得到。對已經使用 Jira Premium、又需要使用者活動紀錄的組織，加購 Guard Premium 是升級到 Enterprise 之外的另一個選項。

## 把紀錄送到外部工具

- <strong>匯出：</strong> 稽核紀錄可以從 Atlassian Administration 匯出。
- <strong>webhook：</strong> 把稽核事件即時送到外部工具，每個組織最多註冊 3 個。需要 Guard Premium，或 Jira、Confluence、Jira Service Management 的 Enterprise 方案。

使用者活動的警示另外由 Guard Detect 處理，見<a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 可視性篇：偵測篇">偵測篇</a>。

## 限制與常見誤解

- <strong>Guard Standard 看不到產品內的紀錄。</strong> 只訂閱 Guard Standard 時，看得到的是組織層的管理操作。
- <strong>使用者活動紀錄的方案歸屬，原廠兩頁寫法不同。</strong> 方案對照表列在 Guard Standard 之下，稽核紀錄的支援文件寫需要 Guard Premium 或 Cloud Enterprise。本文採用後者，評估時建議向原廠確認。
- <strong>shadow IT 探索不會阻止註冊。</strong> 它只列出結果，限制要靠另一項設定。
- <strong>Atlassian Government Cloud 不提供 shadow IT 探索。</strong>

## 三個主要價值

- <strong>知道公司有哪些站台。</strong> 未列管的站台看得到，才能決定要併回還是關閉。
- <strong>稽核問題有紀錄可查。</strong> 一年內的管理操作都能回溯。
- <strong>導入成效看得到。</strong> 從 Insights 可以看出還有多少帳號沒有單一登入或兩步驟驗證。

## 結語

可視性是其他控制的基礎。先看清楚組織有哪些站台、哪些帳號、留下哪些紀錄，後面的政策才知道要套在哪裡。

- 上一篇：<a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：上一篇 資料出口篇">資料出口篇：data security policy 的六個控制項</a>
- 下一篇：<a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：下一篇 資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a>
- 功能對照表：<a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較（文末）">Atlassian Guard 產品頁的方案比較</a>

## 參考資料

- [Discover apps your users administer](https://support.atlassian.com/organization-administration/docs/discover-products-your-users-administer/)
- [Review discovered apps](https://support.atlassian.com/organization-administration/docs/review-discovered-products/)
- [How to work with admins of discovered apps](https://support.atlassian.com/organization-administration/docs/how-to-work-with-admins-of-discovered-products/)
- [Update app request settings](https://support.atlassian.com/organization-administration/docs/update-product-request-settings/)
- [Gain insights into app usage and security practices](https://support.atlassian.com/security-and-access-policies/docs/gain-insights-into-product-usage-and-security-practices/)
- [Accessing audit log activities](https://support.atlassian.com/security-and-access-policies/docs/accessing-audit-log-activities/)
- [Learn more about audit log webhooks](https://support.atlassian.com/security-and-access-policies/docs/learn-more-about-audit-log-webhooks/)
- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/)
