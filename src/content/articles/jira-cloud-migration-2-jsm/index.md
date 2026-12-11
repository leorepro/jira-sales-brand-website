---
title: "[技術傳教士]-Jira Cloud 跨站搬遷實戰 2：官方說會複製，我的 Organizations 卻是空的｜JSM 搬完要驗的三件事"
seoTitle: "Jira Cloud 跨站搬遷 2：JSM 搬完要驗的三件事"
description: "用 Data transfer 搬完 Jira Service Management，303 張工單的 Organizations 欄位全空？官方清單寫會複製組織，卻沒寫工單與組織的關聯。本文分享用 REST API 補回資料的做法，以及 JSM 搬完要驗的三件事。"
category: blog
date: 2026-11-06
cover: ./image-01.webp
tags: ["Jira Service Management", "雲端搬遷", "技術傳教士"]
author: "鈦坦科技｜你的 Jira 神隊友"
sourceUrl: "https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-jsm-organizations-1018743a835d"
---

#### 用 Data transfer 搬完 JSM，303 張工單的 Organizations 欄位全空？官方清單寫會複製組織，卻沒寫工單跟組織的關聯。本文分享用 REST API 補回 154 張的做法，以及同名群組合併、付費 request type 被打開的驗收清單。

![Jira Cloud 跨站搬遷實戰 2：官方說會複製，Organizations 卻是空的](./image-01.webp)

上週在〈[我搬的不是資料，是時光機](../../blog/jira-cloud-migration-1-dates/)〉說到，日期修回來了。

這週輪到 JSM，一樣用 Data transfer 從舊站搬到新站。

Jira Service Management 是我們對外的客戶服務台。客人從入口網站開單，客服在後台回覆。

