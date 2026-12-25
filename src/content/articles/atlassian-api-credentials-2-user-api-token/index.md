---
title: "[API 憑證系列 2] 建立有 scope 的 API token 並呼叫 Jira REST API：scope 怎麼選、cloudId 怎麼查、常見錯誤怎麼排除"
seoTitle: "Jira Scoped API Token 教學：建立步驟、cloudId 與 curl 範例"
description: "Atlassian 個人 API token 分成有 scope 與無 scope 兩種。本文實際操作建立唯讀的 scoped token、查出 cloudId、用 curl 呼叫 Jira REST API，並整理 scope 對照表與 401、404、權限錯誤的排查方式。"
category: blog
date: 2026-12-25
cover: ./cover.webp
tags: ["API token", "Scoped token", "Jira REST API", "cloudId", "Jira 管理員"]
author: "Leo Chiang"
---

個人 API token 分成有 scope 與無 scope 兩種。有 scope 的 token 必須透過 `api.atlassian.com` 呼叫，這是最容易設定錯誤的地方。

Atlassian Cloud 的 REST API 不接受帳號密碼，腳本要用 API token 驗證。許多使用者沿用舊習慣建立無 scope 的 token，等於把整個帳號的權限交給一段腳本。

這篇透過一次實際操作，說明如何建立只有讀取權限的 token、查出 cloudId，並用 curl 呼叫 Jira REST API。

閱讀前的前提：

- 組織的驗證政策如果不允許使用 API token，建立或使用時會被拒絕，需要洽詢組織管理員。
- 畫面截自 2026 年 12 月的 Atlassian 帳號頁面，介面可能隨原廠改版調整。

<div class="toc"><p class="toc__title">API 憑證系列</p><ol>
<li><a href="../atlassian-api-credentials-1-overview/" data-track="API 憑證系列：1 總覽篇">總覽篇：三種 API 憑證怎麼選</a></li>
<li>使用者篇：建立有 scope 的 API token 並呼叫 Jira REST API（本篇）</li>
<li><a href="../atlassian-api-credentials-3-service-account/" data-track="API 憑證系列：3 服務帳號篇">服務帳號篇：用服務帳號取代綁定個人帳號的整合</a></li>
<li><a href="../atlassian-api-credentials-4-admin-api-key/" data-track="API 憑證系列：4 管理員篇">管理員篇：組織 API key、Admin API 與全組織的 token 管控</a></li>
<li><a href="../atlassian-api-token-scopes/" data-track="API 憑證系列：Scope 字典">參考資料：Scope 字典，Jira 與 Confluence 的 scope 中文對照</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>有 scope 與無 scope 的差異</li>
<li>Scope 選項對照表</li>
<li>步驟一：建立有 scope 的 token</li>
<li>步驟二：取得 cloudId</li>
<li>步驟三：呼叫 Jira REST API</li>
<li>步驟四：驗證 scope 是否生效</li>
<li>常見應用情境</li>
<li>常見錯誤與排查</li>
<li>使用建議</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 有 scope 與無 scope 的差異

![有 scope 的 token 使用 api.atlassian.com 加上 cloudId 的網址，無 scope 的 token 使用站台網域。](./figure-01.webp)
<em>兩種 token 對應兩種請求網址。</em>

### 有 scope 的 token

- 建立時選擇一個 app，再勾選允許的動作，例如只讀取 Jira 工作項目。
- scope 可以限制對 Jira 與 Confluence 內容的檢視、寫入與刪除。
- token 外流時，影響範圍只限於勾選的 scope。

### 無 scope 的 token

- 權限等同帳號本身，可以存取該帳號能存取的所有內容。
- 用在還不支援有 scope token 的 app 或第三方工具。

### 兩者共通的規則

- 效期最長一年。原廠文件寫的是 1 到 365 天，建立畫面顯示不得超過 366 天；訂閱 Atlassian Guard Standard 的組織，可以在驗證政策設定更短的上限。
- 每個帳號同時最多 25 組 token。
- 自 2027 年 3 月 1 日起，連續 90 天沒有使用的 token 會被自動撤銷。
- 用密碼或第三方帳號登入的使用者，建立或撤銷 token 前要先輸入寄到信箱的一次性驗證碼；用 SSO 登入則不需要。
- 撤銷是永久操作，無法復原。

