---
title: "[API 憑證系列 4] 組織 API key、Admin API 與全組織的 token 管控：管理員如何限制、檢視與撤銷 API token"
seoTitle: "Atlassian 組織 API key 與 Admin API：管理員的 token 管控做法"
description: "Atlassian 組織 API key 用來呼叫 Admin API。本文說明建立方式、常用 scope 與實務應用，以及管理員如何用驗證政策、token 清單與 Admin API 限制、檢視與撤銷組織內的 API token。"
category: blog
date: 2026-12-25
cover: ./cover.webp
tags: ["Admin API", "API key", "Atlassian Guard", "API token", "Jira 管理員"]
author: "Leo Chiang"
---

組織 API key 用來呼叫 Admin API，管理的對象是整個組織。搭配 token 管控功能，管理員可以限制、檢視與撤銷組織內的 API token。

使用者可以自己建立 API token。管理員如果沒有對應的工具，就回答不了三個基本問題：組織內有多少 token、是誰建立的、發生資安事件時能不能立刻撤銷。

這篇說明組織 API key 的建立方式、Admin API 能做的事，以及管理員管控使用者 token 的三個層面。

閱讀前的前提：

- 組織 API key 在所有 Atlassian Cloud 方案都可以使用，由組織管理員建立。
- 用驗證政策封鎖 API token 是內建功能；設定 API token 的效期上限、檢視使用者的 token 清單，以及管控外部使用者的 API token，需要 Atlassian Guard Standard。
- token 的管控只適用於已驗證網域下的受管帳號。
- 畫面截自 2026 年 12 月的 Atlassian Administration，介面可能隨原廠改版調整。

<div class="toc"><p class="toc__title">API 憑證系列</p><ol>
<li><a href="../atlassian-api-credentials-1-overview/" data-track="API 憑證系列：1 總覽篇">總覽篇：三種 API 憑證怎麼選</a></li>
<li><a href="../atlassian-api-credentials-2-user-api-token/" data-track="API 憑證系列：2 使用者篇">使用者篇：建立有 scope 的 API token 並呼叫 Jira REST API</a></li>
<li><a href="../atlassian-api-credentials-3-service-account/" data-track="API 憑證系列：3 服務帳號篇">服務帳號篇：用服務帳號取代綁定個人帳號的整合</a></li>
<li>管理員篇：組織 API key、Admin API 與全組織的 token 管控（本篇）</li>
<li><a href="../atlassian-api-token-scopes/" data-track="API 憑證系列：Scope 字典">參考資料：Scope 字典，Jira 與 Confluence 的 scope 中文對照</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>組織 API key 與 Admin API</li>
<li>建立有 scope 的 API key</li>
<li>Admin API 的實務應用</li>
<li>管控使用者 token 的三個層面</li>
<li>組織內有大量 token 時如何管理</li>
<li>原廠建議與出處</li>
<li>建議的治理做法</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 組織 API key 與 Admin API

Admin API 分成四組：

- Organization REST API：管理組織設定。
- User management REST API：管理使用者帳號。
- Classification REST API：管理資料分類等級。
- Admin control REST API：管理驗證政策與資源存取。

### 有 scope 與無 scope

- 有 scope 的 key 只能執行 scope 允許的動作，比較安全。
- 無 scope 的 key 可以存取所有 Admin API，建立畫面會提醒這可能有安全風險。
- 不是每個端點都支援 scope。不在 scope 清單內的端點，只能使用無 scope 的 key。

### 常用的 scope

| 範圍 | Scope | 用途 |
| --- | --- | --- |
| 帳號 | `read:accounts:admin` | 讀取組織內的使用者 |
| 群組與目錄 | `read:groups:admin`、`read:directories:admin` | 讀取群組與目錄 |
| 稽核 | `read:events:admin` | 查詢稽核紀錄 |
| 政策 | `read:policies:admin`、`write:policies:admin` | 讀取與更新政策 |
| 使用者的 token | `read:tokens:admin`、`delete:tokens:admin` | 讀取與撤銷使用者的 API token |
| 服務帳號的 token | `read:service-accounts-tokens:admin`、`delete:service-accounts-tokens:admin` | 讀取與撤銷服務帳號的 API token |
| 用量 | `read:meters:admin`、`write:meters:admin` | 讀取用量與設定上限 |
| 資料分類 | `read:classification-levels:admin` | 讀取資料分類等級 |

## 建立有 scope 的 API key

1. 前往 Atlassian Administration，選擇組織。
2. 選擇「Organization settings」，再選擇「API keys」。
3. 選擇「Create API key」，在類型畫面選擇「API key with scopes」。
4. 輸入名稱、選擇到期日，並勾選 scope。
5. 檢查設定後選擇「Create」，並複製 key。

第 3 步的順序依 2026 年 12 月的畫面撰寫。原廠文件的寫法是先選「API keys with scopes」再選「Create API key」，兩者選到的是同一種 key。

