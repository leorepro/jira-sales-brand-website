---
title: "[Atlassian Guard 管理員指南] 選版與計費：Standard 與 Premium 怎麼算人數、估費用、決定買哪一版"
seoTitle: "Atlassian Guard 計費與選版：Standard、Premium 怎麼算人數"
description: "Atlassian Guard Standard 與 Premium 的計費人數算法不同。本文整理單價與級距、誰會被計費、non-billable policy 的代價、Enterprise 與 Teamwork Collection 已內含的範圍，以及取消訂閱後的影響，並附選版對照表。"
category: blog
date: 2026-12-26
cover: ./cover.webp
tags: ["Atlassian Guard", "Guard", "資安", "授權", "Jira 管理員"]
author: "Leo Chiang"
---

評估 Atlassian Guard 時，管理員最常被問到兩個問題：要買 Standard 還是 Premium，以及一個月要付多少錢。第二個問題比想像中難回答，因為 Guard 不是照 Jira 或 Confluence 的授權人數收費，而且 Standard 與 Premium 的計費人數算法不一樣。

這篇整理計費規則與選版判斷，讀完可以估出自己組織的計費人數，並決定要從哪一版開始。

閱讀前的前提：

- 內容依 2026 年 12 月的原廠定價頁、授權說明與支援文件整理，金額為美元、未稅。
- 原廠會調整定價與規則，正式金額請以原廠報價單為準。
- 文中的「受管理帳號」是指組織已驗證網域並認領的帳號。

<div class="toc"><p class="toc__title">Atlassian Guard 管理員指南</p><ol>
<li><a href="../atlassian-guard-guide-1-three-layers/" data-track="Guard 管理員指南：三層防護篇">三層防護篇：平台內建、Standard、Premium 怎麼分</a></li>
<li><a href="../atlassian-guard-guide-3-sso-scim/" data-track="Guard 管理員指南：帳號篇">帳號篇：網域驗證、單一登入與 SCIM</a></li>
<li><a href="../atlassian-guard-guide-4-authentication-policies/" data-track="Guard 管理員指南：驗證政策篇">驗證政策篇：不同身分套用不同的登入規則</a></li>
<li><a href="../atlassian-guard-guide-5-tokens-service-accounts-mobile/" data-track="Guard 管理員指南：憑證與裝置篇">憑證與裝置篇：API token、service account 與行動裝置</a></li>
<li><a href="../atlassian-guard-guide-6-data-security-policy/" data-track="Guard 管理員指南：資料出口篇">資料出口篇：data security policy 的六個控制項</a></li>
<li><a href="../atlassian-guard-guide-7-shadow-it-audit-log/" data-track="Guard 管理員指南：可視性篇">可視性篇：shadow IT 與稽核紀錄</a></li>
<li><a href="../atlassian-guard-guide-8-classification-dlp/" data-track="Guard 管理員指南：資料分類與 DLP 篇">資料分類與 DLP 篇：找出、標示、遮蔽敏感資料</a></li>
<li><a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：偵測篇">偵測篇：Guard Detect 的異常行為偵測</a></li>
<li>選版與計費篇：怎麼算人數、估費用、決定買哪一版（本篇）</li>
<li><a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較">功能對照表：Atlassian Guard 產品頁的方案比較</a></li>
</ol></div>

<div class="toc"><p class="toc__title">目錄</p><ol>
<li>Guard 與產品方案是兩條線</li>
<li>單價與級距</li>
<li>Guard Standard 算誰</li>
<li>Guard Premium 算誰</li>
<li>一個假設的試算範例</li>
<li>降低計費人數的做法與代價</li>
<li>已經有 Enterprise 或 Teamwork Collection</li>
<li>試用與取消訂閱</li>
<li>該從哪一版開始</li>
<li>導入前檢查清單</li>
<li>結語</li>
<li>參考資料</li>
</ol></div>

## Guard 與產品方案是兩條線

Jira、Confluence 的 Standard、Premium、Enterprise 是產品方案，決定產品本身有哪些功能。Guard Standard 與 Guard Premium 是另一種訂閱，以整個組織為單位購買，管的是帳號與資料的安全。

兩者的名稱相近，容易混淆，有三個重點：

