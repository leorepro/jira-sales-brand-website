---
title: "[Atlassian Guard 管理員指南] API token、service account 與行動裝置：登入畫面以外的三個入口"
seoTitle: "Atlassian Guard：API token、service account 與行動裝置政策"
description: "單一登入管不到 API token、整合帳號與手機 app。本文整理 Atlassian Guard Standard 在這三個入口的控制：token 有效期上限與清單、service account 的數量上限，以及行動裝置 app 政策的設定項目。"
category: blog
date: 2026-12-26
cover: ./cover.webp
tags: ["Atlassian Guard", "Guard", "API token", "Service account", "Jira 管理員"]
author: "Leo Chiang"
---

帳號的登入方式管好之後，還有三個入口容易被忽略：寫在腳本裡的 API token、多人共用的整合帳號，以及員工手機上的 Jira 與 Confluence app。這三個入口都不經過登入畫面，單一登入管不到。

這篇整理 Guard Standard 在這三個入口提供的控制。

閱讀前的前提：

- 內容依 2026 年 12 月的原廠支援文件整理。畫面截自鈦坦科技的示範環境，本篇不含逐步操作教學。
- 封鎖建立 API token 是平台內建功能；有效期上限、token 清單、外部使用者的 token 控制與行動裝置 app 政策需要 Guard Standard。
- API token 的建立與使用方式，在 <a href="../atlassian-api-credentials-1-overview/" data-track="Guard 憑證與裝置篇：API 憑證系列總覽">API 憑證系列</a>有完整說明。

<div class="toc"><p class="toc__title">Atlassian Guard 管理員指南</p><ol>
<li><a href="../atlassian-guard-guide-1-three-layers/" data-track="Guard 管理員指南：三層防護篇">三層防護篇：平台內建、Standard、Premium 怎麼分</a></li>
<li><a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a></li>
<li><a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a></li>
<li>憑證與裝置篇：API token、service account 與行動裝置（本篇）</li>
<li><a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：資料出口篇">資料出口篇：data security policy 的六個控制項</a></li>
<li><a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：可視性篇">可視性篇：shadow IT 與稽核紀錄</a></li>
<li><a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a></li>
<li><a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：偵測篇">偵測篇：Guard Detect 的異常行為偵測</a></li>
<li><a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 管理員指南：選版與計費篇">選版與計費篇：怎麼算人數、估費用、決定買哪一版</a></li>
<li><a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較">功能對照表：Atlassian Guard 產品頁的方案比較</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>API token 的管控</li>
<li>service account</li>
<li>行動裝置 app 政策</li>
<li>限制與常見誤解</li>
<li>三個主要價值</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## API token 的管控

API token 讓腳本與整合工具以某個使用者的身分呼叫 API，權限等同那位使用者。管理員可以用的控制如下：

| 控制 | 需要的方案 | 說明 |
| --- | --- | --- |
| 允許或封鎖建立 token | 平台內建 | 在驗證政策裡設定，可以只讓特定政策的帳號建立 |
| 有效期上限 | Guard Standard | 可設為 1 到 365 天 |
| 檢視組織內的 token | Guard Standard | 查看受管理帳號建立了哪些 token |
| 外部使用者的 token | Guard Standard | 在外部使用者安全政策裡封鎖 |

沒有設定有效期上限時，新建立的 token 預設一年到期。上限設得越短，token 外流後能被利用的時間就越短，但負責人也要更常更換。

![API token activity 頁面列出每組 token 的名稱、類型、建立者、最後使用時間與到期日，並有 Revoke 按鈕。](./shot-tokens.webp)
<em>Insights 下的 API token activity 頁面：可以看到每組 token 最後使用的時間與到期日，並直接撤銷（建立者已遮蔽）。</em>

搭配多組驗證政策，可以做到「只有需要寫腳本的人能建立 token」：把這些帳號放在允許建立的政策，其他帳號放在封鎖的政策。

## service account

service account 是給整合與自動化使用的非人類身分。它不綁定任何一位員工，人員離職時整合不會中斷，也不佔產品的授權人數。

可以建立的數量依方案而定：

| 方案 | service account 上限 |
| --- | --- |
| 沒有 Guard | 5 個 |
| Guard Standard | 250 個 |
| Guard Premium | 1,000 個 |

