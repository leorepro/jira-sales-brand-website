---
title: "[API 憑證系列 3] 用服務帳號取代綁定個人帳號的整合：建立步驟、六個應用範例，以及 OAuth 2.0 與 API token 的比較"
seoTitle: "Atlassian 服務帳號教學：建立步驟、OAuth 2.0 與 API token 比較"
description: "Atlassian Cloud 的服務帳號（Service account）不對應真人，也不計入使用者數，適合長期運作的整合。本文說明數量上限、建立步驟、六個應用範例，並逐項比較 OAuth 2.0 憑證與 API token。"
category: blog
date: 2026-12-25
cover: ./cover.webp
tags: ["Service account", "OAuth 2.0", "API token", "系統整合", "Jira 管理員"]
author: "Leo Chiang"
---

服務帳號（Service account）是不對應真人的帳號，不計入 Jira 或 Confluence 的使用者數，適合用來執行長期運作的整合與自動化。它可以建立兩種憑證：API token，或 OAuth 2.0 的 client ID 與 client secret。

許多團隊的整合是綁在某位同仁的個人帳號上，或是另外買一個席次建立「共用整合帳號」。前者在人員異動時會中斷；後者要付費，還要管理信箱、密碼與兩步驟驗證。

這篇透過實際操作，說明如何建立服務帳號、指派權限與建立憑證，再用六個範例說明實務上的配置方式，最後逐項比較 OAuth 2.0 憑證與 API token。

閱讀前的前提：

- 服務帳號由組織管理員建立。
- 每個組織可以免費建立 5 個，Atlassian Guard Standard 最多 250 個，Enterprise 訂閱最多 1,000 個。
- 畫面截自 2026 年 12 月的 Atlassian Administration，介面可能隨原廠改版調整。

<div class="toc"><p class="toc__title">API 憑證系列</p><ol>
<li><a href="../atlassian-api-credentials-1-overview/" data-track="API 憑證系列：1 總覽篇">總覽篇：三種 API 憑證怎麼選</a></li>
<li><a href="../atlassian-api-credentials-2-user-api-token/" data-track="API 憑證系列：2 使用者篇">使用者篇：建立有 scope 的 API token 並呼叫 Jira REST API</a></li>
<li>服務帳號篇：用服務帳號取代綁定個人帳號的整合（本篇）</li>
<li><a href="../atlassian-api-credentials-4-admin-api-key/" data-track="API 憑證系列：4 管理員篇">管理員篇：組織 API key、Admin API 與全組織的 token 管控</a></li>
<li><a href="../atlassian-api-token-scopes/" data-track="API 憑證系列：Scope 字典">參考資料：Scope 字典，Jira 與 Confluence 的 scope 中文對照</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>服務帳號是什麼</li>
<li>數量上限與使用限制</li>
<li>建立服務帳號</li>
<li>建立 API token 並呼叫 API</li>
<li>OAuth 2.0 與 API token 的比較</li>
<li>六個應用範例</li>
<li>配置服務帳號的共通原則</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 服務帳號是什麼

- 不對應真人，不需要密碼，也不能用互動方式登入 Cloud 介面。
- 用途是作為服務、整合與 app 的身分。
- 取得 Jira 或 Confluence 的存取權時不計入使用者數，不會增加訂閱費用。
- 權限與 scope 的要求和一般使用者相同，仍然要取得 app 角色、加入群組並取得專案角色。
- 不能從身分提供者（IdP）佈建，只能在 Atlassian Administration 建立。

### 為什麼不用一般帳號當作整合帳號

- 一般帳號會占用一個付費席次，服務帳號不會。
- 一般帳號需要信箱、密碼與兩步驟驗證，容易變成多人共用的帳號。
- 綁定個人帳號的整合，會在該同仁離職或帳號停用時中斷。
- 用服務帳號執行的操作，執行者是服務帳號本身，不會和某位同仁的人為操作混在一起。

![服務帳號的四個階段：建立帳號、指派權限、建立憑證、定期盤點。](./figure-01.webp)
<em>服務帳號從建立到維運的四個階段。</em>

## 數量上限與使用限制

數量上限依訂閱方案而定，其他限制適用於所有方案。

### 各方案的數量上限

| 方案 | 服務帳號數量上限 |
| --- | --- |
| 未訂閱 Atlassian Guard | 5 個（免費） |
| Atlassian Guard Standard | 250 個 |
| Enterprise 訂閱 | 1,000 個 |

