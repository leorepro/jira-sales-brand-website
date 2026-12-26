---
title: "[Atlassian Guard 管理員指南] 驗證政策與外部使用者：不同身分套用不同的登入規則"
seoTitle: "Atlassian Guard 驗證政策與外部使用者安全政策"
description: "Atlassian Guard Standard 可以建立多組驗證政策，並用外部使用者安全政策管理非公司網域的協作者。本文整理各設定項目需要的方案、non-billable policy 的限制，以及外部使用者的計費方式。"
category: blog
date: 2026-12-21
cover: ./cover.webp
tags: ["Atlassian Guard", "Guard", "資安", "權限治理", "Jira 管理員"]
author: "Leo Chiang"
---

公司裡登入 Jira 與 Confluence 的人不只一種：正職員工走公司的單一登入，剛併購進來的團隊還沒納入 IdP，外部廠商則用自己公司的信箱。如果所有人只能套同一套登入規則，管理員就得在「太鬆」與「有人進不來」之間二選一。

Guard Standard 的做法是把帳號分群，每一群套用不同的驗證政策；非公司網域的協作者，另外由外部使用者安全政策管理。

閱讀前的前提：

- 內容依 2026 年 12 月的原廠支援文件整理。畫面截自鈦坦科技的示範環境，本篇不含逐步操作教學。
- 多組驗證政策與外部使用者安全政策需要 Guard Standard。
- 驗證政策只對受管理帳號生效，組織要先驗證網域並認領帳號。

<div class="toc"><p class="toc__title">Atlassian Guard 管理員指南</p><ol>
<li><a href="../atlassian-guard-guide-1-three-layers/" data-track="Guard 管理員指南：三層防護篇">三層防護篇：平台內建、Standard、Premium 怎麼分</a></li>
<li><a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a></li>
<li>驗證政策篇：不同身分套用不同的登入規則（本篇）</li>
<li><a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a></li>
<li><a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：資料出口篇">資料出口篇：data security policy 的六個控制項</a></li>
<li><a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：可視性篇">可視性篇：shadow IT 與稽核紀錄</a></li>
<li><a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a></li>
<li><a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：偵測篇">偵測篇：Guard Detect 的異常行為偵測</a></li>
<li><a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 管理員指南：選版與計費篇">選版與計費篇：怎麼算人數、估費用、決定買哪一版</a></li>
<li><a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較">功能對照表：Atlassian Guard 產品頁的方案比較</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>驗證政策管什麼</li>
<li>多組政策怎麼分</li>
<li>non-billable policy</li>
<li>外部使用者安全政策</li>
<li>外部使用者的計費</li>
<li>限制與常見誤解</li>
<li>三個主要價值</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 驗證政策管什麼

驗證政策是一組登入規則，套用在一群受管理帳號上。規則裡的設定項目，有些所有組織都能用，有些需要 Guard Standard：

| 設定 | 平台內建 | 需要 Guard Standard |
| --- | --- | --- |
| 兩步驟驗證 | 有 | |
| 密碼強度與密碼到期 | 有 | |
| 閒置工作階段時間 | 有 | |
| 允許或封鎖建立 API token | 有 | |
| 第三方帳號登入 | 有 | |
| 強制單一登入 | | 有 |
| 固定的工作階段到期時間 | | 有 |
| 行動裝置的工作階段到期時間 | | 有 |
| API token 有效期上限 | | 有 |

沒有 Guard 的組織只有一組政策，所有受管理帳號套用同樣的規則。訂閱 Guard Standard 之後才能建立多組政策。

![Authentication policies 頁面並排顯示兩組政策，各自列出單一登入、兩步驟驗證、密碼、工作階段與 API token 的設定。](./shot-policies.webp)
<em>Security 下的 Authentication policies 頁面：每組政策的成員數與各項設定一目了然（示範環境）。</em>

![單一驗證政策的 Settings 分頁，依序列出 Single sign-on、Passkeys、Two-step verification、Third-party login 與 Password requirements。](./shot-policy-settings.webp)
<em>點進單一政策的 Settings 分頁：各項登入規則由上而下排列，右上角可以一次撤銷成員的 API token、重設工作階段與密碼（示範環境）。</em>

## 多組政策怎麼分

以下是鈦坦科技常見的分法，不是原廠的規定：

- <strong>主要政策：</strong> 正職員工，強制單一登入，由 IdP 控管密碼與多因素驗證。
- <strong>過渡政策：</strong> 還沒納入 IdP 的帳號，例如剛併購的團隊。先要求兩步驟驗證，等帳號進了 IdP 再移到主要政策。
- <strong>測試政策：</strong> 新規則上線前，先放幾個帳號進來驗證，確認不會把人擋在外面。

