---
title: "當資安稽核開始查 AI：用 Rovo Chat security 做好資料防護並留下證據"
seoTitle: "Rovo Chat security 實測：因應 ISO 27001、PCI DSS、個資法的 AI 稽核"
description: "稽核員開始問員工把個資、卡號或金鑰貼進 AI 時公司如何防止、如何證明。本文實測 Atlassian Guard Premium 的 Rovo Chat security，從啟用偵測規則到取得 audit log，並整理對應 ISO 27001、PCI DSS、個資法與金融業 AI 指引的佐證。"
category: blog
date: 2026-12-31
cover: ./cover.webp
tags: ["Atlassian Guard", "Rovo", "資安", "稽核", "DLP", "Jira 管理員"]
author: "Leo Chiang"
---

導入生成式 AI 之後，稽核員的問題多了一題：「員工把客戶個資、卡號或系統金鑰貼進 AI 時，公司如何防止，又如何證明？」

多數組織目前的答案是一份使用規範加上教育訓練。這屬於行政控制，稽核員能看到的只有簽署紀錄，看不到控制是否真的發生作用。

這篇文章透過一次實際操作，說明 Atlassian Guard Premium 的 <strong>Rovo Chat security</strong> 如何把這項要求變成技術控制，並產出可以直接交給稽核員的證據。

閱讀前的前提：

- Rovo Chat security 需要 Atlassian Guard Premium 訂閱，屬額外費用。
- 設定者需要 Organization admin 或 Guard Detect admin 角色。
- Atlassian Government Cloud 不提供這項功能。
- 畫面截自鈦坦科技的測試環境，測試資料是虛構的身分證字號格式與虛構人名；站台名稱、使用者名稱與 IP 位址已做馬賽克處理。

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#稽核員會問的三個問題">稽核員會問的三個問題</a></li>
<li><a href="#rovo-chat-security-是什麼">Rovo Chat security 是什麼</a></li>
<li><a href="#實測從啟用規則到取得稽核紀錄">實測：從啟用規則到取得稽核紀錄</a></li>
<li><a href="#三種可以交給稽核員的證據">三種可以交給稽核員的證據</a></li>
<li><a href="#對應到四種稽核要求">對應到四種稽核要求</a></li>
<li><a href="#可以擋什麼內建偵測一覽">可以擋什麼：內建偵測一覽</a></li>
<li><a href="#需要先了解的限制">需要先了解的限制</a></li>
<li><a href="#如何得到更好的稽核結果">如何得到更好的稽核結果</a></li>
<li><a href="#三個主要價值">三個主要價值</a></li>
<li><a href="#結語">結語</a></li>
</ol></div>

## 稽核員會問的三個問題

不論是哪一種規範，稽核員對一項控制措施通常會確認三件事：

1. <strong>有沒有控制措施？</strong> 不能只是政策文件，要看得到系統設定。
2. <strong>控制有沒有在運作？</strong> 要有期間內的執行數據，不是一次性的展示。
3. <strong>出事時追不追得到？</strong> 要有可以回溯到人與時間的軌跡紀錄。

後面的實測會逐一對回這三個問題。

## Rovo Chat security 是什麼

Rovo Chat security 是套用在 Rovo Chat 上的資料外洩防護。它使用 Guard 的偵測規則，檢查三種內容：

- 使用者送出的提示
- Rovo 引用的內容
- Rovo 回覆的文字

命中規則時，依管理員的設定遮蔽或封鎖。

![Rovo Chat security 的四個步驟：使用者送出提示、Guard 掃描、遮蔽或封鎖、寫入稽核紀錄；下方說明 Redact 與 Block 兩種控制方式。](./fig-01-flow.webp)
<em>資料在送給語言模型之前就會被掃描。Redact 讓對話繼續，Block 則整則不處理。</em>

兩種控制方式的差別：

| 控制方式 | 行為 | 適合的資料 |
| --- | --- | --- |
| Redact 遮蔽 | 把命中的片段換成佔位符，對話可以繼續。首次啟用時的預設值。 | 需要保留工作流程、但不能送出真實數值的資料 |
| Block 封鎖 | 整則提示或回應不處理，使用者會看到組織已封鎖的訊息。 | 任何曝光都無法接受的資料 |

