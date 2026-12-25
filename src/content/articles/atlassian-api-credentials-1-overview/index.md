---
title: "[API 憑證系列 1] Atlassian Cloud 三種 API 憑證怎麼選：個人 API token、服務帳號、組織 API key 一次看懂"
seoTitle: "Atlassian Cloud API 憑證怎麼選：API token、服務帳號、API key"
description: "Atlassian Cloud 的 API 憑證分成個人 API token、服務帳號憑證與組織 API key。本文整理三者各自代表誰、能呼叫哪些 API，以及依用途選擇的方式，並附三個情境示範。"
category: blog
date: 2026-12-25
cover: ./cover.webp
tags: ["API token", "Service account", "Admin API", "Jira 管理員", "權限治理"]
author: "Leo Chiang"
---

Atlassian Cloud 的 API 憑證分成三種：個人 API token、服務帳號憑證、組織 API key。三者代表的對象不同，能呼叫的 API 也不同。

過去常見的做法是：某位同仁用自己的帳號產生一組 API token，貼進腳本或整合工具後長期使用。這種做法有三個問題：

- token 的權限等同該同仁的帳號，範圍過大。
- 同仁離職或調職後，帳號一停用，整合就跟著中斷。
- 管理員不清楚組織內還有多少 token 在使用。

這篇是系列的總覽，說明三種憑證各自代表誰、能做什麼，以及如何依用途選擇。建立步驟與實作細節放在後面三篇。

閱讀前的前提：

- 本系列以 Atlassian Cloud 為範圍，依 2026 年 12 月的原廠文件與管理介面整理。
- 部分管控功能需要 Atlassian Guard，文中會個別標示。
- 介面名稱與選單位置可能隨原廠改版調整，請以實際畫面為準。

<div class="toc"><p class="toc__title">API 憑證系列</p><ol>
<li>總覽篇：三種 API 憑證怎麼選（本篇）</li>
<li><a href="../atlassian-api-credentials-2-user-api-token/" data-track="API 憑證系列：2 使用者篇">使用者篇：建立有 scope 的 API token 並呼叫 Jira REST API</a></li>
<li><a href="../atlassian-api-credentials-3-service-account/" data-track="API 憑證系列：3 服務帳號篇">服務帳號篇：用服務帳號取代綁定個人帳號的整合</a></li>
<li><a href="../atlassian-api-credentials-4-admin-api-key/" data-track="API 憑證系列：4 管理員篇">管理員篇：組織 API key、Admin API 與全組織的 token 管控</a></li>
<li><a href="../atlassian-api-token-scopes/" data-track="API 憑證系列：Scope 字典">參考資料：Scope 字典，Jira 與 Confluence 的 scope 中文對照</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>三種憑證代表誰、能呼叫哪一組 API</li>
<li>三者的共通規則</li>
<li>如何選擇憑證</li>
<li>AI 工具與 Atlassian MCP server</li>
<li>三個情境的選擇示範</li>
<li>原廠建議的共通原則</li>
<li>改用新做法的三個好處</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 三種憑證代表誰、能呼叫哪一組 API

三種憑證的差別在於「代表誰」與「能呼叫哪一組 API」。

![三種憑證的比較：個人 API token 代表使用者本人，服務帳號憑證代表不對應真人的服務帳號，組織 API key 代表整個組織。](./figure-01.webp)
<em>三種憑證代表的對象與可呼叫的 API 範圍。</em>

### 個人 API token

- 任何使用者都可以在自己的 Atlassian 帳號安全性頁面建立。
- 代表使用者本人，權限不會超過該帳號原有的權限。
- 分成有 scope 與無 scope 兩種，原廠建議優先使用有 scope 的版本。
- 無 scope 的 token 可用於 Jira Cloud、Confluence Cloud、Jira Align 的 REST API 與 Bitbucket Cloud；有 scope 的 token 在建立時要指定一個 app。

### 服務帳號憑證

- 由組織管理員在 Atlassian Administration 建立。
- 代表一個不對應真人的服務帳號，不計入 Jira 或 Confluence 的使用者數。
- 可以建立 API token，或由 client ID 與 client secret 組成的 OAuth 2.0 憑證。
- 適合長期運作的系統整合與自動化。

### 組織 API key

- 由組織管理員在 Atlassian Administration 建立。
- 代表整個組織，不綁定個別管理員。
- 用來呼叫 Admin API，管理的是組織設定、使用者、政策與稽核紀錄，不是 Jira 或 Confluence 裡的內容。

## 三者的共通規則

- 內容只在建立當下顯示一次，原廠不保存，遺失只能重建。
- 撤銷是永久操作，無法復原。
- API token 與組織 API key 的效期最長一年，到期前需要輪替。服務帳號的 OAuth 2.0 憑證是例外：管理介面的到期欄位顯示為 Never，要自行規劃更換。
- 個人 API token 的長度不固定，腳本不要假設固定長度。

## 如何選擇憑證

依兩個問題判斷：要管理的是組織還是內容，執行操作的是人還是系統。

![依用途選擇憑證：管理組織用組織 API key；存取 Jira 或 Confluence 內容時，系統整合用服務帳號，個人腳本用個人 API token。](./figure-02.webp)
<em>依用途選擇憑證。</em>

