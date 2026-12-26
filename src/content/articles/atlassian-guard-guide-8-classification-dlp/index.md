---
title: "[Atlassian Guard 管理員指南] 資料分類與 DLP：找出、標示、遮蔽敏感資料"
seoTitle: "Atlassian Guard Premium 資料分類與 DLP：掃描、Findings 與遮蔽"
description: "Atlassian Guard Premium 用內容掃描找出敏感資料，以 Findings 批次遮蔽，再用分類等級管控匯出與 AI 讀取。本文整理掃描的範圍與上限、遮蔽的行為、自動分類規則，以及導入前要知道的限制。"
category: blog
date: 2026-12-26
cover: ./cover.webp
tags: ["Atlassian Guard", "Guard", "資安", "DLP", "Jira 管理員"]
author: "Leo Chiang"
---

Jira 與 Confluence 用了幾年之後，管理員通常說不出一件事：裡面到底有多少不該出現的資料。貼在工單裡的資料庫密碼、留言裡的信用卡號、附件裡的客戶名單，都是一次一筆累積起來的。

Guard Premium 處理這個問題的方式分成三步：找出敏感資料、標上分類等級、依等級管控。原廠稱為 Discover、Classify、Control。

閱讀前的前提：

- 內容依 2026 年 12 月的原廠支援文件與官方社群公告整理。畫面截自鈦坦科技的示範環境，本篇不含逐步操作教學。
- 本篇的功能都需要 Guard Premium。
- 這一塊更新很快，介面與功能範圍可能隨原廠改版調整。

<div class="toc"><p class="toc__title">Atlassian Guard 管理員指南</p><ol>
<li><a href="../atlassian-guard-guide-1-three-layers/" data-track="Guard 管理員指南：三層防護篇">三層防護篇：平台內建、Standard、Premium 怎麼分</a></li>
<li><a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a></li>
<li><a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a></li>
<li><a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a></li>
<li><a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：資料出口篇">資料出口篇：data security policy 的六個控制項</a></li>
<li><a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：可視性篇">可視性篇：shadow IT 與稽核紀錄</a></li>
<li>資料分類與 DLP 篇：找出、標示、遮蔽敏感資料（本篇）</li>
<li><a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：偵測篇">偵測篇：Guard Detect 的異常行為偵測</a></li>
<li><a href="../atlassian-guard-guide-2-plans-billing/" data-track="Guard 管理員指南：選版與計費篇">選版與計費篇：怎麼算人數、估費用、決定買哪一版</a></li>
<li><a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較">功能對照表：Atlassian Guard 產品頁的方案比較</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>找出敏感資料：內容掃描</li>
<li>處理掃描結果：Findings 與遮蔽</li>
<li>標上等級：資料分類</li>
<li>依等級管控</li>
<li>建議的導入順序</li>
<li>限制與常見誤解</li>
<li>三個主要價值</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## 找出敏感資料：內容掃描

<strong>即時掃描</strong>

使用者儲存內容時，Guard 會比對內建的偵測樣式，類別包含憑證、金融資料、身分資料與健康資料。原廠在 2026 年新增 60 個內建偵測，涵蓋更多地區的格式，以及常見的 token 與 API key 樣式。

- Confluence：頁面更新時掃描整頁內文。
- Jira：工作項目建立與更新時掃描；既有的工作項目，只掃描有變動的欄位。

<strong>自訂偵測</strong>

組織可以用字詞或正規表示式建立自己的偵測，例如內部的專案代號或客戶編號格式。

| 項目 | 上限 |
| --- | --- |
| 每個組織的自訂偵測 | 100 個 |
| 每個偵測的字詞 | 50 個 |
| 單一字詞的長度 | 少於 256 個字元 |

<strong>全站掃描</strong>

即時掃描只看新寫入的內容，歷史內容要靠全站掃描：

- 範圍可以選全部的 Jira 與 Confluence，或指定的站台。
- 每 90 天最多掃描三次，一次只處理一個，掃單一站台也算一次。
- 結果是每個站台一份壓縮的 CSV，列出位置與偵測類型，不含敏感資料本身。CSV 仍然透露敏感資料的位置，檔案要妥善保管。
- 掃描需要的時間，原廠不同文件的說法從數小時到數週都有，要預留時間。

