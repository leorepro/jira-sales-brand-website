---
title: "Jira 附件容量與費用怎麼管？給管理員的實務指南"
seoTitle: "Jira 附件容量與費用管理：250 GB 上限、Rovo credits 與每月檢查"
description: "Jira Cloud 不依附件容量加收費用，但 Standard 站台的附件總容量上限是 250 GB，用滿後無法再上傳。這篇寫給管理員：三道附件上限、三種間接成本、容量估算方式、查用量與找大檔的操作步驟，以及 Google Drive 與 SharePoint 的替代做法。"
category: blog
date: 2026-12-29
cover: ./cover.webp
tags: ["Jira", "Jira 管理員", "儲存空間"]
author: "Leo Chiang"
---

Jira Cloud 不會依附件的數量或容量加收費用，但整個站台的附件總容量有上限。Standard 方案為 250 GB，用滿後將無法再上傳檔案，只能刪除檔案或升級到 Premium。

開發團隊每天都會在 work item 附上各種檔案，例如需求與參考文件、設計圖檔、畫面截圖、操作影片和 log。單一檔案通常不大，但專案持續進行，舊檔案又很少清理，容量就會逐漸逼近上限。

容量用滿時，受影響的是整個站台，而只有管理員能查看用量、調整設定並決定升級。因此，附件容量需要在用滿前納入日常管理。

這篇文章寫給 Jira Cloud 的管理員，協助完成以下工作：

- 了解三道附件上限，以及容量用滿後的官方限制。
- 辨識哪些項目會額外計費，包含 AI 工具透過 MCP 讀取 Jira。
- 估算容量可以用多久，並找出占用空間的 work item。
- 規劃 Google Drive 或 SharePoint 等替代方案，並建立簡單的每月檢查。

文中的操作會用到 Jira admin 與 organization admin 權限。如果由不同人負責，建議先確認分工。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#附件有三道上限站台總容量最容易被忽略">附件有三道上限，站台總容量最容易被忽略</a></li>
<li><a href="#附件容量不計費但有三種間接成本">附件容量不計費，但有三種間接成本</a></li>
<li><a href="#250-gb-能用多久取決於檔案類型">250 GB 能用多久，取決於檔案類型</a></li>
<li><a href="#實際操作查用量找大檔設上限">實際操作：查用量、找大檔、設上限</a></li>
<li><a href="#替代方案檔案放-google-drive-或-sharepointjira-只放連結">替代方案：檔案放 Google Drive 或 SharePoint，Jira 只放連結</a></li>
<li><a href="#向團隊推行的四個附件管理原則">向團隊推行的四個附件管理原則</a></li>
<li><a href="#管理員的簡單做法設定三項每月看一次">管理員的簡單做法：設定三項，每月看一次</a></li>
<li><a href="#結語先看用量再決定要不要升級">結語：先看用量，再決定要不要升級</a></li>
</ol></div>

## 附件有三道上限，站台總容量最容易被忽略

1. **單一檔案：預設 1 GB，最高 2 GB。** Jira admin 可以在 **Settings > System > Advanced > Attachments** 調整，設定對整個站台生效。
2. **單張 work item：最多 2,000 個附件。** 這個數字無法調整；超過時，REST API 與 Automation 都會回傳錯誤。
3. **整個站台：依方案而定。** Free 為 2 GB，Standard 為 250 GB，Premium 不限容量。容量按 app 分開計算，Jira 與 Confluence 各有各的額度，不能互相挪用。

![附件的三道上限：單一檔案預設 1 GB、單張 work item 2,000 個附件、Standard 站台 250 GB](./fig-01-three-limits.webp)

前兩道上限管的是「一次」和「一張」，管不到累積量。即使每張 work item 只附一段 10 MB 的影片，25,000 張就會用滿 250 GB。

### 容量用滿後的官方限制

Atlassian 對儲存空間訂有以下規則：