這項功能值得注意的原因有三點：

- 控制發生在資料送出<strong>之前</strong>，不是事後追查。
- 規則由組織管理員集中設定，不依賴每位員工的判斷。
- 每一次處置都會留下紀錄，可以對應到稽核需要的證據。

## 實測：從啟用規則到取得稽核紀錄

### 步驟 1：啟用偵測規則

1. 進入 Atlassian Administration，選擇 <strong>AI and Rovo › Rovo security › Rovo Chat security</strong>。
2. 開啟 <strong>Custom detections</strong> 分頁。台灣的身分證字號用自訂偵測建立。
3. 在規則列的「⋯」選擇 <strong>Edit</strong>，確認比對樣式與控制方式後儲存並啟用。

![自訂偵測的編輯視窗，左側為 Regex 比對樣式，右側可選擇 Redact 或 Block，並有使用者畫面預覽。](./shot-02-edit-dialog.webp)
<em>自訂偵測的編輯視窗。左側是 Regex 樣式，右側選擇 Redact 或 Block，下方可以預覽使用者會看到的畫面。</em>

![Custom detections 分頁，台灣身分證號碼偵測的狀態為 Active，控制為 Redact。](./shot-01-custom-active.webp)
<em>啟用後狀態變為 Active，並記錄最後修改者與時間。這個畫面可以作為「控制措施已設定」的證據。</em>

### 步驟 2：在 Rovo Chat 觸發規則

以一般使用者的方式，在 Rovo Chat 輸入一則含身分證字號格式的請求，要求撰寫客戶通知信。

![Rovo Chat 對話畫面，使用者提示中的身分證字號被塗黑並標示 Redacted by your organisation，Rovo 的回覆以 REDACT 佔位符取代該字號。](./shot-03-chat.webp)
<em>提示中的字號被塗黑，並標示「Redacted by your organisation」。Rovo 仍然完成通知信，字號的位置以 [REDACT] 取代。</em>

### 步驟 3：到後台確認統計

回到 Rovo Chat security 的 <strong>Overview</strong> 分頁，Monitor 區塊已經出現數據，可以依期間、類別、偵測項目與控制動作篩選。

![Rovo Chat security 的 Monitor 區塊，顯示偵測資料總數、提示中的遮蔽次數、最常命中的偵測類別與隨時間變化的趨勢圖。](./shot-04-monitor.webp)
<em>Monitor 區塊：處置次數、提示與回應的分布、最常命中的偵測項目，以及隨時間變化的趨勢。</em>

### 步驟 4：查詢 audit log

在 <strong>Insights › Audit log</strong> 可以看到對應的活動紀錄，包含時間、操作者與活動類型。

![Audit log 清單，列出多筆 Redacted sensitive content from the Rovo Chat user prompt 紀錄，含日期時間與操作者欄位。](./shot-05-audit-log.webp)
<em>Audit log 中的「Redacted sensitive content from the Rovo Chat user prompt」紀錄。Actor 欄位會顯示使用者姓名與 Email（此處已馬賽克）。</em>

## 三種可以交給稽核員的證據

把實測結果對回開頭的三個問題，可以得到三種性質不同的證據。

![三個稽核問題對應三種證據：有沒有控制措施對應設計面證據，控制有沒有在運作對應執行面證據，出事時追不追得到對應軌跡面證據。](./fig-02-evidence.webp)
<em>設計面、執行面、軌跡面三種證據，分別來自規則設定、Overview 統計與 audit log。</em>

| 證據 | 回答的問題 | 來源畫面 |
| --- | --- | --- |
| A・設計面 | 控制措施已設定 | 自訂偵測的編輯視窗、Custom detections 清單 |
| B・執行面 | 控制持續在運作 | Overview 的 Monitor 區塊，可選 7 至 90 天的期間 |
| C・軌跡面 | 事件可回溯到人 | Audit log，頁面提供匯出功能 |

這次測試在後台留下的數字：