- <strong>Guard Premium 是 Guard Standard 的加購層。</strong> 原廠的定義是 Guard Standard 的 add-on，內容包含 Standard 的全部功能。
- <strong>產品的 Premium 方案不含 Guard。</strong> Jira Premium 不會附帶 Guard Standard。
- <strong>部分方案已內含 Guard Standard。</strong> 包含 Cloud Enterprise，以及 Teamwork Collection 的 Premium 與 Enterprise，細節見後面的章節。

## 單價與級距

原廠定價頁目前的起始單價如下：

| 方案 | 月繳起始單價 | 計價方式 |
| --- | --- | --- |
| Guard Standard | 每人每月 US$4.35 | 累進級距，人數越多，後段的單價越低 |
| Guard Premium | 每人每月 US$8.55 | 累進級距 |

Guard Standard 月繳的級距如下。10 人以下收固定月費；超過 10 人之後，前 250 人都以 US$4.35 計算，再往上的人數依區間分段計算：

| 人數區間 | 每人每月 |
| --- | --- |
| 10 人以下 | 固定月費 US$30 |
| 11 到 250 人 | US$4.35（從第 1 人算起） |
| 第 251 到 1,000 人 | US$3.45 |
| 第 1,001 到 5,000 人 | US$1.95 |
| 第 5,001 人以上 | US$1.30 |

累進的意思是每一段的人數各自乘上該段的單價。以 300 人為例，前 250 人每人 US$4.35，後 50 人每人 US$3.45，月費是 1,087.5 加 172.5，共 US$1,260。

年繳的算法不同：

- 年繳依人數級距收固定年費，同一級距內不論實際人數多少，年費相同。
- 原廠的說法是年繳折扣相當於一年省兩個月，定價頁標示最多省 17%。
- 訂閱期間人數超過級距時，需要升級到下一個級距。

各級距的實際金額可以用<a href="../../pricing-calculator/?from=guard" data-track="Guard 選版與計費：授權費用試算器">授權費用試算器</a>選擇 Atlassian Guard 後試算。

## Guard Standard 算誰

Guard Standard 的計費單位是「不重複的帳號」。同一個人不論能進幾個站台、幾個產品，都只算一次。

| 對象 | 是否計費 |
| --- | --- |
| 受管理帳號，且能存取任一支援的產品 | 計費 |
| 外部使用者政策內的外部使用者 | 預設計費，可改為不計費 |
| 只使用 Free 方案產品的受管理帳號 | 計費 |
| 只透過入口網站提單的 Jira Service Management 客戶 | 不計費 |
| non-billable policy 內的帳號 | 不計費 |
| 已由 Cloud Enterprise、Teamwork Collection Premium 或 Enterprise 涵蓋的帳號 | 不計費 |

支援的產品依原廠帳單說明包含 Jira、Confluence、Bitbucket、Trello、Jira Service Management、Statuspage 與 Loom。

有兩點容易估錯：

- <strong>Free 方案的使用者也要算。</strong> 員工用公司信箱自行註冊免費版的 Jira 或 Trello，帳號被認領後就會計入。
- <strong>只有 Jira Product Discovery 存取權的帳號，原廠各頁寫法不一致。</strong> 帳單說明列為不計費，授權頁的支援產品清單卻包含它。人數多的話，建議在報價時向原廠確認。

## Guard Premium 算誰

Guard Premium 的算法比較單純，只看 Jira 與 Confluence：

| 對象 | 是否計費 |
| --- | --- |
| 能存取至少一個 Jira 或 Confluence 的帳號（含 Free 與 Enterprise 方案） | 計費 |
| 只能存取 Jira Service Management 或 Jira Product Discovery 的帳號 | 不計費 |
| 已停用的帳號、沒有 Jira 或 Confluence 存取權的帳號 | 不計費 |

和 Standard 相比，有兩個差別：

- <strong>已有 Standard 的人只補差額。</strong> 已由 Guard Standard 或 Cloud Enterprise 涵蓋的使用者，加購 Premium 時收的是兩者的價差。
- <strong>沒有排除名單。</strong> 放進 non-billable policy 的帳號，只要有 Jira 或 Confluence 存取權，仍然計入 Premium。

## 一個假設的試算範例

以下是為了說明算法而假設的組織，不是實際案例：