建立畫面中 app 是單選，一組有 scope 的 token 只能存取一個 app。要同時存取 Jira 與 Confluence，就要建立兩組 token。

## Scope 選項對照表

建立有 scope 的 token 時會看到一長串選項。選項分成 Classic 與 Granular 兩類，名稱都以「動作」開頭。先了解命名規則，就能判斷每個選項的意思。

### 如何讀懂 scope 名稱

- Classic scope 的格式是「動作:產品-範圍」，例如 `read:jira-work`。一個 scope 涵蓋一大類動作。
- Granular scope 的格式是「動作:資源:產品」，例如 `read:issue:jira`。一個 scope 只對應一種物件。
- 動作的種類：`read` 是檢視，`write` 是建立與更新，`delete` 是刪除，`manage` 是管理設定，`search` 是搜尋，`send` 是發送通知。
- 原廠建議優先使用 Classic scope，Classic 無法涵蓋時才使用 Granular。

### Jira 的 Classic scope

| Scope | 允許的動作 | 常見用途 |
| --- | --- | --- |
| `read:jira-work` | 讀取專案與工作項目資料、搜尋工作項目，以及附件、工時紀錄等相關物件 | 報表、匯出、查詢 |
| `write:jira-work` | 建立與編輯工作項目、以使用者身分留言、建立工時紀錄、刪除工作項目 | 批次建立、更新欄位、留言 |
| `read:jira-user` | 檢視可存取的使用者資訊，包含使用者名稱、email 與頭像 | 查詢 account ID、指派對象 |
| `manage:jira-project` | 建立與編輯專案設定，建立版本、元件等專案層級的物件 | 自動建立版本與元件 |
| `manage:jira-configuration` | 執行 Jira 管理動作，例如建立專案與自訂欄位、檢視工作流程、管理連結類型 | 站台層級的設定自動化 |
| `manage:jira-webhook` | 取得、註冊、更新與刪除動態宣告的 Jira webhook | 用 API 管理 webhook |

Jira 的 Classic 清單裡還有 `read:account`（檢視使用者個人資料時需要）、`read:me`（檢視目前登入使用者的個人資料）與 `manage:jira-data-provider`。

### Jira Service Management 的 Classic scope

| Scope | 允許的動作 | 常見用途 |
| --- | --- | --- |
| `read:servicedesk-request` | 讀取客戶請求資料，包含核准、附件、留言、參與者與狀態；讀取服務台與請求類型 | 客服報表、請求查詢 |
| `write:servicedesk-request` | 建立與更新客戶請求、新增留言與參與者 | 外部系統自動開單 |
| `manage:servicedesk-customer` | 建立、管理與刪除客戶及客戶組織，並在服務台新增或移除 | 同步客戶名單 |

### Confluence 的 Classic scope

| Scope | 允許的動作 | 常見用途 |
| --- | --- | --- |
| `read:confluence-content.all` | 讀取完整內容，包含內文 | 匯出頁面、知識庫同步 |
| `read:confluence-content.summary` | 讀取內容摘要，不含內文 | 列出頁面清單 |
| `read:confluence-space.summary` | 讀取空間的摘要資訊 | 列出空間 |
| `search:confluence` | 搜尋內容與空間摘要 | 用 CQL 搜尋 |
| `write:confluence-content` | 建立頁面、部落格文章、留言與問題 | 自動產生 release notes、會議記錄 |
| `write:confluence-file` | 上傳附件 | 上傳報告或圖檔 |
| `readonly:content.attachment:confluence` | 下載可存取的頁面或部落格文章附件 | 備份附件 |
| `write:confluence-space` | 建立、更新與刪除空間資訊 | 自動建立專案空間 |
| `read:confluence-props`、`write:confluence-props` | 讀取與寫入內容屬性 | 為頁面加上中繼資料 |
| `read:confluence-content.permission` | 檢視內容權限 | 權限盤點 |
| `read:confluence-user` | 檢視可存取的使用者資訊 | 查詢使用者 |
| `read:confluence-groups`、`write:confluence-groups` | 取得、建立、移除與更新使用者群組 | 群組盤點與維護 |
| `manage:confluence-configuration` | 管理全域設定 | 站台層級設定 |