| 數字 | 說明 |
| --- | --- |
| 5 | 次提示遮蔽處置，顯示於 Overview |
| 24 | 筆敏感資料命中，全部來自自訂規則 |
| 70 | 個內建偵測項目，分屬四個類別 |
| 365 | 天，後台標示的 audit log 可查詢期間 |

## 對應到四種稽核要求

下面整理各規範中與「AI 使用時的資料保護」最相關的要求，以及 Rovo Chat security 可以提供的佐證。

<strong>ISO/IEC 27001:2022（Annex A）</strong>

| 條文 | 要求重點 | 對應的功能 | 可提供的證據 |
| --- | --- | --- | --- |
| A.8.12 資料外洩防護 | 對處理敏感資訊的系統採取偵測與防止外洩的措施 | 內建與自訂偵測，Redact 或 Block | 規則清單與啟用狀態 |
| A.8.11 資料遮蔽 | 依政策與法規對敏感資料進行遮蔽 | Redact 以佔位符取代原值 | 設定畫面、對話中的遮蔽標示 |
| A.8.15 存錄、A.8.16 監控活動 | 記錄活動並監控異常 | Audit log、Overview 統計 | 匯出的紀錄與趨勢圖 |
| A.5.34 隱私與個資保護 | 依適用法規保護個人可識別資訊 | Identity 類偵測、身分證自訂規則 | 規則內容與處置統計 |

<strong>PCI DSS v4.0.1</strong>

| 條文 | 要求重點 | 對應的功能 | 可提供的證據 |
| --- | --- | --- | --- |
| 要求 3.4.1 | 卡號顯示時應遮蔽 | Credit card numbers 偵測 | 規則設定與遮蔽結果 |
| 要求 4.2.2 | 透過終端使用者傳訊技術傳送卡號時須受保護 | 卡號、CVV 偵測搭配 Block | 封鎖統計 |
| 要求 10.2、10.5.1 | 啟用稽核日誌並保存至少 12 個月 | Audit log | 日誌匯出 |

<strong>個人資料保護法</strong>

| 條文 | 要求重點 | 對應的功能 | 可提供的證據 |
| --- | --- | --- | --- |
| 第 27 條第 1 項 | 採行適當安全措施，防止個資被竊取、竄改、毀損、滅失或洩漏 | 偵測與遮蔽、封鎖 | 技術措施的設定紀錄 |
| 施行細則第 12 條 | 技術上及組織上之措施，包含資料安全管理、使用紀錄與軌跡資料及證據保存 | Audit log、Overview 統計 | 可回溯到人與時間的紀錄 |

<strong>金融業運用人工智慧（AI）指引</strong>

| 原則 | 要求重點 | 對應的功能 | 可提供的證據 |
| --- | --- | --- | --- |
| 保護隱私及客戶權益 | 管理及運用客戶資料時保護客戶隱私 | 客戶識別資料的偵測與遮蔽 | 規則清單與處置統計 |
| 確保系統穩健性與安全性 | 維護 AI 系統安全，並對第三方業者進行風險管理 | 資料送往語言模型前的掃描 | 資料流說明與設定畫面 |
| 建立治理及問責機制 | 建立風險管理機制並明確權責 | 管理員集中設定，留有修改者紀錄 | 設定變更紀錄與 audit log |

解讀提醒：

- 上面是功能與要求的對照，用於準備佐證資料。
- 實際適用的控制項、範圍與是否足夠，仍需由組織的法遵、資安人員與稽核單位認定。
- 個資法條次以主管機關現行公告為準。

## 可以擋什麼：內建偵測一覽

後台目前提供 70 個內建偵測項目，地區標示為 Global、AU、UK、USA。

![內建偵測的四個類別與數量：Identity 34 個、Credentials 20 個、Financial 13 個、Health 3 個，並列出各類別的代表項目。](./fig-03-built-in.webp)
<em>70 個內建偵測項目的類別分布。Credentials 類別全部為全球通用。</em>

![Credentials 類別的設定視窗，列出 GitHub tokens、Atlassian API tokens、Private keys、AWS access keys 等偵測項目，右側為 Prompt control 與預覽。](./shot-06-credentials.webp)
<em>Credentials 類別的設定視窗，可以逐項勾選偵測項目並選擇控制方式。截圖為檢視畫面，該類別未啟用。</em>