- 員工 300 人，帳號都已認領。其中 280 人使用 Jira 或 Confluence，另外 20 人只使用 Jira Service Management 處理工單。
- 外部協作廠商 40 人，都有 Jira 或 Confluence 的存取權。
- 透過入口網站提單的客戶 500 人。

| 對象 | Standard | Premium |
| --- | --- | --- |
| 使用 Jira 或 Confluence 的員工，280 人 | 計費 | 計費 |
| 只使用 Jira Service Management 的員工，20 人 | 計費 | 不計費 |
| 外部協作廠商，40 人 | 預設計費 | 計費 |
| 入口網站客戶，500 人 | 不計費 | 不計費 |
| 計費人數合計 | 340 人 | 320 人 |

Guard Standard 月繳的費用是前 250 人乘以 US$4.35，加上後 90 人乘以 US$3.45，共 US$1,398。若把 40 位外部廠商改為不計費，人數降到 300 人，月費是 US$1,260。

Premium 的 320 人則是在 Standard 之外，再收兩個方案的價差。

## 降低計費人數的做法與代價

Guard Standard 有兩個方式可以把帳號排除在計費之外。兩者都有代價，設定前要先確認這些帳號可以接受較低的保護。

<strong>non-billable policy</strong>

- 一個組織只能有一組。
- 從 IdP 同步進來的使用者不能放入。
- 放進去的帳號不能強制單一登入。原廠授權頁另外列出不能要求兩步驟驗證、不能封鎖建立 API token，設定前請在後台確認。
- 適合不走公司 IdP、也不需要集中管控的帳號，例如少數測試用帳號。

<strong>把外部使用者政策改為不計費</strong>

- 不能要求外部使用者走單一登入。
- 仍然可以套用一次性驗證碼、工作階段時間長度與 API token 存取控制。

non-billable policy 是刻意留下的缺口，放進去的帳號越多，組織內不受單一登入保護的帳號就越多。

## 已經有 Enterprise 或 Teamwork Collection

以下方案已內含 Guard Standard，不需要另外購買：

- Jira、Confluence 等產品的 Cloud Enterprise 方案。
- Teamwork Collection 的 Premium 與 Enterprise。Teamwork Collection Standard 不含。

這些方案涵蓋的帳號不會計入 Guard Standard 的帳單。Guard Premium 則都不內含，需要另外加購，已被涵蓋的使用者只收價差。

如果組織裡只有部分人員使用 Enterprise 方案，其餘人員仍然要計入 Guard Standard。

## 試用與取消訂閱

Guard 提供 30 天試用。取消訂閱之後，各項功能的變化如下：

| 項目 | 取消 Guard Standard 之後 |
| --- | --- |
| 單一登入 | 使用者無法再用 SAML 單一登入 |
| 兩步驟驗證 | 已啟用的帳號維持啟用，但使用者可以自行關閉 |
| 驗證政策 | 多組政策只保留一組 |
| data security policy | 既有政策繼續執行，但無法編輯，可以停用或刪除 |

取消 Guard Premium 之後：

- 使用者活動偵測與內容掃描停止，不再產生警示，也不再送到 SIEM。
- 依分類等級設定的 data security policy 繼續執行，但無法編輯。
- 分類等級無法編輯。
- Guard Standard 不受影響。

既有政策繼續執行的設計，是為了避免訂閱不小心中斷時資料外流。重新訂閱之後就可以再編輯。

## 該從哪一版開始

以下是鈦坦科技依功能歸屬整理的建議，不是原廠的分級。判斷的依據有兩個：組織對帳號的控管需求，以及 Jira 與 Confluence 裡資料的敏感程度。

<strong>適合從 Guard Standard 開始的情況</strong>

- 公司已有 Microsoft Entra ID、Google Workspace 或 Okta，希望 Atlassian 的登入納入同一套單一登入。
- 人員流動頻繁，離職帳號的回收不能靠人工記得。
- 有多個站台或多個產品，想在組織層統一政策。
- 有外部廠商、客戶或接案人員進到 Jira 或 Confluence 協作。
- 想控制 AI 工具能否透過 Atlassian MCP server 讀取公司內容。

<strong>需要評估 Guard Premium 的情況</strong>