- 要管理使用者、政策、稽核紀錄或用量：使用組織 API key。
- 長期運作的系統整合：使用服務帳號。對接的工具支援 client credentials 時建立 OAuth 2.0 憑證，否則建立 API token。
- 個人腳本或一次性的資料處理：使用有 scope 的個人 API token。
- 工具還不支援有 scope 的 token：使用無 scope 的個人 token，並設定較短的效期。

### 服務帳號的兩種憑證怎麼選

| 比較項目 | OAuth 2.0 憑證 | API token |
| --- | --- | --- |
| 原廠建議 | 建立畫面標示為 Recommended | 未標示 |
| 每次請求所帶憑證的效期 | 60 分鐘 | 1 到 365 天 |
| 實作複雜度 | 較高，要先換取 access token | 低，直接使用 |
| 適合情境 | 正式環境的長期系統整合 | 簡單腳本，以及只能填固定憑證的工具 |

完整的逐項比較見<a href="../atlassian-api-credentials-3-service-account/#oauth-20-與-api-token-的比較" data-track="API 憑證系列：服務帳號篇的憑證比較">服務帳號篇的「OAuth 2.0 與 API token 的比較」</a>。

## AI 工具與 Atlassian MCP server

Atlassian MCP server（原廠文件的名稱是 Atlassian Rovo MCP Server）除了 OAuth 2.1，也支援用 API token 驗證：個人 API token 使用 Basic，服務帳號的憑證使用 Bearer。

- 前提是組織管理員已經啟用 API token 驗證。
- 建立 token 時要勾選 MCP 需要的 scope。多數 app 是名稱中帶有 `agent-interface` 的 scope，Jira Service Management 與 Teamwork Graph 等另有專屬的 scope，請以原廠清單為準。
- 部分工具不能用 API token 呼叫，例如 `delete_jira` 與 `manage_jira` 這兩組權限必須使用 OAuth 2.1。
- 由使用者操作的互動式情境，原廠建議使用 OAuth 2.1；API token 適合無人值守的自動化。

MCP server 的連線與權限控管，可以搭配<a href="../atlassian-mcp-server-admin-controls/" data-track="延伸閱讀：Atlassian MCP server 管理設定">Atlassian MCP server 管理設定：六個控制點與十二個情境</a>一起看；哪些呼叫會用到 Rovo credits，見<a href="../rovo-credits-mcp-billing/" data-track="延伸閱讀：MCP 與 Rovo credits">MCP 的計費規則與預算試算</a>。

## 三個情境的選擇示範

同一家公司有三個需求，各自對應一種憑證：

- <strong>PM 想每週把專案的工作項目匯出成報表。</strong> 這是個人腳本。建立有 scope 的個人 API token，只勾選 `read:jira-work`。
- <strong>IT 要讓 ERP 與 Jira 長期同步狀態。</strong> 這是系統整合。建立服務帳號，使用 OAuth 2.0 憑證。
- <strong>資安要把稽核紀錄匯入 SIEM。</strong> 管理對象是組織。建立有 scope 的組織 API key，只勾選 `read:events:admin`。

## 原廠建議的共通原則

- 有 scope 的憑證優先於無 scope 的憑證。
- Classic scope 能滿足需求時優先使用，不夠用才選 Granular scope。
- 服務帳號的憑證優先選擇 OAuth 2.0。
- 憑證比照密碼保管，並定期撤銷不再使用的憑證。

各項建議的出處整理在<a href="../atlassian-api-credentials-4-admin-api-key/#原廠建議與出處" data-track="API 憑證系列：管理員篇的原廠建議">管理員篇的「原廠建議與出處」</a>。

## 改用新做法的三個好處

1. <strong>最小權限。</strong> scope 讓每一組憑證只能執行必要的動作，外流時影響的範圍比較小。
2. <strong>整合不綁個人。</strong> 服務帳號讓整合不受人員異動影響，也不計入使用者數。
3. <strong>管理員可以掌握。</strong> 組織 API key 與 token 管控功能，讓管理員可以盤點、限制與撤銷組織內的憑證。

## 結語

Atlassian Cloud 的 API 憑證，已經從「一組 token 呼叫所有 API」改為「依用途選擇憑證、用 scope 限制權限」。個人腳本使用有 scope 的 API token，系統整合使用服務帳號，組織管理使用組織 API key。

接下來三篇分別說明每一種憑證的建立步驟與實務應用：

- <a href="../atlassian-api-credentials-2-user-api-token/" data-track="API 憑證系列：下一篇 使用者篇">使用者篇：建立有 scope 的 API token 並呼叫 Jira REST API</a>
- <a href="../atlassian-api-credentials-3-service-account/" data-track="API 憑證系列：3 服務帳號篇（文末）">服務帳號篇：用服務帳號取代綁定個人帳號的整合</a>
- <a href="../atlassian-api-credentials-4-admin-api-key/" data-track="API 憑證系列：4 管理員篇（文末）">管理員篇：組織 API key、Admin API 與全組織的 token 管控</a>

## 參考資料

- [Manage API tokens for your Atlassian account](https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/)
- [Understand service accounts](https://support.atlassian.com/user-management/docs/understand-service-accounts/)
- [Create OAuth 2.0 credential for service accounts](https://support.atlassian.com/user-management/docs/create-oauth-2-0-credential-for-service-accounts/)
- [Manage an organization with the admin APIs](https://support.atlassian.com/organization-administration/docs/manage-an-organization-with-the-admin-apis/)
- [Rovo MCP Server: Configuring authentication via API token](https://developer.atlassian.com/cloud/rovo-mcp/guides/configuring-authentication-via-api-token/)