### Granular scope 的常見範例

Granular scope 的數量很多，下表只列出幾個例子。看到其他項目時，依「動作:資源:產品」拆開來讀即可。

| Scope | 允許的動作 |
| --- | --- |
| `read:issue:jira` | 檢視工作項目 |
| `write:issue:jira` | 建立與更新工作項目 |
| `delete:issue:jira` | 刪除工作項目 |
| `read:project:jira` | 檢視專案 |
| `read:filter:jira` | 檢視篩選器 |
| `read:dashboard:jira` | 檢視儀表板 |
| `read:workflow:jira` | 檢視工作流程 |
| `send:notification:jira` | 發送通知 |
| `read:page:confluence` | 檢視頁面內容 |
| `write:page:confluence` | 建立與更新頁面 |
| `read:comment:confluence` | 檢視留言 |
| `delete:blogpost:confluence` | 刪除部落格文章 |

全部選項的中文說明整理在<a href="../atlassian-api-token-scopes/" data-track="API 憑證系列：Scope 字典（對照表下方）">Scope 字典</a>，可以依產品、類型、動作與分類篩選，也可以直接搜尋。

### 依用途勾選

| 用途 | 建議勾選的 scope |
| --- | --- |
| 唯讀報表、資料匯出 | `read:jira-work` |
| 批次建立與更新工作項目 | `read:jira-work`、`write:jira-work` |
| 需要查詢使用者或指派工作 | `read:jira-user`，加上前兩列的讀寫 scope |
| 客戶請求自動開單 | `read:servicedesk-request`、`write:servicedesk-request` |
| 匯出 Confluence 頁面 | `read:confluence-content.all`、`read:confluence-space.summary` |
| 自動建立 Confluence 頁面 | `write:confluence-content`，需要讀取時加 `read:confluence-content.all` |
| 搜尋 Confluence 內容 | `search:confluence` |

兩個提醒：

- <strong>scope 不會擴大帳號原有的權限。</strong> 帳號在專案中沒有 Browse projects 權限時，即使 token 有 `read:jira-work`，也讀不到該專案。實際能做的事，是帳號權限與 token scope 的交集。
- <strong>不確定要勾哪些時，從 Classic 的讀取 scope 開始。</strong> 每個 REST API 端點需要的 scope，可以在原廠 REST API 文件該端點的說明查到；遇到權限錯誤再補上對應的 scope。

## 步驟一：建立有 scope 的 token

1. 登入 `https://id.atlassian.com/manage-profile/security/api-tokens`。
2. 選擇「Create API token with scopes」。
3. 輸入能說明用途的名稱，例如 `jira-readonly-report`，並設定到期日。
4. 選擇 app，這個例子選擇 Jira。
5. 在 Scope type 篩選 Classic，勾選 `read:jira-work`。
6. 在確認畫面檢查內容，選擇「Create token」。
7. 選擇「Copy」，把 token 存入密碼管理工具。

![API Tokens 頁面上方有 Create API token 與 Create API token with scopes 兩個按鈕。](./shot-tokens.webp)
<em>API Tokens 頁面，上方有「Create API token」與「Create API token with scopes」兩個按鈕。</em>

![Verify your identity 畫面，要求輸入寄到信箱的 8 碼驗證碼。](./shot-verify.webp)
<em>用密碼登入的帳號，進入頁面前要先輸入寄到信箱的 8 碼驗證碼。</em>

![Name API token 畫面，輸入名稱 jira-readonly-report 並選擇到期日。](./shot-t1-name.webp)
<em>輸入名稱並選擇到期日。</em>

![Select the app 畫面，列出 Bitbucket、Compass、Confluence 等可選的 app。](./shot-t2-app.webp)
<em>選擇這組 token 可以存取的 app，一組 token 只能選一個。</em>