![Guard Detect 的 Content scan 頁面，顯示掃描額度 0 of 3 used、每 90 天最多 3 次，以及掃描紀錄。](./shot-scan.webp)
<em>Guard Detect 的 Content scan 頁面：上方顯示 90 天內已用的掃描次數，下方是掃描紀錄（示範環境）。</em>

<strong>附件掃描</strong>

新上傳的附件會被掃描，支援的格式包含 PDF、Microsoft Office 與 OpenDocument 文件，以及圖片。

## 處理掃描結果：Findings 與遮蔽

<strong>Findings</strong>

Findings 是 Atlassian Administration 裡的檢視，位置在 Security 下的 Data protection。它把即時掃描與全站掃描的結果放在一起，每一筆代表一個敏感資料的實例。管理員可以：

- 標記誤判，單筆或批次都可以，標錯了也能還原。
- 逐筆或批次遮蔽。
- 把全部結果匯出成 CSV。

Findings 目前只有組織管理員可以使用，涵蓋 Jira 與 Confluence。

![Findings 頁面顯示 557 筆結果，並依類別、信心程度與 app 統計，下方列出每一筆的偵測時間與偵測類型。](./shot-findings.webp)
<em>Security 下 Data protection 的 Findings 頁面：上方是依類別與 app 的統計，下方是每一筆結果（示範環境）。</em>

<strong>遮蔽</strong>

遮蔽會把敏感文字換成黑色色塊，所有檢視者看到的都是色塊。

| 產品 | 可以遮蔽的位置 |
| --- | --- |
| Confluence | 頁面與部落格文章的標題、內文、程式碼區塊 |
| Jira | 工作項目的欄位、歷程、留言、工作紀錄、程式碼區塊 |

遮蔽後 30 天內可以還原，但只能透過 Guard Detect API，並且要提供稽核紀錄裡的遮蔽編號。介面上沒有還原按鈕。

<strong>information protection policy</strong>

想要自動處理時，可以用 information protection policy 設定規則：

- 動作二選一：建立違規紀錄供管理員審查，或直接自動遮蔽。
- 範圍可以是整個組織、特定站台或特定 app，也可以排除特定位置。
- 政策有草稿、監看、啟用三種狀態，可以先監看一段時間再啟用。
- 啟用政策不會回頭掃描既有內容，也不掃描附件。

## 標上等級：資料分類

<strong>分類等級</strong>

分類等級由組織管理員建立與發布，名稱與數量由組織自訂。可以分類的內容：

| 產品 | 可以分類的內容 |
| --- | --- |
| Confluence | 頁面、部落格文章、資料庫、白板 |
| Jira | 工作項目 |
| Jira Service Management | 請求 |

![Data classification 頁面列出五個已發布的分類等級，由高到低為 Confidential、Highly restricted、Restricted、Internal、Public。](./shot-classification.webp)
<em>Security 下 Data protection 的 Data classification 頁面：等級由組織自訂，另有 Classification rules 與 Settings 兩個分頁（示範環境）。</em>

<strong>自動分類規則</strong>

規則把偵測結果對應到分類等級，例如偵測到護照號碼就標為最高等級。規則對既有與新增的內容都會套用，預設為停用，草稿頁不會套用。

![Classification rules 分頁的起始畫面，說明要先在 Guard Detect 執行內容掃描，規則才有偵測結果可以對應。](./shot-rules.webp)
<em>Classification rules 分頁：還沒建立規則時，會先提示到 Guard Detect 執行內容掃描（示範環境）。</em>

<strong>重新分類控管</strong>

- 誰可以手動分類：有編輯權限的人、只有空間管理員，或不開放。
- 使用者能不能修改規則設定的等級：可以限制只能改得更高。

![資料分類的 Settings 分頁，有 Organisation default、Space admin controls、Who can manually classify content 三項設定。](./shot-class-settings.webp)
<em>Settings 分頁：組織預設等級、空間管理員的權限，以及誰可以手動分類（示範環境）。</em>

自動分類規則與重新分類控管，依原廠社群公告已在 2026 年 6 月 15 日開放給所有 Guard Premium 客戶。部分支援文件的頁首仍標示為搶先體驗。

## 依等級管控

內容有了等級，就可以當成政策的範圍：

