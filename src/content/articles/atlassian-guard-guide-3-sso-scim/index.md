---
title: "[Atlassian Guard 管理員指南] 把帳號收回來：網域驗證、單一登入與 SCIM 自動佈建"
seoTitle: "Atlassian Guard 單一登入與 SCIM：網域驗證到自動佈建"
description: "Atlassian Guard Standard 的身分管理從網域驗證與認領帳號開始，再接上 SAML 單一登入與 SCIM 自動佈建。本文整理三者的前提、支援的 IdP、適用產品，以及避免管理員被鎖在外面的做法。"
category: blog
date: 2026-12-26
cover: ./cover.webp
tags: ["Atlassian Guard", "Guard", "資安", "SSO", "Jira 管理員"]
author: "Leo Chiang"
---

員工離職那天，IT 在公司的身分系統停用了帳號，卻沒有人記得去停用他的 Atlassian 帳號。幾個月後稽核才發現，這個帳號一直還能登入 Jira 與 Confluence。原因是 Atlassian 帳號和公司的身分系統之間沒有連動。

Guard Standard 的身分管理，就是把這些帳號收回組織，交給公司的 IdP 統一管理。整個過程分成三步：驗證網域並認領帳號、設定單一登入、設定自動佈建。

閱讀前的前提：

- 內容依 2026 年 12 月的原廠支援文件整理。畫面截自鈦坦科技的示範環境，本篇不含逐步操作教學。
- 網域驗證與認領帳號所有方案都能做；SAML 單一登入與 SCIM 自動佈建需要 Guard Standard。
- 文中的 IdP 是指公司的身分識別提供者，例如 Okta、Microsoft Entra ID、Google Workspace。

<div class="toc"><p class="toc__title">Atlassian Guard 管理員指南</p><ol>
<li><a href="../atlassian-guard-guide-1-three-layers/" data-track="Guard 管理員指南：三層防護篇">三層防護篇：平台內建、Standard、Premium 怎麼分</a></li>
<li>帳號篇：網域驗證、單一登入與 SCIM（本篇）</li>
<li><a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a></li>
<li><a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a></li>
<li><a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：資料出口篇">資料出口篇：data security policy 的六個控制項</a></li>
<li><a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：可視性篇">可視性篇：shadow IT 與稽核紀錄</a></li>
<li><a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a></li>
<li><a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：偵測篇">偵測篇：Guard Detect 的異常行為偵測</a></li>
<li><a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 管理員指南：選版與計費篇">選版與計費篇：怎麼算人數、估費用、決定買哪一版</a></li>
<li><a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較">功能對照表：Atlassian Guard 產品頁的方案比較</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>第一步：驗證網域並認領帳號</li>
<li>第二步：SAML 單一登入</li>
<li>第三步：SCIM 自動佈建</li>
<li>使用 Google Workspace 的組織</li>
<li>避免管理員被鎖在外面</li>
<li>限制與常見誤解</li>
<li>三個主要價值</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 第一步：驗證網域並認領帳號

Guard 的政策只對受管理帳號生效。要讓帳號成為受管理帳號，要先做兩件事，而且兩件事是分開的。

<strong>驗證網域</strong>

向 Atlassian 證明公司擁有這個 email 網域。有三種方法：

| 方法 | 做法 |
| --- | --- |
| DNS TXT | 在網域的 DNS 加一筆 TXT 紀錄 |
| HTTPS | 把指定的 HTML 檔上傳到網站根目錄 |
| Google Workspace 或 Microsoft Entra ID | 連接之後，該 IdP 名下的網域自動完成驗證 |

原廠建議同一個網域用一種以上的方法驗證，降低驗證失效的風險。公共信箱的網域不能驗證。

![Domains 頁面列出三個已驗證的網域，以及各自的帳號數、受管理帳號數與認領設定。](./shot-domains.webp)
<em>Directory 下的 Domains 頁面：每個網域的驗證方式、受管理帳號數與認領設定都列在這裡（示範環境）。</em>

<strong>認領帳號</strong>

網域驗證完成後，使用這個網域註冊的帳號還不是受管理帳號，要再認領一次。

- 可以全部認領，也可以上傳 email 清單只認領一部分。原廠建議全部認領。
- 可以設定為自動認領，之後用這個網域新建立的帳號會自動納入。
- 從 IdP 同步進來的帳號會自動認領。

認領帳號會影響 Guard 的計費人數。認領之前，建議先盤點這個網域底下有多少帳號，算法見<a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 帳號篇：選版與計費篇">選版與計費篇</a>。

## 第二步：SAML 單一登入

設定單一登入之後，受管理帳號要經過公司的 IdP 驗證才能登入，密碼規則與多因素驗證由 IdP 統一控管。

<strong>設定的前提</strong>

- 訂閱 Guard Standard，並且是組織管理員。
- 至少驗證一個網域。
- 新增一個 IdP 目錄，並把已驗證的網域連到這個目錄。

<strong>適用的產品</strong>

依原廠的方案對照表，SAML 單一登入適用 Jira、Jira Service Management、Jira Product Discovery、Jira Align、Confluence、Bitbucket、Trello 與 Statuspage。

<strong>支援的 IdP</strong>

原廠的支援清單包含 AD FS、Auth0、CyberArk Idaptive、Duo、Google Workspace、JumpCloud、Microsoft Entra ID、Okta、OneLogin 與 Ping Identity。其他 IdP 只要支援 SAML 2.0 也可以使用，但原廠只對清單內的 IdP 提供設定指引。

<strong>可以連接幾個 IdP</strong>