### 建立與命名的限制

| 項目 | 限制 |
| --- | --- |
| 名稱 | 6 到 30 個字元，組織內不可重複 |
| 說明 | 選填，最多 255 個字元 |
| Email | 建立時由系統依名稱產生，網域是 `serviceaccount.atlassian.com`，之後無法變更 |
| 可編輯的欄位 | 建立後可以修改名稱與說明 |
| 建立方式 | 只能在 Atlassian Administration 建立，不能從身分提供者（IdP）佈建 |
| 建立權限 | 組織管理員 |

### 使用上的限制

| 項目 | 限制 |
| --- | --- |
| 登入 | 不能用互動方式登入 Cloud 介面 |
| 計費 | 取得 Jira 或 Confluence 的存取權時不計入使用者數 |
| 權限 | 和一般使用者相同，仍然需要 app 角色、群組與專案角色 |
| API 網址 | 一律使用 `api.atlassian.com`，不能使用站台網域 |
| API token 的效期 | 1 到 365 天，預設一年 |
| API token 的 scope | 建立後無法修改，只能重建 |
| OAuth 2.0 access token 的效期 | 60 分鐘，到期後要重新換取 |
| 撤銷 API token | 永久操作，最長可能要 10 分鐘才生效 |
| 刪除帳號 | 會移除所有 app 的存取權並刪除憑證，無法復原 |
| 部分功能 | 可能無法使用，例如從 Okta 等 IdP 同步群組 |

超過免費的 5 個之後，就需要 Atlassian Guard Standard 或 Enterprise 訂閱。規劃整合數量之前，建議先盤點現有的服務帳號，刪除測試用的帳號。

## 建立服務帳號

1. 前往 Atlassian Administration，選擇組織。
2. 選擇「Directory」，再選擇「Service accounts」。
3. 選擇「Create a service account」。
4. 輸入名稱。長度 6 到 30 個字元，不可重複；建議用用途命名，例如 `svc-jira-erp-sync`。
5. 輸入說明（選填，最多 255 個字元），建議寫明用途與負責人。
6. 至少為一個 app 指派角色，也可以同時把服務帳號加入群組。
7. 建立完成後，系統會產生服務帳號的 email，之後無法變更。

![Service accounts 清單，列出每個帳號的憑證數量與 Rovo credits 上限。](./shot-sa-list.webp)
<em>Directory 的 Service accounts 清單，可以看到每個帳號的憑證數量與 Rovo credits 上限。</em>

![Name service account 畫面，輸入名稱 svc-jira-erp-sync 與說明。](./shot-sa-name.webp)
<em>輸入名稱與說明，系統會依此產生服務帳號的 email。</em>

![Select app role for service account 畫面，為各站台的 app 選擇角色。](./shot-sa-roles.webp)
<em>為各站台的 app 指派角色，用不到的 app 保持 None。</em>

### 日常管理

- 建立後可以修改的欄位是名稱與說明。
- Credentials 頁籤會列出每一組憑證的類型、建立者、最後使用日期與到期日。
- 刪除服務帳號會移除所有 app 的存取權並刪除它的憑證，無法復原。

## 建立 API token 並呼叫 API

1. 在 Service accounts 選擇要建立憑證的服務帳號。
2. 選擇「Create credentials」。
3. 選擇「API token」，再選擇「Next」。
4. 輸入名稱並設定到期日，範圍是 1 到 365 天。
5. 勾選 scope，例如 `read:jira-work` 與 `write:jira-work`。
6. 檢查設定後選擇「Create」。
7. 複製 token，存入密碼管理工具。

![Choose authentication type 畫面，OAuth 2.0 標示為 Recommended，另一個選項是 API token。](./shot-cred-type.webp)
<em>建立憑證時先選擇驗證類型，介面把 OAuth 2.0 標示為 Recommended。</em>

![Credentials 頁籤列出各服務帳號的 OAuth client、狀態與到期日，每一列都有 Revoke 按鈕。](./shot-sa-creds.webp)
<em>Credentials 頁籤集中列出所有服務帳號的憑證、狀態與到期日，可以直接撤銷。</em>

服務帳號的 token 一律透過 `api.atlassian.com` 呼叫，不能使用站台網域。下面是 Bearer 的寫法：

