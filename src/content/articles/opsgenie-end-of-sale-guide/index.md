---
title: "[原廠消息] Opsgenie 停售與退場關鍵整理：你該知道的轉換選項與時間點"
description: "Atlassian 宣布事件管理工具 Opsgenie 將於 2025 年 6 月 4 日停止販售，支援也將於 2027 年 4 月 5 日終止。對現有用戶而言，如何應變將是重要課題。"
category: blog
date: 2025-06-05
cover: ./image-01.webp
tags: ["Jira Service Management", "Opsgenie", "原廠消息"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E5%8E%9F%E5%BB%A0%E6%B6%88%E6%81%AF-opsgenie-%E5%81%9C%E5%94%AE%E8%88%87%E9%80%80%E5%A0%B4%E9%97%9C%E9%8D%B5%E6%95%B4%E7%90%86-%E4%BD%A0%E8%A9%B2%E7%9F%A5%E9%81%93%E7%9A%84%E8%BD%89%E6%8F%9B%E9%81%B8%E9%A0%85%E8%88%87%E6%99%82%E9%96%93%E9%BB%9E-3681ad108126"
---

#### Atlassian 宣布事件管理工具 Opsgenie 將於 2025 年 6 月 4 日停止販售，支援也將於 2027 年 4 月 5 日終止。對現有用戶而言，如何應變將是重要課題。

![Opsgenie 停售與退場關鍵整理：你該知道的轉換選項與時間點](./image-01.webp)

本文將帶你一次搞懂：

- 為什麼 Atlassian 要停售 Opsgenie？
- 關鍵時間點總整理
- 現有用戶應該怎麼做？應該轉向哪個產品？
- 三大情境解析：我應該轉去哪裡？
- 客戶的遷移體驗是什麼樣的？
- 鈦坦科技怎麼做？為什麼我們選擇 JSM

### 為什麼 Atlassian 要停售 Opsgenie？

Atlassian 此舉並非放棄 incident management 領域，而是將 Opsgenie 的核心功能逐步整合進 Jira Service Management（JSM）中，打造更一致且功能完整的 ITSM 解決方案。這樣的整合策略，讓使用者能在單一平台中統一管理事故、服務請求與變更流程，降低工具之間的切換成本。

換句話說，這不只是 Opsgenie 的「終章」，更是 JSM 的「進化」。

### ⏰ 關鍵時間點總整理

![⏰ 關鍵時間點總整理 示意圖](./image-02.webp)

📌 <strong>提醒：實際「可使用到何時」，仍取決於你與 Atlassian 的續約週期，而非固定統一終止。</strong>

### 🛤️ 現有用戶應該怎麼做？應該轉向哪個產品？

如果你的團隊目前正在使用 Opsgenie，建議儘早開始規劃轉移方案。根據你們使用 Opsgenie 的方式與業務需求，Atlassian 提供兩條替代路線：

#### 1. Jira Service Management（JSM）

對大多數團隊而言，JSM 是最直接的承接者。它不僅延續了 Opsgenie 的 on-call 排班與警示通知功能，還額外提供：

- <strong>事故管理流程整合</strong>
- <strong>SLA 與自動化規則</strong>
- <strong>服務目錄與資產管理</strong>
- <strong>跨團隊的協作機制</strong>

特別是已經使用 Jira 或 Confluence 的團隊，導入 JSM 可以進一步強化跨部門溝通與資訊整合，打造完整的 DevOps 或 ITSM 環境。

不過，如果你們原本是將 Opsgenie 與第三方工具（如 Datadog、New Relic 等）搭配使用，轉移至 JSM 時要特別注意 API 整合與資料遷移的細節，確保歷史紀錄、警示邏輯與值班排程都能無縫接軌。

![JSM示意畫面](./image-03.webp)
<em>JSM示意畫面</em>

#### 2. Atlassian Compass

如果你們主要使用 Opsgenie 來支援工程團隊的警示通知、系統健康檢查與元件管理，Compass 可能是一個更貼近需求的選擇。

Compass 聚焦在「開發者體驗平台（Developer Experience Platform）」，特別適合需要追蹤與維運大量服務元件的組織。它能協助團隊快速掌握每一個微服務的負責人、狀態與相依關係，有效提升 incident 分析與處理效率。

![Compass 示意畫面](./image-04.webp)
<em>Compass 示意畫面</em>

簡單來說：

- 如果你是 <strong>以服務管理為導向</strong> 的團隊，建議轉往 JSM。
- 如果你是 <strong>以軟體元件為核心</strong> 的工程團隊，可考慮導入 Compass。

![Atlassian Compass（圖 2）](./image-05.webp)

### 🧭 三大情境解析：我應該轉去哪裡？

#### 📌 情境一：Opsgenie + Jira Service Management 已經雙軌並行的團隊

這類團隊是最理想的轉移對象。Opsgenie 的核心功能（如警示路由、on-call 排班、事故升級）已內嵌於 JSM 內建的「警示」模組。你們可以透過以下方式完成轉換：

- 將 Opsgenie 警示規則遷移至 JSM 的警示模組
- 整合現有的 incident 流程至 JSM 的 major incident playbook
- 將 on-call 排程與 escalation policy 轉入 JSM 的 alert 設定中
- 如需維持外部整合（如 PagerDuty、Datadog、New Relic 等），重新對接 JSM 的 Webhook 或 API

這樣的轉換可以確保大多數使用習慣不變，但整體效率與整合度大幅提升。

#### 📌 情境二：純使用 Opsgenie 處理警示與排班，未使用 JSM

若你目前只用 Opsgenie 做為警示中心，並未導入 JSM，則有兩種路徑可以考慮：

#### ➤ 路線 A：全面導入 Jira Service Management

好處是與 Atlassian 全家桶整合順暢（Jira Software、Confluence、Bitbucket 等），導入後即可擁有完整 ITSM 能力，像是：

- 自動化工單建立與升級
- 多管道（Slack、Email、Webhook）警示整合
- 自助入口網站（Service Portal）
- 可與 HR / IT / 財務跨部門共用的平台

這可能需要重新設計部分流程，但會讓整體營運模式更成熟。

#### ➤ 路線 B：考慮轉向 Compass

如果你是研發導向的 SaaS 團隊、開發者平台或微服務架構者，Compass 更像是你需要的產品。Compass 聚焦在：

- 元件健康監測
- 系統相依圖可視化
- 快速追蹤服務 owner 與文件
- 開發者體驗（DX）提升

它並不強調工單流程，而是讓你更容易理解整體服務架構並解決根本問題。

#### 📌 情境三：與第三方監控工具整合深的用戶

若你的 Opsgenie 已廣泛整合第三方工具（如 CloudWatch、Prometheus、Zabbix 等），遷移前務必：

- 建立所有外部警示來源清單
- 逐一測試這些來源是否支援對 JSM 或 Compass 的整合
- 測試 SLA、On-call 模式、警示去重邏輯是否能被保留

JSM 的「警示來源來源」支援多種格式，但複雜邏輯與進階路由可能需要額外配置，例如使用 Webhook 處理進階條件、或轉換成 Opsgenie-compatible payload。

![情境與最佳選擇](./image-06.webp)
<em>情境與最佳選擇</em>

### 🔄 客戶的遷移體驗是什麼樣的？

Atlassian 提供多種遷移支援工具，協助用戶從 Opsgenie 平滑轉移到 JSM 或 Compass，包括：

- <strong>搬遷步驟導覽</strong>：在 Opsgenie 主頁上，將向客戶提供資訊和連結，以説明完成遷移過程並闡明選項

![搬遷導覽頁面](./image-07.webp)
<em>搬遷導覽頁面</em>

- <strong>推薦引擎</strong>：根據你目前的 Opsgenie 方案與使用情境，給出產品與版本建議
- <strong>30 天遷移試用環境</strong>：在沙箱環境內測試整合與流程設定，避免轉換中斷

![🔄 客戶的遷移體驗是什麼樣的？（圖 2）](./image-08.webp)

- <strong>搬遷導航</strong>：教你如何轉移警示紀錄、值班表、第三方整合設定等

![🔄 客戶的遷移體驗是什麼樣的？（圖 3）](./image-09.webp)

### 🏢 鈦坦科技怎麼做？為什麼我們選擇 JSM

我們自己團隊曾經是 PagerDuty 整合 JSM 的使用者，後來為了與 JSM 有更一致的相容性，我們升級了 JSM 到 Premium 方案，當時 JSM Premium 自帶 Opsgenie 功能，自此，警示通知全面由 PagerDuty 轉為 Opsgenie。順帶一提，鈦坦升級 JSM Premium 有另一個受益的點是可使用的自動化次數從 5,000 增加至 50,000，對於自動化重度使用者的鈦坦來說，是一大福音。

而 Opsgenie 停售後鈦坦是如何應變的呢？因為我們原本使用的就是 JSM Premium 內建 Opsgenie 功能，相較與採購獨立站點的 Opsgenie 來說，對於鈦坦的影響較小。

我們選擇全面導入 Jira Service Management 並升級 Premium ，理由如下：

- ✅ 保留原有警示來源與排班邏輯
- ✅ 與 Jira Software、Confluence 完整整合
- ✅ 減少平台切換、提升營運穩定性
- ✅ 跨部門（IT / DevOps / CS）共用工作流程

鈦坦科技希望可以陪伴客戶主動設計未來，而非被動等待終止，Opsgenie 的退場雖然令人不捨，但更是重新設計團隊 Incident Management 流程的轉機。

📌 <strong>如果你正在尋找：</strong>

- 功能不打折的替代方案
- 更適合組織未來發展的工具
- 有人能陪你順利遷移、不走彎路

歡迎聯絡 <strong>鈦坦科技</strong>，我們隨時準備好協助你制定最適合的轉換計畫。

— — — — — — — — — — — — — — — — — — — — —

— — — — — — — — — — — — — — — — — — — — —

---

[\[原廠消息\] Opsgenie 停售與退場關鍵整理：你該知道的轉換選項與時間點](https://medium.com/titansoft-atlassian-consultant/%E5%8E%9F%E5%BB%A0%E6%B6%88%E6%81%AF-opsgenie-%E5%81%9C%E5%94%AE%E8%88%87%E9%80%80%E5%A0%B4%E9%97%9C%E9%8D%B5%E6%95%B4%E7%90%86-%E4%BD%A0%E8%A9%B2%E7%9F%A5%E9%81%93%E7%9A%84%E8%BD%89%E6%8F%9B%E9%81%B8%E9%A0%85%E8%88%87%E6%99%82%E9%96%93%E9%BB%9E-3681ad108126) 原文發表於 Medium。