| 方案 | 可連接的 IdP |
| --- | --- |
| Guard Standard | 一個 |
| Cloud Enterprise | 多個 |

每個網域只能對應一個 SAML IdP。集團內不同子公司各用各的 IdP 時，要評估 Enterprise 方案。

![Identity providers 頁面列出一個目錄，單一登入為 Google Workspace SSO，佈建狀態為 Disabled。](./shot-idp.webp)
<em>Security 下的 Identity providers 頁面：每個目錄的單一登入與佈建狀態分開顯示（示範環境）。</em>

## 第三步：SCIM 自動佈建

單一登入只管登入的那一刻，帳號的建立與停用還是要有人處理。SCIM 自動佈建讓 IdP 把帳號與群組同步到 Atlassian。

- <strong>同步使用者：</strong> 建立、更新、啟用與停用。
- <strong>同步群組：</strong> 建立、刪除與成員異動，可用於 Jira 與 Confluence。
- <strong>離職：</strong> 在 IdP 停用或刪除使用者，Atlassian 的帳號會被停用。

只設定單一登入、沒有設定自動佈建時，無法從 IdP 停用 Atlassian 的帳號。這是兩者最重要的差別。

設定的前提和單一登入相同，另外至少要管理一個 Jira 或 Confluence 站台。支援自動佈建的 IdP 包含 Auth0、CyberArk Idaptive、Duo、Google Workspace、JumpCloud、Microsoft Entra ID、Okta、OneLogin 與 Ping Identity，也可以用 user provisioning API 自行串接。

<strong>just-in-time 佈建</strong>

把網域連到 IdP 目錄，並在預設的驗證政策強制單一登入之後，使用者第一次用單一登入進來時，會自動建立帳號。

## 使用 Google Workspace 的組織

Google Workspace 有獨立的同步方式，所有方案都可以使用，但功能依有沒有 Guard Standard 而不同：

| 功能 | 沒有 Guard | 有 Guard Standard |
| --- | --- | --- |
| 同步的群組 | 所有使用者同步到單一群組 | 可以同步指定的群組 |
| 在 Google 停權後 | 要手動停用 Atlassian 帳號 | 自動停用 |
| 強制只能用 Google 登入 | 不可以 | 可以 |

這個方式是單向同步，每 4 小時一次。使用這個方式連接之後，就不能再設定 SCIM 佈建或 SAML 單一登入，兩種做法要擇一。

## 避免管理員被鎖在外面

單一登入設定錯誤時，所有受管理帳號都可能無法登入，包含管理員自己。原廠在設定文件裡提供的做法是：

- 設定單一登入之前，先用未驗證網域的 email 建立一個 Atlassian 帳號，並設為組織管理員。
- 有多組驗證政策時，把這個帳號放進不強制單一登入的政策。
- 單一登入出問題時，用這個帳號登入排除問題，或暫時停用單一登入。

原廠把它當成設定與測試期間的做法。鈦坦科技建議設定完成後也保留這個帳號，並妥善保管它的登入資訊。

## 限制與常見誤解

- <strong>驗證網域不等於認領帳號。</strong> 只驗證不認領，帳號仍然不受政策管理。
- <strong>單一登入不支援 OpenID Connect。</strong> 原廠明確說明只能使用 SAML。
- <strong>有單一登入不代表離職會自動停用。</strong> 要搭配自動佈建。
- <strong>群組同步的適用產品，原廠兩份文件的說法不同。</strong> 兩份都列出 Jira 與 Confluence，都排除 Bitbucket，Trello 則一份寫可以、一份寫不行。
- <strong>外部使用者不在這個範圍內。</strong> 非公司網域的協作者要用外部使用者安全政策管理，見<a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 帳號篇：驗證政策篇">驗證政策篇</a>。

## 三個主要價值

- <strong>登入方式一致。</strong> 全公司用同一套密碼規則與多因素驗證，稽核時能明確回答誰用什麼方式登入。
- <strong>離職帳號自動回收。</strong> 在 IdP 停用一次，Atlassian 的帳號跟著停用。
- <strong>到職不必逐站台開帳號。</strong> 依 IdP 的群組決定存取權，人員調動時跟著群組調整。

## 結語

身分管理的順序是先認領、再單一登入、最後自動佈建。每一步完成後都能獨立帶來效果，可以分階段導入，不必一次到位。

- 上一篇：<a href="../atlassian-guard-guide-1-three-layers/" data-track="Guard 管理員指南：上一篇 三層防護篇">三層防護篇：平台內建、Standard、Premium 怎麼分</a>
- 下一篇：<a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：下一篇 驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a>
- 功能對照表：<a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較（文末）">Atlassian Guard 產品頁的方案比較</a>

## 參考資料

- [Verify a domain to manage accounts](https://support.atlassian.com/user-management/docs/verify-a-domain-to-manage-accounts/)
- [Configure SAML single sign-on with an identity provider](https://support.atlassian.com/security-and-access-policies/docs/configure-saml-single-sign-on-with-an-identity-provider/)
- [Supported identity providers](https://support.atlassian.com/provisioning-users/docs/supported-identity-providers/)
- [Add identity providers to connect users](https://support.atlassian.com/provisioning-users/docs/add-identity-providers-to-connect-users/)
- [Understand user provisioning](https://support.atlassian.com/provisioning-users/docs/understand-user-provisioning/)
- [Configure user provisioning with an identity provider](https://support.atlassian.com/provisioning-users/docs/configure-user-provisioning-with-an-identity-provider/)
- [Connect to Google Workspace](https://support.atlassian.com/provisioning-users/docs/connect-to-g-suite/)
- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/)