![Select Jira scopes 畫面，顯示共 399 個 scope，最多可選 50 個。](./shot-t3-scopes.webp)
<em>勾選 scope。Jira 共有 399 個選項，一組 token 最多可選 50 個。</em>

![篩選 Classic 之後剩下 12 個選項，勾選 read:jira-work。](./shot-t3-classic.webp)
<em>用 Scope type 篩選出 Classic 之後，勾選 read:jira-work。</em>

![Review your API token 畫面，列出名稱、到期日、app 與 scope。](./shot-t4-review.webp)
<em>確認名稱、到期日、app 與 scope 之後才建立。建立後無法修改。</em>

![Copy API token 畫面，token 已遮蔽，旁邊有 Copy 按鈕。](./shot-t5-created.webp)
<em>token 只在這個畫面顯示一次，複製後存入密碼管理工具（圖中的 token 已遮蔽）。</em>

![API Tokens 清單，顯示 token 的名稱、建立日、到期日與最後使用時間。](./shot-t6-list.webp)
<em>回到清單可以看到名稱、建立日、到期日與最後使用時間，也可以用 View scopes 查看已選的 scope。</em>

![Revoke API token 確認對話框，說明撤銷後無法復原。](./shot-t7-revoke.webp)
<em>不再使用時選擇 Revoke。撤銷是永久操作，無法復原。</em>

### 畫面上的 Scope type 與 Scope actions 是什麼

- <strong>Scope type 是 scope 的粗細。</strong> Classic 一次涵蓋一大類動作，Granular 只對應單一物件。
- <strong>Scope actions 是動作類型。</strong> Read 檢視、Write 建立與更新、Delete 刪除、Manage 管理設定、Import 匯入、Validate 驗證、Send 發送。
- 兩個篩選器都是用來縮小清單。先選 Classic，Jira 的 399 個選項會剩下 12 個。
- 可以選擇的 app 不只 Jira 與 Confluence，還包含 Bitbucket、Jira Align、Compass、Focus、Goals、Guard Detect 與 Forge 等，清單請以建立畫面為準。

## 步驟二：取得 cloudId

有 scope 的 token，請求網址要帶入站台的 cloudId。不必登入，用下面的指令就能查到：

```bash
curl https://mysite.atlassian.net/_edge/tenant_info
```

回傳內容中的 `cloudId` 就是需要的值：

```json
{"cloudId":"11111111-2222-3333-4444-555555555555"}
```

管理員也可以在 admin.atlassian.com 選擇站台後，從網址中取 `/s/` 後方的字串。

要注意 cloudId 與 Organization ID 是不同的值，填錯會讓請求失敗。

## 步驟三：呼叫 Jira REST API

下面的指令查詢目前帳號看得到的專案：

```bash
curl --request GET \
  --url "https://api.atlassian.com/ex/jira/{cloudId}/rest/api/3/project/search" \
  --user "me@example.com:{api_token}" \
  --header "Accept: application/json"
```

- `--user` 的格式是「帳號 email:token」。
- 回傳 200 與專案清單，代表 token 與 scope 設定正確。

Confluence 的寫法相同，只要換掉網址的前段。要注意 Confluence 需要另一組以 Confluence 為 app 的 token，這個例子要勾選 `read:confluence-space.summary`：

```bash
curl --request GET \
  --url "https://api.atlassian.com/ex/confluence/{cloudId}/wiki/rest/api/space" \
  --user "me@example.com:{api_token}" \
  --header "Accept: application/json"
```

## 步驟四：驗證 scope 是否生效

用同一組 token 嘗試建立工作項目：

```bash
curl --request POST \
  --url "https://api.atlassian.com/ex/jira/{cloudId}/rest/api/3/issue" \
  --user "me@example.com:{api_token}" \
  --header "Content-Type: application/json" \
  --data '{"fields":{"project":{"key":"DEMO"},"summary":"scope test","issuetype":{"name":"Task"}}}'
```

這組 token 沒有 `write:jira-work`，請求應該會被拒絕。看到被拒絕，就能確認 scope 確實限制了 token 能做的事。