![Service accounts 頁面列出 8 個 service account 與各自的憑證數量。](./shot-service.webp)
<em>Directory 下的 Service accounts 頁面：每個帳號持有幾組憑證都看得到（示範環境）。</em>

1,000 個的上限依原廠 Guard Premium 產品頁；支援文件把 1,000 個寫在 Enterprise 方案之下。數量會影響方案選擇時，建議向原廠確認。

service account 的建立方式、憑證類型與限制，見 <a href="../atlassian-api-credentials-3-service-account/" data-track="Guard 憑證與裝置篇：服務帳號篇">API 憑證系列的服務帳號篇</a>。

## 行動裝置 app 政策

行動裝置 app 政策控制的是 Atlassian 的行動 app，不是整支手機，所以不需要先導入完整的裝置管理系統。

- <strong>適用的 app：</strong> Jira、Confluence、Opsgenie 與 Rovo 的 iOS、Android app。
- <strong>適用的對象：</strong> 受管理帳號與外部使用者。

可以設定的項目：

| 類別 | 設定 |
| --- | --- |
| 資料外流 | 封鎖螢幕截圖與螢幕錄影；禁止剪下與複製；禁止分享、儲存與備份 |
| 裝置安全 | 要求資料加密；要求生物辨識或裝置密碼；封鎖已越獄或 root 的裝置 |
| 作業系統 | 設定最低版本；封鎖 iOS 的測試版系統與第三方鍵盤 |
| 通知 | 限制通知裡顯示的內容 |

![Mobile app policies 頁面顯示行動 app 使用人數，以及一組套用到 Confluence、Jira、Rovo、Opsgenie 的預設政策。](./shot-mobile.webp)
<em>Security 下的 Mobile app policies 頁面：行動 app 的使用人數與套用中的政策（示範環境）。</em>

政策也可以和 Microsoft Intune 整合，沿用公司既有的 app 保護設定。這個做法需要已驗證的網域，而且只適用受管理帳號，外部使用者不適用。

## 限制與常見誤解

- <strong>封鎖 token 不需要 Guard，但盤點需要。</strong> 沒有 Guard Standard 時可以封鎖，卻看不到組織內已經有哪些 token。
- <strong>service account 的憑證不會隨人員離職失效。</strong> 經手的人離職時，要另外輪替憑證。
- <strong>Atlassian Government Cloud 不提供行動裝置 app 政策。</strong>

## 三個主要價值

- <strong>token 有期限，也有清單。</strong> 管理員知道組織內有哪些 token，並能限制它們的有效期。
- <strong>整合不再綁在個人帳號上。</strong> 250 個 service account 足以把長期運作的整合全部移出個人帳號。
- <strong>手機上的資料有基本保護。</strong> 不必管理整支手機，就能限制截圖與複製。

## 結語

登入畫面以外的入口，往往是稽核時最難回答的部分。先盤點 token 與整合帳號，把長期運作的整合移到 service account，再用行動裝置 app 政策補上手機這一段。

- 上一篇：<a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：上一篇 驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a>
- 下一篇：<a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：下一篇 資料出口篇">資料出口篇：data security policy 的六個控制項</a>
- 功能對照表：<a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較（文末）">Atlassian Guard 產品頁的方案比較</a>

## 參考資料

- [Authentication policy settings for your organizations](https://support.atlassian.com/security-and-access-policies/docs/authentication-policy-settings-for-your-organizations/)
- [Understand user API tokens](https://support.atlassian.com/security-and-access-policies/docs/understand-user-api-tokens/)
- [View API token activity](https://support.atlassian.com/organization-administration/docs/view-user-api-tokens/)
- [Set API token access](https://support.atlassian.com/security-and-access-policies/docs/set-api-token-access/)
- [Understand service accounts](https://support.atlassian.com/user-management/docs/understand-service-accounts/)
- [Mobile policy (MAM) security controls and supported apps](https://support.atlassian.com/security-and-access-policies/docs/mobile-policy-mam-security-controls-and-supported-apps/)
- [Mobile app management (MAM) for Atlassian mobile apps](https://support.atlassian.com/security-and-access-policies/docs/mobile-app-management-mam-for-atlassian-mobile-apps/)
- [Integrate Intune security in a mobile app policy](https://support.atlassian.com/security-and-access-policies/docs/integrate-intune-security-in-a-mobile-app-policy/)