- 達到上限後，需要升級方案或刪除內容。
- 既有資料不會被移除，但部分操作會受到限制，直到升級或釋出空間為止。
- 增加容量的唯一方式是升級方案。

針對 Jira Standard，Atlassian 另外公告了強制執行的方式。這項變更從 2026 年 10 月 29 日起分批推出，各站台生效的時間可能不同：

- **接近或超過 250 GB：** 產品內與 Email 會出現警告。
- **使用量達到 100%：** 無法再上傳檔案。
- **管理員解除限制的方式：** 刪除檔案，或啟動 30 天的 Premium 試用。
- **一般使用者遇到警告或阻擋時：** 向管理員提出升級請求。

![Standard 容量用滿的流程：接近 250 GB 出現警告、達到 100% 無法上傳、刪除檔案或啟動 Premium 試用後解除](./fig-02-storage-full-flow.webp)

## 附件容量不計費，但有三種間接成本

Atlassian 自 2026 年 12 月 3 日起，對超過方案額度的部分用量計費。計費項目包括：

- Rovo credits
- Automation steps
- Assets objects
- Bitbucket 的建置與儲存用量
- Customer Service Management 的 AI agent resolution

Jira 附件容量不在其中。

![計費對照：Jira 附件容量與數量不依用量計費；Rovo credits、Automation steps、Assets objects、Bitbucket 用量與 AI agent resolution 依用量計費](./fig-03-billing-comparison.webp)

![三種間接成本總覽：升級方案每月 495 美元、Automation 與 AI 依用量而定、MCP 反覆讀取每月 207.5 美元](./fig-04-indirect-costs.webp)

### 成本一：升級方案

Jira 沒有單獨加購容量的選項，增加容量的唯一方式是升級方案。升級以全體使用者計價，不只計算上傳檔案的人。

以 50 人、月繳為例，2026 年 10 月 13 日起的定價是 Standard 每人 9.70 美元、Premium 每人 19.60 美元，每月相差 495 美元。實際金額以報價為準。

### 成本二：附件相關流程的 Automation 與 AI 用量

- 使用者手動上傳，或由外部工具透過 REST API 上傳附件，上傳本身不是 Automation 的執行步驟。
- 如果上傳後還會觸發 Jira Automation 規則，例如自動留言或轉換狀態，這些步驟會計入 Automation steps。
- 如果使用 Rovo Chat 或 Rovo agent 整理內容，則會消耗 Rovo credits。

### 成本三：AI 工具透過 MCP 反覆讀取 Jira

團隊把 Claude、ChatGPT 等 AI 工具透過 Atlassian Rovo MCP server 連到 Jira 後，部分讀取會消耗 Rovo credits。是否消耗依呼叫類型區分：

- **不消耗 credits：** 安裝 MCP、寫入操作，以及單一產品的查詢，例如讀取一張 Jira work item 或一個 Confluence 頁面。
- **會消耗 credits：** 跨產品查詢、整合搜尋等進階的 Teamwork Graph 呼叫，多數每次 1 至 10 credits。

Standard 方案的 Jira 每人每月含 25 credits，由整個組織共用。超過額度後，定價是每 credit 0.01 美元。官方說明 pay as you go 預設為開啟，但各組織的狀態可能不同，管理員應自行確認，再設定上限或關閉。

以 50 人的 Standard 站台為例，每月共有 1,250 credits。假設 AI agent 每個工作天執行 200 次進階查詢，每次 5 credits，一個月 22 天會用掉 22,000 credits，超出的部分約 207.5 美元。

![MCP 讀取與 credits：單一查詢不消耗，跨產品查詢會消耗；試算每月額度 1,250、用量 22,000](./fig-05-mcp-credits.webp)

降低用量的做法：

- 已知 work item 編號時，讓 AI 直接讀取該張，不要每次都用整合搜尋。
- 排程或自動執行的 agent 只在內容有更新時才讀取，避免反覆查詢相同資料。