### 無 scope token 的對照寫法

無 scope 的 token 直接使用站台網域：

```bash
curl --request GET \
  --url "https://mysite.atlassian.net/rest/api/3/project/search" \
  --user "me@example.com:{api_token}" \
  --header "Accept: application/json"
```

## 常見應用情境

### 資料匯出與報表

- 用 JQL 定期查詢工作項目，匯入 BI 工具或試算表。
- 匯出 Confluence 頁面內容，作為備份或知識庫來源。
- 建議的 scope：只給讀取，例如 `read:jira-work`。

### 批次建立與更新

- 從 Excel 或其他系統批次建立工作項目。
- 批次更新欄位、轉換狀態、加上留言。
- 建議的 scope：`read:jira-work` 加 `write:jira-work`。

### 開發流程

- 部署完成後，自動在工作項目留言或更新欄位。
- Bitbucket Cloud 的 git 操作與 API 呼叫。
- 長期運作的整合建議改用服務帳號，見<a href="../atlassian-api-credentials-3-service-account/" data-track="API 憑證系列：3 服務帳號篇（應用情境）">服務帳號篇</a>。

## 常見錯誤與排查

### 401 Unauthorized

- token 是否已經過期或被撤銷。
- Basic 驗證的 email 是否為建立 token 的帳號。
- 自行組合 `email:token` 時，是否正確做了 Base64 編碼。

### 404 Not Found 或找不到資源

- 網址中的 ID 是否為站台的 cloudId。Organization ID 是另一個值，不能混用。
- 網址是否有拼字錯誤或多餘的空白。

### 權限錯誤，或「Issue does not exist or you do not have permission to see it」

- 有 scope 的 token 是否誤用站台網域，而不是 `api.atlassian.com`。
- token 的 scope 是否涵蓋這個動作。
- 帳號在該專案是否有對應的權限，可以用 Jira 的 Permission helper 檢查。

### 整合突然失效

- token 是否到期。效期最長一年，建議在行事曆設定輪替提醒。
- token 是否連續 90 天沒有使用而被自動撤銷。
- 驗證政策是否調整為不允許使用 API token。

另外，當 Jira API 請求觸發 Forge app（例如 JQL function）時，該 app 依自己被授予的權限運作，不受 token scope 限制。

## 使用建議

- 每個用途建立獨立的 token，名稱寫明用途。
- 效期依風險設定，有寫入權限的 token 使用較短的效期。
- token 存放在密碼管理工具，不要寫進程式碼或文件。
- 透過 AI 工具使用 API token 執行寫入時，結果仍然要有人審核。

## 結語

建立有 scope 的 token，重點只有三個：選對 scope、使用 `api.atlassian.com` 的網址、帶入正確的 cloudId。做到這三件事，個人腳本就能在最小權限下運作。

如果這段腳本之後要長期運作，或是會交接給其他人，下一步是改用服務帳號。

- 上一篇：<a href="../atlassian-api-credentials-1-overview/" data-track="API 憑證系列：上一篇 總覽篇">總覽篇：三種 API 憑證怎麼選</a>
- 下一篇：<a href="../atlassian-api-credentials-3-service-account/" data-track="API 憑證系列：下一篇 服務帳號篇">服務帳號篇：用服務帳號取代綁定個人帳號的整合</a>

## 參考資料

- [Manage API tokens for your Atlassian account](https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/)
- [What happens to inactive API tokens](https://support.atlassian.com/atlassian-account/docs/what-happens-to-inactive-api-tokens/)
- [Scoped API Tokens in Confluence Cloud](https://support.atlassian.com/confluence/kb/scoped-api-tokens-in-confluence-cloud/)
- [Retrieve my Atlassian site's Cloud ID](https://support.atlassian.com/jira/kb/retrieve-my-atlassian-sites-cloud-id/)
- [Jira scopes for OAuth 2.0 (3LO) and Forge apps](https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/)
- [Confluence scopes for OAuth 2.0 (3LO) and Forge apps](https://developer.atlassian.com/cloud/confluence/scopes-for-oauth-2-3LO-and-forge-apps/)