![API keys 頁面，列出每把 key 的建立者、scope 數量、最後使用時間與到期日。](./shot-key-list.webp)
<em>Organization settings 的 API keys 頁面，列出每把 key 的建立者、scope 數量、最後使用時間與到期日。</em>

![Before you begin 畫面，API key with scopes 標示為 Recommended，另一個選項是 API key without scopes。](./shot-key-type.webp)
<em>建立 API key 時先選擇有沒有 scope，介面把有 scope 的版本標示為 Recommended。</em>

下面的範例查詢組織內的使用者 API token 數量，需要 `read:tokens:admin`：

```bash
curl --request GET \
  --url "https://api.atlassian.com/admin/api-access/v1/orgs/{orgId}/api-tokens/count" \
  --header "Authorization: Bearer {api_key}" \
  --header "Accept: application/json"
```

### 管理上的注意事項

- key 的效期最長一年。
- key 屬於組織，不屬於個別管理員，但內容只有建立者看得到。
- key 的內容只應該分享給其他組織管理員。
- 管理員離職時，建議撤銷他建立的所有 key。
- 撤銷是永久操作，最長可能要 10 分鐘才會生效。

## Admin API 的實務應用

- 把稽核紀錄定期匯入 SIEM 或資安監控平台。
- 產出使用者與群組清單，用於授權盤點與續約試算。
- 查詢組織的用量。
- 檢查驗證政策是否符合內部的合規要求。
- 定期統計組織內的 API token 與服務帳號憑證數量。

## 管控使用者 token 的三個層面

![管控使用者 token 的三個層面：限制誰能建立與使用、檢視誰在使用、撤銷。](./figure-01.webp)
<em>管控使用者 token 的三個層面。</em>

### 限制誰能建立與使用

- 在 Security 的 Authentication policies，可以封鎖該政策的成員建立新的 API token 或使用既有的 token。這是內建功能，設定後最長可能要 10 分鐘才生效。
- 在 Security 的 External users，可以允許或封鎖外部使用者的 API token 存取，需要 Atlassian Guard Standard。
- 實務做法：一般員工的驗證政策關閉 API token，另外設一個政策，只開放給有需要的技術人員。

![Authentication policies 的政策卡片，底部有 API tokens（Allowed）與 API token expires（365 days）兩項設定。](./shot-authpol.webp)
<em>Authentication policies 的每個政策都有 API tokens（是否允許）與 API token expires（效期上限）兩項設定，後者需要 Atlassian Guard Standard。</em>

![External users 頁面，政策列表有 API token access 欄位。](./shot-ext.webp)
<em>External users 政策的 API token access 欄位，決定外部使用者能不能使用 API token（圖中的人數已遮蔽）。</em>

### 檢視誰在使用

- 管理員可以在 Atlassian Administration 集中檢視受管帳號的有效 API token，需要 Atlassian Guard Standard。
- 也可以透過 Admin API 取得組織內使用者 token 的清單與數量，需要 `read:tokens:admin`。
- 服務帳號的 token 另有對應的端點，需要 `read:service-accounts-tokens:admin`。

### 撤銷

- 在管理介面的 token 清單，可以撤銷一組或多組 token。
- Admin API 提供一次撤銷組織內使用者 token 的端點，需要 `delete:tokens:admin`。

```bash
# 撤銷組織內受管使用者的 API token，執行前務必確認影響範圍
curl --request DELETE \
  --url "https://api.atlassian.com/admin/api-access/v1/orgs/{orgId}/api-tokens" \
  --header "Authorization: Bearer {api_key}"
```

全組織撤銷是用在資安事件的應變。執行之後，所有使用個人 token 的腳本與整合都會中斷，執行前要先確認受影響的範圍，並查閱原廠 API 文件確認可用的參數。

## 組織內有大量 token 時如何管理

使用者、服務帳號與管理員都能建立憑證，組織管理員要在幾個不同的位置分別管理。

| 憑證 | 管理位置 | 可以做的事 |
| --- | --- | --- |
| 使用者的 API token | Security 的 Authentication policies | 決定是否允許；設定效期上限（需要 Guard Standard） |
| 外部使用者的 API token | Security 的 External users | 允許或封鎖 |
| 使用者 token 的清單與撤銷 | Atlassian Administration 的 token 清單、Admin API | 檢視、撤銷一組或多組、全組織撤銷 |
| 服務帳號的憑證 | Directory 的 Service accounts，Credentials 頁籤 | 依類型檢視全部憑證、狀態與到期日，並撤銷 |
| 組織 API key | Organization settings 的 API keys | 檢視建立者與最後使用時間、撤銷、匯出清單 |

### 四個可以運用的機制