```bash
curl --request GET \
  --url "https://api.atlassian.com/ex/jira/{cloudId}/rest/api/3/project" \
  --header "Authorization: Bearer {api_token}" \
  --header "Accept: application/json"
```

也可以使用 HTTP Basic：帳號填服務帳號的 email，密碼填 token。cloudId 的查法見<a href="../atlassian-api-credentials-2-user-api-token/#步驟二取得-cloudid" data-track="API 憑證系列：使用者篇的 cloudId 查法">使用者篇的「步驟二：取得 cloudId」</a>。

- token 建立後無法修改 scope，需要不同的 scope 時只能重新建立。
- 撤銷是永久操作，最長可能要 10 分鐘才會生效。
- 呼叫 API 之前，服務帳號要先取得對應的 app 角色與專案角色。

## OAuth 2.0 與 API token 的比較

服務帳號可以建立兩種憑證。兩者最大的差別，是長期有效的憑證會不會出現在每一次 API 請求裡。

![API token 直接放在每一次請求中；OAuth 2.0 憑證先向 auth.atlassian.com 換取 60 分鐘有效的 access token，再用它呼叫 API。](./figure-02.webp)
<em>API token 直接用於請求；OAuth 2.0 憑證先換取短效的 access token。</em>

### API token 的運作方式

- token 本身就是通行證，每一次請求都直接帶上 token。
- 設定最簡單，貼進腳本或整合工具就能使用。
- token 一旦外流，在撤銷或到期之前都可以被直接使用。

### OAuth 2.0 憑證的運作方式

- client ID 與 client secret 不直接用來呼叫 API，而是先換取 access token。
- 換取時使用 `grant_type=client_credentials`，也就是 2LO 流程。
- access token 的效期是 60 分鐘，腳本或整合工具要自己處理重新換取。

換取 access token 的範例：

```bash
curl --request POST \
  --url "https://auth.atlassian.com/oauth/token" \
  --header "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "grant_type=client_credentials" \
  --data-urlencode "client_id={client_id}" \
  --data-urlencode "client_secret={client_secret}"
```

取得 access token 之後，用 Bearer 的方式呼叫 API：

```bash
curl --request GET \
  --url "https://api.atlassian.com/ex/jira/{cloudId}/rest/api/3/project" \
  --header "Authorization: Bearer {access_token}" \
  --header "Accept: application/json"
```

### 逐項比較

| 比較項目 | OAuth 2.0 憑證 | API token |
| --- | --- | --- |
| 原廠建議 | 建立畫面標示為 Recommended | 未標示，定位是容易使用的選項 |
| 憑證組成 | client ID 加 client secret | 一組 token |
| 建立位置 | 服務帳號的「Create credentials」 | 服務帳號的「Create credentials」；個人帳號另外在帳號安全性頁面建立 |
| 可以建立的對象 | 服務帳號 | 服務帳號與個人帳號 |
| 呼叫 API 前的步驟 | 先向 `auth.atlassian.com/oauth/token` 換取 access token | 不需要，直接使用 |
| 請求標頭 | `Authorization: Bearer {access_token}` | `Authorization: Bearer {api_token}`，或 Basic（email 加 token） |
| 每次請求所帶憑證的效期 | 60 分鐘 | 1 到 365 天 |
| 長期憑證的效期 | 管理介面的 Expires 欄位顯示為 Never | 最長一年，到期必須重建 |
| 長期憑證出現的位置 | 只在換取 access token 時送往驗證端點 | 每一次 API 請求 |
| 外流時的影響 | 外流的 access token 最多 60 分鐘後失效 | 可以被直接使用，直到撤銷或到期 |
| 權限範圍 | 建立時勾選 scope | 建立時勾選 scope，建立後無法修改 |
| 可用的 API | 原廠文件列出 Jira、Confluence 與 Jira Align 的 REST API | 原廠文件以 Jira 與 Confluence 為例 |
| API 網址 | `api.atlassian.com` | `api.atlassian.com` |
| 實作複雜度 | 較高，要處理換取與重新換取 | 低，貼入就能使用 |
| 輪替負擔 | access token 本身是短效；client secret 沒有到期日，要自行規劃更換 | 每年至少重建一次，並更新所有使用的地方 |
| 工具支援 | 工具要支援 client credentials（2LO） | 幾乎所有支援 Basic 或 Bearer 的工具 |
| 撤銷 | 在 Credentials 頁籤選擇 Revoke | 在 Credentials 頁籤選擇 Revoke，最長 10 分鐘生效 |
| 經手人員離職後 | 憑證不會隨人員帳號停用而失效；撤銷之前可以持續換取 access token | 憑證不會隨人員帳號停用而失效；撤銷之前可以使用到到期日，最長一年 |
| 適合情境 | 正式環境的長期系統整合、ITSM 與 ERP 等平台對接 | 簡單腳本、webhook、只能填固定憑證的工具 |