- Jira 與 Confluence 存有個資、金流資料、客戶機密或金鑰，而且無法保證使用者不會貼上去。
- 產品用了很多年，需要盤點歷史內容裡的敏感資料。
- 法規或客戶合約要求資料分級，並依等級限制匯出與分享。
- 有資安團隊，需要把 Atlassian 的警示送進 SIEM。
- 需要使用者層級的稽核紀錄，但不打算升級到 Cloud Enterprise。

| 組織類型 | 常見狀況 | 建議 |
| --- | --- | --- |
| 50 人以下的小型團隊 | 單一站台，還沒有 IdP | 先用平台內建功能，需要管理離職帳號時再導入 Standard |
| 50 到 500 人的成長型公司 | 已有 IdP，開始收到客戶的資安問卷 | Standard |
| 軟體、遊戲、SaaS 公司 | 整合與自動化多，外部協作者多 | Standard；工單常出現金鑰或客戶資料時評估 Premium |
| 金融、保險、支付 | 受監管，個資與金流資料多 | Standard 加 Premium |
| 半導體、IC 設計、製造 | 設計文件與客戶規格屬於營業秘密 | Standard；要依分類等級管控匯出時加 Premium |
| 已採用 Cloud Enterprise 的組織 | Standard 已內含 | 只需要評估是否加購 Premium |

<strong>Premium 效益有限的情況</strong>

- 主要工作在 Bitbucket、Trello，或只使用 Jira Service Management。Premium 的計費與資料保護都以 Jira 與 Confluence 為主。
- 沒有人負責查看警示。Premium 的多數功能需要持續營運，沒有負責人時只會累積未處理的警示。

## 導入前檢查清單

- 組織已建立，公司網域已驗證並認領帳號。
- 盤點計費人數：受管理帳號、外部使用者、使用 Free 方案的帳號。
- 決定哪些帳號放進 non-billable policy，並確認這些帳號可以不走單一登入。
- 確認哪些帳號已由 Enterprise 或 Teamwork Collection 涵蓋。
- 保留至少一個不走單一登入的組織管理員帳號，以防 IdP 故障時無法登入。
- 評估 Premium 時，先指定警示的負責人。

## 結語

Guard 的費用取決於計費人數，而計費人數取決於帳號的認領範圍與政策設計。先盤點受管理帳號、外部使用者與已被其他方案涵蓋的人數，就可以估出接近實際的金額。需要協助盤點或取得正式報價，可以<a href="../../contact/" data-track="Guard 選版與計費：聯絡鈦坦科技">聯絡鈦坦科技</a>。

- 上一篇：<a href="../atlassian-guard-guide-9-guard-detect/" data-track="Guard 管理員指南：上一篇 偵測篇">偵測篇：Guard Detect 的異常行為偵測</a>
- 功能對照表：<a href="../../products/guard/#plans" data-track="Guard 管理員指南：產品頁方案比較（文末）">Atlassian Guard 產品頁的方案比較</a>
- 延伸閱讀：<a href="../atlassian-guard-standard/" data-track="Guard 管理員指南：延伸 Guard Standard 管好帳號">用 Atlassian Guard（Standard）管好帳號：從 IdP 串接到 JSM Customer 授權問題</a>

## 參考資料

- [Atlassian Guard pricing](https://www.atlassian.com/software/guard/pricing)
- [Atlassian Guard Pricing & Licensing](https://www.atlassian.com/licensing/atlassian-guard)
- [Manage your bill for Atlassian Guard Standard](https://support.atlassian.com/subscriptions-and-billing/docs/manage-your-bill-for-atlassian-guard-standard/)
- [Manage your bill for Atlassian Guard Premium](https://support.atlassian.com/subscriptions-and-billing/docs/manage-your-bill-for-atlassian-guard-premium/)
- [What is a non-billable policy?](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-non-billable-policy/)
- [Make external user policy non-billable](https://support.atlassian.com/security-and-access-policies/docs/make-external-user-policy-non-billable/)
- [Unsubscribe from Atlassian Guard](https://support.atlassian.com/subscriptions-and-billing/docs/unsubscribe-from-atlassian-guard/)
- [Unsubscribe from Atlassian Guard Premium](https://support.atlassian.com/subscriptions-and-billing/docs/unsubscribe-from-atlassian-guard-premium/)
- [Understand Atlassian Guard](https://support.atlassian.com/security-and-access-policies/docs/understand-atlassian-guard/)