- <strong>效期上限：</strong> 每個驗證政策可以設定 API token expires，縮短該政策下使用者 token 的最長效期，需要 Atlassian Guard Standard。
- <strong>自動撤銷：</strong> 自 2027 年 3 月 1 日起，連續 90 天沒有使用的 API token 會被自動撤銷，之後持續執行。
- <strong>數量與效期上限：</strong> 每個帳號同時最多 25 組 token；每把 key 與每組 token 的效期最長一年。
- <strong>分政策管理：</strong> 把需要 API token 的技術人員放進獨立的驗證政策，其他政策關閉 API token。

### 實作示範：每季一次的 token 盤點

1. 建立一把有 scope 的組織 API key，只勾選 `read:tokens:admin` 與 `read:service-accounts-tokens:admin`，效期設為 7 天。
2. 呼叫 Admin API，取得使用者 token 的數量與清單。
3. 在 Service accounts 的 Credentials 頁籤，檢視所有服務帳號憑證的到期日。
4. 在 API keys 頁面用 Last used 排序，找出長期沒有使用的 key。
5. 把 90 天沒有使用、建立者已經離職，或用途不明的憑證列入撤銷清單，和負責人確認之後撤銷。
6. 盤點完成後，撤銷第 1 步建立的 API key。

## 原廠建議與出處

下表整理自原廠文件與管理介面上的標示。

| 建議 | 出處 |
| --- | --- |
| 建立 API token 時優先使用有 scope 的版本 | Atlassian 帳號的 API token 文件 |
| 優先使用 Classic scope，不夠用才選 Granular | Jira 與 Confluence 的 scope 文件 |
| 只選擇腳本需要的 scope | 服務帳號的 API token 文件 |
| 服務帳號的憑證優先選擇 OAuth 2.0 | 建立憑證畫面的 Recommended 標示 |
| 組織 API key 優先選擇有 scope 的版本 | 建立 API key 畫面的 Recommended 標示 |
| API token 比照密碼保管，存入密碼管理工具 | API Tokens 頁面與文件 |
| API key 的內容只分享給其他組織管理員 | Admin API 文件 |
| 管理員離職時撤銷他建立的 API key | Admin API 文件 |
| 定期檢視 token 的最後使用日期，撤銷不再需要的 token | API Tokens 頁面的公告 |
| 由使用者操作的互動式 MCP 情境使用 OAuth 2.1 | Rovo MCP Server 文件 |

Atlassian Administration 的 Security 選單另有 Security guide，可以查看組織目前的安全設定建議。想了解 Guard 各方案的功能範圍，可以看<a href="../atlassian-guard-standard/" data-track="延伸閱讀：Atlassian Guard Standard">Atlassian Guard Standard 的介紹</a>。

## 建議的治理做法

- <strong>盤點：</strong> 用 Admin API 與管理介面，取得組織內 token、服務帳號憑證與 API key 的數量與清單。
- <strong>分流：</strong> 長期運作的整合移到服務帳號，個人 token 只留給個人腳本。
- <strong>限制：</strong> 用驗證政策限制可以建立 token 的人員範圍。
- <strong>輪替：</strong> 為所有憑證建立到期前的更換流程。
- <strong>應變：</strong> 預先準備撤銷流程，並記錄每一組憑證的負責人。
- <strong>離職：</strong> 人員離職時，除了停用個人帳號，還要輪替他經手的服務帳號憑證與組織 API key。這兩類憑證不會隨個人帳號停用而失效。

## 結語

有了組織 API key 與 token 管控功能，管理員可以從「不知道有多少 token」進展到「可以盤點、限制與撤銷」。再搭配服務帳號，組織內的每一組 API 憑證就有明確的負責人與生命週期。

- 上一篇：<a href="../atlassian-api-credentials-3-service-account/" data-track="API 憑證系列：上一篇 服務帳號篇">服務帳號篇：用服務帳號取代綁定個人帳號的整合</a>
- 回到第一篇：<a href="../atlassian-api-credentials-1-overview/" data-track="API 憑證系列：回到總覽篇">總覽篇：三種 API 憑證怎麼選</a>

## 參考資料

- [Manage an organization with the admin APIs](https://support.atlassian.com/organization-administration/docs/manage-an-organization-with-the-admin-apis/)
- [Admin API scopes](https://developer.atlassian.com/cloud/admin/scopes/)
- [API Access REST API: API Token](https://developer.atlassian.com/cloud/admin/api-access/rest/api-group-api-token/)
- [Understand user API tokens](https://support.atlassian.com/security-and-access-policies/docs/understand-user-api-tokens/)
- [Authentication policy settings for your organizations](https://support.atlassian.com/security-and-access-policies/docs/authentication-policy-settings-for-your-organizations/)
- [Set API token access（外部使用者的 API token）](https://support.atlassian.com/security-and-access-policies/docs/set-api-token-access/)
- [API token controls（Atlassian Guard）](https://www.atlassian.com/software/guard/guide/api-token-controls)
