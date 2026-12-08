---
title: "用 Atlassian Guard （Standard）管好帳號：從 IdP 串接到 JSM Customer 授權問題"
description: "在導入 Atlassian Guard（Standard）時，許多團隊會把它當成單純的 SSO 工具，但實務上它的核心其實是「帳號治理（Identity Governance）」。"
category: blog
date: 2026-05-20
cover: ./image-01.webp
tags: ["Jira", "Atlassian Guard", "原廠消息", "SSO"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/%E7%94%A8-atlassian-guard-standard-%E7%AE%A1%E5%A5%BD%E5%B8%B3%E8%99%9F-%E5%BE%9E-idp-%E4%B8%B2%E6%8E%A5%E5%88%B0-jsm-customer-%E6%8E%88%E6%AC%8A%E5%95%8F%E9%A1%8C-e2288a0abec6"
draft: true
---

#### 搞懂 SSO、AD 整合與帳號計費，避免資安漏洞與授權失控

![用 Atlassian Guard （Standard）管好帳號：從 IdP 串接到 JSM Customer 授權問題](./image-01.webp)

### 為什麼帳號管理，會直接影響資安與費用？

在導入 Atlassian Guard（Standard）時，許多團隊會把它當成單純的 SSO 工具，但實務上它的核心其實是「帳號治理（Identity Governance）」。

這件事情之所以重要，是因為它同時牽動兩個關鍵面向。

第一是資安風險。如果帳號沒有被妥善管理，例如離職員工仍然保有登入權限，或外部協作帳號沒有設置適當限制，那麼即使系統本身安全性再高，仍然可能從「帳號」這個入口產生漏洞。

第二是成本控制。Guard 的計價是以 managed account（受管理帳號）為基礎，如果組織內存在重複帳號、未清理的歷史帳號，或是不必要被納管的外部使用者，最終都會反映在授權費用上，造成預期外的成本增加。

換句話說，帳號沒有管好，影響的不只是安全，也會直接影響預算。

### Guard 與 IdP 的整合：責任分工要釐清

Atlassian Guard 本身並不是一個「帳號來源」，而是建立在 Identity Provider（IdP）之上的管理與治理層。

常見的整合對象包括 Microsoft Entra ID、Okta 或 Google。在這樣的架構下，可以將責任簡單拆成兩個部分：

- IdP 負責「身分驗證與帳號來源」
- Guard 負責「政策控管與安全治理」

這樣的分工如果沒有釐清，實務上就很容易出現只做了一半的情況。

![Atlassian Guard 與 IDP 串接示意圖](./image-02.webp)
<em>Atlassian Guard 與 IDP 串接示意圖</em>

### SSO 與 Provisioning 是兩件不同的事情

在多數專案中，最常見的誤解是把 SSO 與帳號管理混為一談。

SSO（通常透過 SAML）解決的是「使用者如何登入」。當使用者存取 Atlassian 產品（例如 Jira）時，會被導向 IdP 進行驗證，驗證成功後再回到系統。

---

[用 Atlassian Guard （Standard）管好帳號：從 IdP 串接到 JSM Customer 授權問題](https://medium.com/titansoft-atlassian-consultant/%E7%94%A8-atlassian-guard-standard-%E7%AE%A1%E5%A5%BD%E5%B8%B3%E8%99%9F-%E5%BE%9E-idp-%E4%B8%B2%E6%8E%A5%E5%88%B0-jsm-customer-%E6%8E%88%E6%AC%8A%E5%95%8F%E9%A1%8C-e2288a0abec6) 原文發表於 Medium。