搬之前，我特地去翻了官方的〈[What product data is copied](https://support.atlassian.com/organization-administration/docs/what-product-data-is-copied/)〉。

Customers，會複製。

Customer organizations，也會複製。

很好。

> （被日期教訓過一次，這次我是有做功課的。）

搬完，打開一張工單，看右邊的 Organizations 欄位。

<strong>None…</strong>

再開一張。

<strong>None！</strong>

303 張工單，Organizations 欄位全部是空的。原本有掛組織的 157 張，一張都沒留下來。

上週說的「是空的」，就是這個。

![搬過來是 None，靠快照一張一張補回去。](./image-02.webp)
<em>搬過來是 None，靠快照一張一張補回去。</em>

<div class="toc"><p class="toc__title">目錄</p><ul><li>JSM 跟 Jira 不一樣：錯了，客人會比你先發現</li><li>Data transfer 會複製 JSM 的哪些資料？</li><li>第一件：搬完 Organizations 欄位變空，怎麼用 REST API 補回？</li><li>第二件：同名群組會合併嗎？</li><li>4.1 Customer organizations 也要先比名單</li><li>第三件：對外驗收，request type 限制和 Email 設定沒跟過去</li><li>JSM Data transfer 檢查清單</li><li>延伸閱讀</li></ul></div>

### JSM 跟 Jira 不一樣：錯了，客人會比你先發現

Jira 專案搬壞了，最先發現的是同事。

JSM 搬壞了，最先發現的可能是客人。

而且客人不會開單告訴你「你們的 Organizations 欄位空了」。

客人只會覺得：怎麼看不到同事開的單？怎麼這個通道我也能開？怎麼寄信開單都沒有回音？

所以 JSM 的驗收，除了「資料在不在」，還要多問一句：

> 從客人那一端看，對不對？

這篇整理 JSM 搬完要驗的三件事：Organizations、同名合併、對外驗收。在那之前，先把官方清單攤開來看。

### Data transfer 會複製 JSM 的哪些資料？

簡單說：Queues、Request types、SLA、Customers、Customer organizations 會複製；Automation、Email 設定、Marketplace apps 不會。但「每張工單掛在哪個組織」，清單上沒寫。

我把官方清單整理成一張表，免得以為「Data transfer 全包」。以下整理自〈[What product data is copied](https://support.atlassian.com/organization-administration/docs/what-product-data-is-copied/)〉，搬之前請以官方最新版本為準。

![Data transfer 會複製與不會複製的 JSM 資料。](./image-03.webp)
<em>Data transfer 會複製與不會複製的 JSM 資料。</em>

看起來會複製的很多。

但仔細看，清單上寫的是「Customer organizations」，也就是組織本身。

它沒有寫：每張工單掛在哪個組織，這條關係會不會跟著過去。

我的 157 張，就是掉在這個縫裡。

> <em>數量都對，客人都在，組織也在。</em>

> <em>只有「這張單是誰的」那條線，斷了。</em>

![工單在、組織在，中間那條線斷了。（示意）](./image-04.webp)
<em>工單在、組織在，中間那條線斷了。（示意）</em>

### 第一件：搬完 Organizations 欄位變空，怎麼用 REST API 補回？

為什麼會空，官方文件沒寫，我也沒追到確切原因。

寫回去之前，有兩個 ID 要先對起來。

![兩站的 ID 都不一樣，中間要靠名稱對起來。（數值為示意）](./image-05.webp)
<em>兩站的 ID 都不一樣，中間要靠名稱對起來。（數值為示意）</em>

欄位 ID 用 GET /rest/api/3/field 查；組織用 GET /rest/servicedeskapi/organization 列出來，再用名稱對。

```python
# 用搬遷前快照，把每張單的組織寫回新站（數值為示意）
# org_id_map：用組織名稱對出來的 {舊站組織 ID: 新站組織 ID}
for key, old_org_ids in snapshot_orgs.items():   # {"ABC-12": [3, 7], ...}
    new_ids = [org_id_map[i] for i in old_org_ids]
    r = session.put(
        f"{NEW_SITE}/rest/api/3/issue/{key}",
        params={"notifyUsers": "false"},          # 別讓客人一早收到上百封通知
        json={"fields": {ORG_FIELD_ID: new_ids}},  # 新站的 Organizations 欄位 ID
    )
    r.raise_for_status()
```

157 張，補回 154 張。

剩下 3 張，是已經封存（archived）的工單。封存的單是唯讀的，API 寫不進去。

（就像一封已經寄出的信，你沒辦法再把收件人補上去。）

這 3 張我最後選擇接受。如果你的封存單很重要，可以先還原、補完再封存回去。

### 第二件：同名群組會合併嗎？選 Users and groups separately 也一樣

這是我覺得最容易誤會的地方。

搬之前我把舊站和新站的群組名單拉出來比，同名的群組有 80 個。

> 裡面不是只有 developers 這種無傷大雅的。

> 還有 site-admins。

> 還有一整排 jira-admins-*。

官方〈[Understand how permissions can change when copying groups](https://support.atlassian.com/organization-administration/docs/understand-how-permissions-can-change-when-copying-groups/)〉講得很直白：同名的群組會合併。

Data transfer 精靈在 Group memberships 這一步給你兩個選項：

- Users with their groups：保留群組成員關係。舊站某人在 site-admins 裡，搬過去就會進到新站的 site-admins，直接拿到新站的管理權限。
- Users and groups separately：使用者和群組都會複製，但不會把人加進群組。

我一開始以為選 separately 就能避免同名群組合併。

<strong>不是！</strong>

> <em>群組照樣合併，差別只在「人會不會被加進去」。</em>

我選了 separately，避免舊站的人透過同名群組拿到新站的管理權限。

結果是：使用者搬過去，不會因為群組自動拿到產品存取權，要自己一個一個加回對的群組。

![兩個選項，群組都會合併；差別只在人會不會被加進去。（示意）](./image-06.webp)
<em>兩個選項，群組都會合併；差別只在人會不會被加進去。（示意）</em>

![畫面寫得很直白：同名群組會合併，有些人可能拿到不該有的權限。](./image-07.webp)
<em>畫面寫得很直白：同名群組會合併，有些人可能拿到不該有的權限。</em>

#### Customer organizations 也要先比名單。

官方〈[Remove duplicate customer organizations when copying product data](https://support.atlassian.com/organization-administration/docs/remove-duplicate-customer-organizations-when-copying-product-data/)〉寫得很清楚：兩邊有同名的組織，Data transfer 會直接報錯，不讓你搬。要先在來源站改名，或選擇合併到目的站那個同名組織。選合併的話，客人會繼承目的站組織的權限，最好先找負責那個客戶的同事確認。

### 第三件：對外驗收，request type 限制和 Email 設定沒跟過去

一波未平，前面這些，都還在後台。

一波又起，前台火也在燒。

我們有一個「已付費技術客服快速通道」的 request type，原本只開放給付費客戶。

> 搬過去之後，它從 RESTRICTED 變成了 OPEN。

> 也就是說，所有客人打開入口網站，都看得到、也都開得了這個付費通道。

（業務：所以我們現在是在做公益嗎？）

官方清單說 Request types 會複製，但沒有提到「誰可以開這個 request type」的限制會不會跟著過去。

更麻煩的是，「限制誰」這份名單，我們用的 API 都拿不到，快照裡也只記到「有限制」。

要設回去，最可靠的就是搬之前在設定畫面截的圖，或是舊站還在。

![RESTRICTED 進去，OPEN 出來。（示意）](./image-08.webp)
<em>RESTRICTED 進去，OPEN 出來。（示意）</em>

除了付費通道，前台還有幾個要對：

- 寄信開單的信箱：Email 設定官方明講不會複製，要在新站重新接。沒接，客人寄信開單就石沉大海。
- Request type 圖示：被重設成預設圖示，客人會覺得入口網站「怪怪的」。
- 客人看得到哪些單：Organizations 沒補回來之前，同組織的客人看不到彼此分享的單。

最直接的驗收方式：用一個測試客戶帳號登入入口網站，從開單、收通知到看歷史單，完整走一遍。

後台的報表會告訴你資料都在，但只有前台會告訴你，客人看到的是不是你以為的那樣。

### JSM Data transfer 檢查清單：搬前、搬中、搬後

存起來，下次搬 JSM 的時候用。

#### 搬之前

- 快照每張單的 Organizations：搬完全空的時候，你需要原始值
- 比對舊站和新站同名的群組和組織：同名群組一定合併；同名組織會擋下搬遷，先決定改名還是合併
- 截圖 request type 的限制名單：API 拿不到，搬完要設回去只能靠截圖
- 記下寄信開單的信箱設定：Email 設定不會複製

#### 搬的時候

- Group memberships 選「Users and groups separately」：避免舊站的人經由同名群組拿到新站權限；但群組本身照樣合併

#### 搬之後

- 補回 Organizations：欄位 ID 和組織 ID 都要先對成新站的
- 把使用者加回對的群組：選 separately 的話，產品存取權不會自動跟過去
- 逐一設回 request type 限制
- 用測試客戶帳號走一遍入口網站

回到上週留下的問題：舊站都還在，為什麼還要多存一份？

上一篇說過，Data transfer 是複製，不是搬，舊站的資料會留著。

> <em>但「留著」跟「拿得到」，是兩回事。</em>

付費通道的限制名單，API 拿不到；舊站還開著，就隨時有人在改；觀察期一過，舊站也總有收掉的一天。

要比對、要修，你需要的是搬遷那一刻凍結下來的原始值。

快照該抓什麼、抓完怎麼跟新站比、修錯了怎麼反悔，是這個系列的最後一篇。

欲知詳情，我們下週見。

#### 延伸閱讀

- [[技術傳教士]-Jira Cloud 跨站搬遷實戰：我搬的不是資料，是時光機｜每張單的日期都回到 1 月](https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-date-format-c063aabc75ef)
- [[技術傳教士]-Jira Cloud 跨站搬遷實戰 3：舊站還在，為什麼還要多存一份？｜搬前快照、搬後比對、修錯也能反悔](https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-snapshot-compare-ded9295324c4)
- [[FAQ]-Jira 管理員如何從 Jira Cloud 備份資料或防止他人匯出資料](https://medium.com/titansoft-atlassian-consultant/779a070098da)
- [[Atlassian News]Atlassian Data Center 2029 正式終止！完整時程、FAQ 與雲端遷移指南](https://medium.com/titansoft-atlassian-consultant/b8f57a43b570)
- [[技術傳教士] Jira Automation 最佳實踐與實戰｜打造高效、可控、AI 驅動的自動化架構](https://medium.com/titansoft-atlassian-consultant/c6986845fbb7)

---

[[技術傳教士]-Jira Cloud 跨站搬遷實戰 2：官方說會複製，我的 Organizations 卻是空的｜JSM 搬完要驗的三件事](https://medium.com/titansoft-atlassian-consultant/jira-cloud-data-transfer-jsm-organizations-1018743a835d) was originally published in [鈦坦科技｜你的 Jira 神隊友](https://medium.com/titansoft-atlassian-consultant) on Medium, where people are continuing the conversation by highlighting and responding to this story.