判斷原則：工具支援 client credentials 時選 OAuth 2.0；不支援時選 API token，並把效期設短、scope 設小。

### 人員離職時要注意的風險

服務帳號的憑證綁定的是服務帳號，不是建立或經手憑證的員工。員工的個人帳號停用之後，他手上的服務帳號憑證仍然有效。

- <strong>OAuth 2.0 憑證：</strong> client ID 與 client secret 如果被離職人員留存，在憑證被撤銷之前，都可以繼續換取新的 access token。access token 只有 60 分鐘效期這件事，只在 client secret 沒有外流時才有保護作用。
- <strong>API token：</strong> 同樣不受人員帳號停用影響，但最長一年會到期。
- <strong>個人 API token 則相反：</strong> 該員工的帳號停用之後，就無法再用它的 token 驗證。

因此，知道憑證內容的人員離職或調職時，建議這樣處理：

1. 在 Service accounts 的 Credentials 頁籤，找出該人員經手的憑證。
2. 為服務帳號建立新的憑證，並更新整合端的設定。
3. 確認整合正常運作之後，撤銷舊的憑證。
4. 平時把憑證存放在 secret 儲存區，減少能直接看到內容的人數。

### 選擇建議

- 對接的工具支援 OAuth 2.0 client credentials 時，優先使用 OAuth 2.0 憑證。
- 工具只能填入一組固定憑證時，使用 API token，並設定較短的效期。
- 兩者都在建立時選擇 scope，內容都只顯示一次，都應該存放在密碼管理工具或 secret 儲存區。

補充：開發者在 developer.atlassian.com 建立 OAuth 2.0（3LO）app 時，也會拿到 client secret。那個流程是「經使用者同意後，代替使用者操作」，和服務帳號的 2LO 流程用途不同。

## 六個應用範例

原則是一個整合對應一個服務帳號，權限與 scope 只給該整合需要的範圍。

### 範例一：監控告警自動開單

- <strong>情境：</strong> 監控系統偵測到異常時，自動在 Jira 維運專案建立工作項目。
- <strong>帳號命名：</strong> `svc-monitoring-alerts`
- <strong>權限：</strong> 只加入維運專案，給予可以建立工作項目的角色。
- <strong>Scope：</strong> `read:jira-work`、`write:jira-work`
- <strong>憑證：</strong> API token。許多監控工具的 webhook 設定只能填入固定憑證。

### 範例二：ERP 與 Jira 的狀態同步

- <strong>情境：</strong> ERP 的訂單或工單狀態變更時，同步更新 Jira 工作項目的欄位與狀態。
- <strong>帳號命名：</strong> `svc-jira-erp-sync`
- <strong>權限：</strong> 加入對應的專案，給予編輯與轉換狀態的權限。
- <strong>Scope：</strong> `read:jira-work`、`write:jira-work`
- <strong>憑證：</strong> OAuth 2.0。正式環境的長期整合適合使用短效的 access token。

### 範例三：CI/CD 發版後自動更新文件

- <strong>情境：</strong> 部署流程完成後，自動在 Confluence 建立 release notes 頁面，並在相關的工作項目留言。
- <strong>帳號命名：</strong> `svc-cicd-release`
- <strong>權限：</strong> 指定 Confluence 空間的編輯權限，以及對應 Jira 專案的留言權限。
- <strong>Scope：</strong> 依實際呼叫的 API，勾選 Confluence 與 Jira 對應的讀寫 scope。
- <strong>憑證：</strong> API token 或 OAuth 2.0，存放在 CI/CD 的 secret 儲存區。

### 範例四：定期報表與資料匯出