管理員可以在 Atlassian Administration 的 **Usage > Meters** 查看用量，並確認 pay as you go 的狀態與每月上限。

## 250 GB 能用多久，取決於檔案類型

估算公式只需要三個數字：

**每月新增容量 = 每日上傳檔案數 × 平均檔案大小 × 每月工作天數**

以下三種情境以每月 22 個工作天、站台從零開始計算，1 GB 以 1,000 MB 計：

- **文件與圖檔為主：** 每日 20 個，平均 2.5 MB。每月約 1.1 GB，可用約 19 年。
- **文件、圖檔加短片：** 每日 50 個，平均 10 MB。每月約 11 GB，可用約 23 個月。
- **大量影片與大型檔案：** 每日 200 個，平均 30 MB。每月約 132 GB，不到 2 個月就會用滿。

![三種情境每月新增容量：文件與圖檔 1.1 GB、加上短片 11 GB、大量影片與大型檔案 132 GB](./fig-06-monthly-growth.webp)

情境中的檔案大小是假設值。套用時請換成站台實際的檔案大小，並先從 250 GB 扣除目前已使用的容量。

## 實際操作：查用量、找大檔、設上限

![管理員常用的四個位置：查看容量、查看用量與費用、管理 AI 連線、調整檔案上限](./fig-07-admin-locations.webp)

### 步驟一：查看目前用量

需要 organization admin 或 site admin 權限。

1. 進入 Atlassian Administration（admin.atlassian.com），選擇組織。
2. 選擇 **Apps > Sites**，再選擇站台。
3. 在 **Site settings** 下選擇 **Storage**。
4. 查看 Jira 的已使用與剩餘容量。

![Storage 頁面截圖：列出各 app 的方案、已使用容量與 Manage storage 按鈕](./fig-08-storage-page.webp)

數字最多需要 30 分鐘更新，剛刪除檔案時不會立即反映。

### 步驟二：找出占用空間的 work item

1. 在同一頁選擇 Jira 旁的 **Manage storage**，開啟 Jira 的儲存空間設定。
2. 查看附件容量較大的 work item，確認哪些檔案可以移除。
3. 需要找出久未更新的項目時，可以用 JQL 搜尋：

```
attachments is not EMPTY AND updated <= -180d ORDER BY updated ASC
```

Storage management 頁面會依附件總大小由大到小列出 work item，點進各項目即可刪除附件。

![Storage management 頁面截圖：依附件總大小列出 work item](./fig-09-storage-management.webp)

### 步驟三：調低單一檔案上限

1. 進入 **Settings > System**。
2. 選擇 **Advanced > Attachments**。
3. 選擇 **Edit Settings**，在 **Attachment Size** 輸入新的上限。
4. 選擇 **Update**。

![Attachments 設定頁截圖：Attachment Size 為 1,024 MB，右上角為 Edit Settings](./fig-10-attachment-settings.webp)

這項設定會影響整個站台。調整前，先確認其他團隊是否需要上傳大型檔案。

## 替代方案：檔案放 Google Drive 或 SharePoint，Jira 只放連結

不升級方案時，可以把影片、設計原始檔等大型檔案存放在組織既有的雲端硬碟，work item 只保留連結。檔案不上傳到 Jira，就不會占用附件容量。使用 Google Workspace 的組織可選 Google Drive，使用 Microsoft 365 的組織可選 SharePoint。

![檔案放雲端硬碟、Jira 只放連結的三種做法：work item 貼連結、AI 直接讀雲端、雲端接到 Rovo](./fig-11-cloud-drive-options.webp)

### 做法一：在 work item 貼上檔案連結

這是最簡單的做法，適合多數團隊：