- data security policy 的匯出、附件下載、公開連結、匿名存取，都可以只套用到某個等級以上的內容。
- Atlassian MCP server 可以依等級封鎖，讓 AI 工具讀不到高機密內容。

六個控制項的說明，見<a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 資料分類與 DLP 篇：資料出口篇">資料出口篇</a>。

## 建議的導入順序

以下是鈦坦科技建議的順序：

- <strong>先跑一次全站掃描。</strong> 掌握敏感資料的數量與分布，再決定要處理到什麼程度。
- <strong>在 Findings 標記誤判，批次遮蔽確定的項目。</strong> 憑證類的資料除了遮蔽，還要請負責人更換。
- <strong>定義分類等級與對應的政策。</strong> 等級不要太多，使用者才分得清楚。
- <strong>最後才開自動分類規則。</strong> 規則會影響既有內容，開啟前先確認偵測的準確度。

## 限制與常見誤解

<strong>掃描不涵蓋的範圍</strong>

- Confluence 白板與資料庫的內容。這兩者可以標上分類等級，但不會被掃描。
- 附件檔名、標籤、空間與專案的描述、範本、sprint 名稱、欄位設定。
- Jira 預先填好的欄位選項，以及第三方 app 寫入的文字。

<strong>附件</strong>

- 只掃描新上傳的附件，既有附件不在範圍內。
- 超過 5 MB 的附件、壓縮檔不會掃描。
- PDF 內的文字會掃描，PDF 內的圖片不會。
- 附件不能局部遮蔽，只能整個刪除，30 天後永久刪除。

<strong>Jira</strong>

- 既有工作項目裡沒有變動的欄位不會掃描，要靠全站掃描補上。
- rich text 欄位超過 64 KB，或工作項目超過 1 MB 時無法掃描。

<strong>遮蔽</strong>

- Confluence 只遮蔽目前的版本。歷史版本只能刪除，刪除後無法還原，貢獻者紀錄也會消失。
- 內容被遮蔽後，發布頁面或更新工作項目的人會收到 email 與站內通知。

## 三個主要價值

- <strong>歷史內容裡的敏感資料看得見。</strong> 全站掃描把多年累積的資料一次列出來。
- <strong>清理不必逐頁處理。</strong> Findings 可以批次遮蔽，政策可以自動遮蔽。
- <strong>管控跟著內容走。</strong> 內容有了等級，不論放在哪裡，政策都會套用。

## 結語

Guard Premium 的資料保護有明確的範圍，不涵蓋所有內容。導入前先確認組織的敏感資料主要在哪裡：在頁面與工作項目的文字裡，效果最好；在白板、資料庫或舊附件裡，就要搭配其他做法。

- 上一篇：<a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：上一篇 可視性篇">可視性篇：shadow IT 與稽核紀錄</a>
- 下一篇：<a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：下一篇 偵測篇">偵測篇：Guard Detect 的異常行為偵測</a>
- 功能對照表：<a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較（文末）">Atlassian Guard 產品頁的方案比較</a>

## 參考資料

- [What sensitive data is detected?](https://support.atlassian.com/security-and-access-policies/docs/what-sensitive-data-is-detected/)
- [Create a custom detection](https://support.atlassian.com/security-and-access-policies/docs/create-a-custom-detection/)
- [What is a content scan?](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-content-scan/)
- [What types of attachments are scanned?](https://support.atlassian.com/security-and-access-policies/docs/what-types-of-attachments-are-scanned/)
- [What are findings?](https://support.atlassian.com/security-and-access-policies/docs/what-are-findings/)
- [What happens when data is redacted or deleted from findings?](https://support.atlassian.com/security-and-access-policies/docs/what-happens-when-data-is-redacted-or-deleted-from-findings/)
- [What is an information protection policy?](https://support.atlassian.com/security-and-access-policies/docs/what-is-an-information-protection-policy/)
- [Classify data in Atlassian apps](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/)
- [What are classification rules?](https://support.atlassian.com/security-and-access-policies/docs/what-are-classification-rules/)
- [Understand default classification levels](https://support.atlassian.com/security-and-access-policies/docs/understand-default-classification-levels/)
- [Secure your organization with data visibility and classification at scale（社群公告）](https://community.atlassian.com/forums/Articles/Secure-your-organization-with-data-visibility-and-classification/ba-p/3224652)