強制單一登入之前，建議先用測試政策確認 IdP 的設定正確，再把其他帳號移進來。

## non-billable policy

non-billable policy 是一組不計入 Guard Standard 帳單的政策，用來放不需要集中管控的帳號。它的限制如下：

- 一個組織只能有一組。
- 從 IdP 同步進來的使用者不能放入。
- 放進去的帳號不能強制單一登入。
- 只能建立在本機目錄，不能建立在 IdP 目錄。

non-billable policy 內的帳號如果有 Jira 或 Confluence 的存取權，仍然會計入 Guard Premium。計費的算法見<a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 驗證政策篇：選版與計費篇">選版與計費篇</a>。

## 外部使用者安全政策

外部使用者是指非公司網域、被邀請進來協作的帳號。這些帳號不歸組織管理，驗證政策套不上去，要用外部使用者安全政策來要求。可以設定的項目：

| 設定 | 說明 |
| --- | --- |
| 登入驗證 | 要求單一登入，或要求一次性驗證碼 |
| 工作階段 | 設定到期時間，閒置時限可以設在 15 分鐘到 30 天之間 |
| API token | 封鎖外部使用者以 API token 存取 |
| 內容與通知的可見範圍 | 控制 email 與通知裡顯示的內容 |
| Atlassian MCP server | 外部使用者有獨立的設定 |

![External users 頁面顯示 77 位外部使用者套用同一組政策，驗證方式為 None，API token 為 Allow。](./shot-external.webp)
<em>Security 下的 External users 頁面：外部使用者人數、驗證方式與 API token 設定（示範環境）。</em>

一次性驗證碼的做法是：外部使用者用自己的帳號登入之後，還要再輸入寄到信箱的驗證碼，才能進入組織的內容。

## 外部使用者的計費

外部使用者政策內的帳號，預設計入 Guard Standard 的帳單。政策可以改為不計費，代價如下：

| | 計費的政策 | 不計費的政策 |
| --- | --- | --- |
| 要求單一登入 | 可以 | 不可以 |
| 一次性驗證碼 | 可以 | 可以 |
| 工作階段時間 | 可以 | 可以 |
| API token 存取控制 | 可以 | 可以 |

外部協作者人數多、又不需要走公司的單一登入時，改為不計費可以明顯降低費用。

## 限制與常見誤解

- <strong>兩步驟驗證不需要 Guard。</strong> 所有方案都可以要求受管理帳號使用兩步驟驗證，封鎖建立 API token 也是內建功能。
- <strong>取消訂閱後只會留下一組政策。</strong> 有 non-billable policy 就留它，否則留預設政策。
- <strong>取消訂閱後兩步驟驗證不會自動關閉。</strong> 已啟用的帳號維持啟用，但使用者可以自行關閉。
- <strong>non-billable policy 是刻意留下的缺口。</strong> 放進去的帳號不受單一登入保護，數量要盡量少。

## 三個主要價值

- <strong>不同身分套不同強度。</strong> 正職、過渡期帳號與外部協作者各有規則，不必互相遷就。
- <strong>新規則可以小範圍先試。</strong> 用測試政策驗證之後再全面套用，降低把人擋在外面的風險。
- <strong>外部協作者也有登入要求。</strong> 不歸組織管理的帳號，同樣可以要求驗證碼與工作階段時間。

## 結語

驗證政策的重點是分群。先盤點組織裡有哪幾種帳號，再決定每一群要走單一登入、兩步驟驗證，還是放進 non-billable policy。

- 上一篇：<a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：上一篇 帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a>
- 下一篇：<a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：下一篇 憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a>
- 功能對照表：<a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較（文末）">Atlassian Guard 產品頁的方案比較</a>

## 參考資料

- [Authentication policy settings for your organizations](https://support.atlassian.com/security-and-access-policies/docs/authentication-policy-settings-for-your-organizations/)
- [Enforce two-step verification](https://support.atlassian.com/security-and-access-policies/docs/enforce-two-step-verification/)
- [What is a non-billable policy?](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-non-billable-policy/)
- [What is an external user security policy?](https://support.atlassian.com/security-and-access-policies/docs/what-is-an-external-user-security-policy/)
- [Available external user security settings](https://support.atlassian.com/security-and-access-policies/docs/available-external-user-security-settings/)
- [Set idle session duration for external users](https://support.atlassian.com/security-and-access-policies/docs/set-idle-session-duration-for-external-users/)
- [Make external user policy non-billable](https://support.atlassian.com/security-and-access-policies/docs/make-external-user-policy-non-billable/)
- [Unsubscribe from Atlassian Guard](https://support.atlassian.com/subscriptions-and-billing/docs/unsubscribe-from-atlassian-guard/)