1. 把檔案上傳到 Google Drive 的共用雲端硬碟，或 SharePoint 的團隊網站。
2. 在 work item 選擇 **Add attachment > Add link**，貼上檔案連結。
3. 也可以直接貼在描述或留言，Jira 會轉成 Smart Link。

Smart Link 會即時向檔案來源取得標題、預覽圖與最後更新時間。使用者需要先連接自己的 Google 或 Microsoft 帳號，並有該檔案的權限，才看得到內容。

#### 使用 SharePoint 或 OneDrive：先確認 Microsoft 授權

Atlassian 更新了連線用的 Microsoft app，要求在 2026 年 11 月 15 日前完成管理員同意，沒有使用 Rovo 的組織也適用。未完成時，Smart Link 與預覽可能無法顯示，但既有的連結與檔案不會被刪除。

<details class="steps">
<summary>確認 Microsoft 授權是否已完成</summary>

1. 進入 Microsoft Entra admin center，選擇 **Enterprise applications**。
2. 搜尋並開啟 Atlassian 的應用程式，選擇 **Permissions**。
3. 確認權限顯示已由管理員同意。找不到應用程式或未顯示同意，就代表尚未完成。

</details>

<details class="steps">
<summary>尚未完成時的處理步驟</summary>

1. 找到 Atlassian 寄給管理員的升級通知信，開啟信中的站台專屬同意連結。找不到信件時，向 Atlassian 支援或代理商索取。
2. 先登入 Atlassian 帳號，再登入 Microsoft 365 管理員帳號。該帳號需要 Global Administrator、Application Administrator 或 Cloud Application Administrator 角色。
3. 確認畫面上的應用程式名稱與發行者都是 Atlassian，檢查權限後選擇 **Accept**。
4. 回到 Entra 依上述步驟確認結果。同意後出現空白頁，不代表已經成功。
5. 通知使用者依提示重新連線 Microsoft 帳號。

</details>

這項授權只提供讀取權限，不能建立、修改或刪除檔案。使用者原本看不到的檔案，授權後仍然看不到。

### 做法二：AI 工具直接讀取雲端硬碟

如果 AI 主要是閱讀文件，可以讓 AI 工具使用自己的 Google Drive 或 SharePoint connector 讀取檔案。這個路徑不經過 Atlassian Rovo MCP server，因此不會產生 Rovo credits。

AI 仍可透過 MCP 讀取單張 work item 取得連結，這類單一產品查詢不消耗 credits。AI 工具是否支援這些 connector，以及用量與費用，依各工具的方案而定。

### 做法三：把雲端硬碟接到 Rovo

需要在 Rovo 搜尋或 Rovo Chat 中找到檔案內容時，管理員可以設定 Teamwork Graph connector。這個做法解決的是搜尋需求，不是節省費用。

![Google Drive 與 SharePoint 接到 Rovo 的比較：管理權限、文件類型、PDF、圖檔與影片](./fig-12-drive-vs-sharepoint.webp)

#### Google Drive connector

- 權限：需要 Google Workspace，以及 Google Admin console 的管理權限。
- 範圍：Google 文件、試算表、簡報、圖檔，以及 10 MB 以內的 PDF。
- 限制：影片只索引 metadata，不包含影片內容。

<details class="steps">
<summary>Google Drive connector 設定步驟</summary>

1. 在 Atlassian Administration 選擇 **Connectors > All connectors > Add connector > Google Drive**，選擇 **Next**，並保留這個畫面。
2. 在 Google Admin console 進入 **Security > Access and data control > API controls > Manage Domain Wide Delegation**，選擇 **Add new**。
3. 貼上 Atlassian 畫面提供的 Client ID 與 OAuth scopes，選擇 **Authorize**。
4. 回到 Atlassian，輸入連線名稱與 Google Workspace 管理員 Email，設定要納入的共用雲端硬碟，再選擇 **Confirm**。

</details>

#### SharePoint connector