- <strong>情境：</strong> 每週用 JQL 查詢工作項目，匯入 BI 工具產生管理報表。
- <strong>帳號命名：</strong> `svc-bi-readonly`
- <strong>權限：</strong> 只給瀏覽專案的權限。
- <strong>Scope：</strong> 只勾選 `read:jira-work`。
- <strong>憑證：</strong> API token。唯讀範圍的風險較低，效期可以依內部規範設定。

### 範例五：AI agent 透過 Atlassian MCP server 存取資料

- <strong>情境：</strong> 排程執行的 AI agent 透過 MCP 讀取 Jira 與 Confluence，產出週報或摘要。
- <strong>帳號命名：</strong> `svc-ai-agent-report`
- <strong>權限：</strong> 只加入 agent 需要讀取的專案與空間。
- <strong>Scope：</strong> 勾選 MCP 需要的 scope（多數 app 是名稱中帶有 `agent-interface` 的 scope），只給讀取與搜尋。
- <strong>憑證：</strong> 服務帳號的 API token，用 Bearer 的方式驗證。前提是組織已經啟用 MCP 的 API token 驗證。

管理員端的設定見<a href="../atlassian-mcp-server-admin-controls/" data-track="延伸閱讀：Atlassian MCP server 管理設定">Atlassian MCP server 管理設定：六個控制點與十二個情境</a>。

### 範例六：ITSM 平台整合

- <strong>情境：</strong> ServiceNow 等平台與 Jira 雙向同步事件與變更單。
- <strong>帳號命名：</strong> `svc-servicenow-jira`
- <strong>權限：</strong> 加入整合涉及的專案。
- <strong>Scope：</strong> 依整合需要的讀寫範圍勾選。
- <strong>憑證：</strong> OAuth 2.0。對接的平台支援 client credentials 時，可以直接填入 client ID、client secret 與 token URL。

### 實作示範：為 ERP 同步建立一個服務帳號

1. 在 Service accounts 選擇「Create a service account」，名稱輸入 `svc-jira-erp-sync`，說明寫明用途與負責人。
2. 在 app 角色的步驟，只為整合用到的那個站台的 Jira 指派 User 角色，其他保持 None。
3. 到該 Jira 專案的存取權設定，把服務帳號加入有編輯權限的專案角色。
4. 回到服務帳號，選擇「Create credentials」，驗證類型選擇 OAuth 2.0。
5. 勾選 `read:jira-work` 與 `write:jira-work`，建立後把 client ID 與 client secret 存入 secret 儲存區。
6. 在 ERP 的整合設定填入 client ID、client secret 與 token URL `https://auth.atlassian.com/oauth/token`。
7. 用換取到的 access token 呼叫一次專案查詢，回傳 200 就完成了。

## 配置服務帳號的共通原則

- 一個整合使用一個服務帳號，不要讓多個系統共用。
- 名稱與說明寫清楚用途與負責人，方便日後盤點。
- 專案權限與 scope 都採最小權限，兩層限制會同時生效。
- 定期檢查 Credentials 頁籤的最後使用日期，撤銷不再使用的憑證。
- 憑證到期前完成輪替，並在行事曆設定提醒。

## 結語

服務帳號解決的問題是「整合應該用誰的身分執行」。把整合從個人帳號移到服務帳號之後，人員異動不再影響系統運作，自動化的操作也不會和人為操作混在一起。

憑證變多之後，下一個問題是管理員如何盤點與管控，這是下一篇的內容。

- 上一篇：<a href="../atlassian-api-credentials-2-user-api-token/" data-track="API 憑證系列：上一篇 使用者篇">使用者篇：建立有 scope 的 API token 並呼叫 Jira REST API</a>
- 下一篇：<a href="../atlassian-api-credentials-4-admin-api-key/" data-track="API 憑證系列：下一篇 管理員篇">管理員篇：組織 API key、Admin API 與全組織的 token 管控</a>

## 參考資料

- [Understand service accounts](https://support.atlassian.com/user-management/docs/understand-service-accounts/)
- [Manage API tokens for service accounts](https://support.atlassian.com/user-management/docs/manage-api-tokens-for-service-accounts/)
- [Create OAuth 2.0 credential for service accounts](https://support.atlassian.com/user-management/docs/create-oauth-2-0-credential-for-service-accounts/)
- [Rovo MCP Server: Configuring authentication via API token](https://developer.atlassian.com/cloud/rovo-mcp/guides/configuring-authentication-via-api-token/)