<strong>台灣在地格式用自訂偵測建立。</strong> 身分證字號、統一編號、本地銀行帳號、員工編號、客戶專案代號，都可以用字詞或 Regex 建立自訂偵測。這次實測使用的就是一條 Regex 規則。

## 需要先了解的限制

| 項目 | 說明 |
| --- | --- |
| 以格式與關鍵字比對 | 擋得住號碼、金鑰、代號這類有固定樣式的資料；沒有固定格式的機密敘述不在偵測範圍。 |
| 掃描範圍為文字 | 送給語言模型的圖片內容目前不掃描；PDF 只掃文字，不掃內嵌圖片。附件掃描仍在分階段推出。 |
| Audit log 的內容 | 實測清單中看得到時間、操作者與活動類型；清單上沒有顯示提示原文與命中的規則名稱。 |
| 設定獨立 | Guard 中已為 Confluence、Jira 啟用的偵測不會自動套用到 Rovo，需要在 Rovo security 另行設定。 |
| 適用範圍 | 只涵蓋 Rovo Chat。組織內使用的其他 AI 工具需要各自的控制措施。 |
| 連接器資料 | 第三方來源的文件屬於另一項功能 Connector data security 的範圍，需要分開設定。 |

## 如何得到更好的稽核結果

- <strong>先盤點再設定。</strong> 依資料分級規定列出不得進入 AI 的資料類型，再對應到內建或自訂偵測。
- <strong>高敏感資料用 Block。</strong> 卡號、身分證字號這類不容許任何曝光的資料，建議直接封鎖。
- <strong>把設定寫進文件。</strong> 在 AI 使用政策與適用性聲明中，註明啟用的類別與控制方式，讓政策與設定一致。
- <strong>定期匯出紀錄。</strong> 依稽核週期匯出 audit log 與統計畫面，並確認保存期限符合規範要求。
- <strong>用假資料驗證。</strong> 每次調整規則後，用測試資料確認遮蔽與紀錄都如預期。
- <strong>檢視高頻命中。</strong> 某項偵測次數持續偏高，代表該類資料常被貼入，需要回頭加強教育訓練或流程。

## 三個主要價值

- <strong>從行政控制升級為技術控制。</strong> 「規定員工不可以」變成「系統自動處置」，稽核時的說服力不同。
- <strong>證據自動產生。</strong> 設定、統計與軌跡都在後台，不需要在稽核前另外整理人工紀錄。
- <strong>不必禁用 AI。</strong> Redact 讓對話繼續進行，組織可以在受控的前提下開放 Rovo。

## 結語

稽核關注的不是組織是否使用 AI，而是使用時有沒有控制、控制有沒有效、事後能不能回溯。Rovo Chat security 在這三點上各提供一種可以出示的證據。

它不會讓組織自動通過任何認證，也不涵蓋 Rovo 以外的工具。作為 AI 使用控制措施的一部分，它能補上目前多數組織最難舉證的那一段。

想評估 Guard Premium 與 Rovo 的導入，或需要整理法遵對照的佐證資料，歡迎與我們聯絡。

<p><a class="btn btn--primary" href="/contact/" data-track="聯絡鈦坦科技（Rovo Chat security 稽核文章）">聯絡鈦坦科技</a></p>

延伸閱讀：

- <a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Rovo Chat security 稽核文章：延伸閱讀 資料分類與 DLP">[Atlassian Guard 管理員指南] 資料分類與 DLP：找出、標示、遮蔽敏感資料</a>
- <a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Rovo Chat security 稽核文章：延伸閱讀 可視性篇">[Atlassian Guard 管理員指南] 看得見才管得到：shadow IT 與稽核紀錄</a>

## 參考資料

- ISO/IEC 27001:2022
- PCI DSS v4.0.1
- 個人資料保護法及其施行細則
- 金融監督管理委員會《金融業運用人工智慧（AI）指引》

本文為功能說明與實測紀錄，不構成法律或稽核意見。功能持續更新，實際行為以產品後台為準。