- 權限：需要 SharePoint global admin 權限，並同時涵蓋 OneDrive。
- 範圍：Word、Excel、PowerPoint、網頁，以及 10 MB 以內的 PDF。
- 限制：加密文件不會納入，官方清單也沒有列出圖檔與影片。

<details class="steps">
<summary>SharePoint connector 設定步驟</summary>

1. 在 Atlassian Administration 的 **Connectors** 新增 connector，選擇 **Microsoft SharePoint and OneDrive**，再選擇 **Next**。
2. 依畫面指示，由 Microsoft 管理員登入 Entra 完成授權。
3. 用 allow list 填入要納入的 SharePoint 網站網址。
4. 不需要個人檔案時，關閉 **Include personal sites**。

</details>

兩者都要留意額度與範圍：

- 每個檔案計為一個 indexed object。Standard 方案的 Jira 每人含 100 個，Premium 每人含 250 個，由整個組織共用。
- 使用 Rovo Chat 或 agent 查詢時，仍會消耗 Rovo credits。
- 建議用 allowlist 只納入必要的共用雲端硬碟或 SharePoint 網站。

### 改用雲端硬碟前的注意事項

- Google Drive 與 SharePoint 各有自己的容量與費用，需要一併評估。
- 檔案權限變更或檔案被刪除後，使用者就無法從 work item 開啟。
- 已經在 Jira 的附件不會自動搬移。需要先下載並上傳到雲端硬碟、補上連結，再刪除原附件，才能釋出容量。

## 向團隊推行的四個附件管理原則

容量問題在平時最容易處理。等到上傳被擋下才清理，會直接影響團隊的工作進度。

1. **只附必要的檔案。** 一張截圖能說明的內容，就不需要再附影片。同一份文件避免在多張 work item 重複上傳，改用連結指向同一個來源。
2. **先壓縮再上傳。** 圖檔縮小到適合閱讀的尺寸，影片降低解析度並剪掉不必要的片段。
3. **大型檔案放外部，Jira 只放連結。** 影片與設計原始檔存放在團隊既有的雲端儲存空間，work item 只附上連結。外部空間有自己的費用與權限，需要一併確認。
4. **設定保留期限並定期清理。** 例如 work item 完成 180 天後移除暫時性的檔案，有稽核需求的項目另外標記並排除。

![附件管理的四個原則：篩選、壓縮、分流、清理](./fig-13-four-principles.webp)

### 用 Automation 定期清理附件

管理員可以建立排程規則，自動刪除舊附件。

<details class="steps">
<summary>建立排程清理規則的步驟</summary>

1. 進入 **Settings > System > Global Automation**，選擇 **Create rule**。
2. 觸發條件選擇 **Scheduled**，設定執行頻率與時區。
3. 輸入 JQL，限定要清理的範圍。
4. 動作選擇 **Delete Attachments**，再選擇 **All attachments**。
5. 為規則命名，選擇 **Turn on rule**。需要立即執行時，選擇 **Run Rule**。

</details>

範例 JQL 如下，標籤名稱請換成團隊自己的設定：

```
labels = temp-files AND labels != keep-files AND statusCategory = Done AND attachments is not EMPTY AND updated <= -180d
```

**注意：** 附件刪除後無法復原。選擇 All attachments 會刪除該 work item 的所有附件，包括需求文件與設計稿。

較安全的做法是把暫時性的截圖與影片集中在專用的 subtask，只在 subtask 加上 `temp-files` 標籤。首次執行前，先用同一段 JQL 搜尋並人工確認清單，再備份需要保留的檔案。

## 管理員的簡單做法：設定三項，每月看一次

### 先設定三項

**設定一：檔案上限**

在 **Settings > System > Advanced > Attachments** 調低單一檔案大小，例如 100 MB。更大的檔案改放 Google Drive 或 SharePoint。

**設定二：費用上限**

<details class="steps">
<summary>確認與設定 pay as you go 的步驟</summary>

1. 在 Atlassian Administration 選擇 **Usage > Meters > Rovo credits**。
2. 開啟右上角的 **•••** 選單，查看 **Pay as you go**。顯示 **Enable** 代表目前沒有啟用，超過額度後不會產生這項費用。
3. 已經啟用時，選擇 **Update limit** 輸入每月上限，再選擇 **Save**。
4. 不希望產生任何超額費用時，從 **Update limit** 旁的選單選擇 **Disable pay as you go**。

</details>

![Rovo credits 用量頁截圖：顯示預估用量、預估超額用量與每月重設日](./fig-14-rovo-credits-meter.webp)

達到上限或關閉後，消耗 credits 的功能可能會受限，直到下個計費週期。用量到 80% 與 100% 時，organization admin 與 billing admin 會收到通知。

**設定三：AI 工具範圍**

在 Atlassian Administration 選擇 **Connectors > Atlassian MCP server**，確認以下項目：

- **可以連線的 AI 工具：** 在 **Domains** 分頁關閉 **Allow Atlassian supported domains**，再用 **Add domain** 只加入核准的工具。
- **API token 連線：** 不需要時，在 **Authentication** 關閉 **API token**。
- **外部使用者：** 在 **Access** 分頁關閉 **Enable external user access**。
- **操作範圍：** 在 **Permissions** 分頁分別允許或封鎖 Read、Write、Search、Delete 與 Manage。
- **會消耗 credits 的工具：** Teamwork Graph 讀取、Rovo Search 與程式碼搜尋沒有單獨的開關，要停用就需要封鎖整組工具。

![Atlassian MCP server 的 Permissions 分頁截圖：分別顯示 Read、Write、Search 與 Delete 的允許狀態](./fig-15-mcp-permissions.webp)

權限變更會立即生效。調整前先通知正在使用 MCP 的團隊，避免既有流程中斷。

### 每月檢查一次

- 查看 **Storage** 頁面，記錄 Jira 已使用的容量。
- 查看 **Usage > Meters**，確認 Rovo credits 的用量。
- 從 **Manage storage** 找出容量較大的 work item，請負責人清理或移到雲端硬碟。

### 依容量決定行動

以下門檻是建議值，可以依團隊的成長速度調整：

![容量門檻：低於 70% 維持檢查、70% 至 90% 開始清理、超過 90% 評估升級、100% 無法上傳](./fig-16-capacity-thresholds.webp)

- **低於 70%（175 GB）：** 維持每月檢查。
- **70% 至 90%：** 清理舊附件，並要求大型檔案改放雲端硬碟。
- **超過 90%（225 GB）：** 立即清理，同時評估是否升級 Premium。

### 給團隊的一句規則

「文件與截圖可以附在 Jira，影片與大型檔案放 Google Drive 或 SharePoint，再貼上連結。」規則越簡單，團隊越容易遵守。

## 結語：先看用量，再決定要不要升級

附件持續增加，不會讓 Jira 帳單依容量上升。真正的風險是 Standard 站台用滿 250 GB 後，所有人都無法上傳附件，團隊被迫臨時清理或升級。如果同時讓 AI 工具透過 MCP 頻繁讀取 Jira，也要一併留意 Rovo credits 的用量。

建議依目前的方案採取行動：

- **Free：** 2 GB 很快就會用完，不適合存放影片或大型檔案。
- **Standard：** 先查看目前用量，估算每月新增容量，再訂出保留規則。大型檔案優先改放 Google Drive 或 SharePoint。
- **Premium：** 容量不限，但單張 work item 2,000 個附件的上限仍然適用。

如果需要確認站台的附件用量，或評估清理檔案與升級方案的做法，可以與[新加坡商鈦坦科技聯繫](/contact/)。

本文依 2026 年 12 月的 Atlassian 官方資訊整理，方案內容、價格與畫面可能變動，請以站台實際顯示為準。
