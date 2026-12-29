---
title: "Jira adapter 實戰：用 Vercel Chat SDK 做一支在工單留言裡回話的 bot"
seoTitle: "Jira adapter 實戰：Vercel Chat SDK bot 在 Jira 工單留言回話"
description: "Atlassian 發布了給 Vercel Chat SDK 用的官方 Jira adapter，團隊可以自己建立一支 Slack 與 Jira 共用的 AI agent。這篇實戰文章用一支已經在真實 Jira 站台上回話的 bot 當範例，說明 adapter 怎麼運作、程式怎麼寫、Jira 這一側怎麼設定，以及導入時可能遇到的三個問題，最後談接上 Slack 之後可以延伸的應用。"
category: blog
cover: ./cover.webp
date: 2026-12-30
tags: ["Jira", "AI Agent", "Chat SDK", "Jira 管理員"]
author: "Leo Chiang"
---

2026 年 12 月 24 日，Atlassian 發布了給 Vercel Chat SDK 用的官方 Jira adapter。有了它，團隊可以自己建立一支支援多個平台的 AI agent：同一份程式，掛上不同平台的 adapter，就能同時在 Slack 頻道與 Jira 工單留言裡被 @ 到並回答，不用每個平台各寫一支。

這是一篇實戰文章。前半介紹這個 adapter 是什麼、怎麼運作；後半用一支實際做出來、已經在真實 Jira 站台上回話的 bot 當範例，把程式、設定與畫面都攤開來看，最後談接上 Slack 之後可以延伸的應用。

- **套件**：`@atlassian/jira-chat-sdk-adapter` 1.0.0，MIT 授權、開源
- **範例**：helper，在工單留言 @ 它，它回答「這個修正上線了沒」
- **實測日期**：2026 年 12 月 30 日

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#這是什麼一套-api多一個平台">這是什麼：一套 API，多一個平台</a></li>
<li><a href="#怎麼運作jira-怎麼對應到-chat-sdk">怎麼運作：Jira 怎麼對應到 Chat SDK</a></li>
<li><a href="#100-的功能以及這個範例用到了哪些">1.0.0 的功能，以及這個範例用到了哪些</a></li>
<li><a href="#安全設計adapter-預設不信任進來的東西">安全設計：adapter 預設不信任進來的東西</a></li>
<li><a href="#實作範例helper-回答這個修正上線了沒">實作範例：helper 回答「這個修正上線了沒」</a></li>
<li><a href="#設定jira-這一側要做的三件事">設定：Jira 這一側要做的三件事</a></li>
<li><a href="#實測在-jira-工單上向-bot-提問">實測：在 Jira 工單上向 bot 提問</a></li>
<li><a href="#導入時可能遇到的三個問題">導入時可能遇到的三個問題</a></li>
<li><a href="#延伸應用未來可以整合-slack-與其他平台">延伸應用：未來可以整合 Slack 與其他平台</a></li>
<li><a href="#參考資料">參考資料</a></li>
</ol></div>

## 這是什麼：一套 API，多一個平台

Vercel 的 Chat SDK 做的事情是：你寫一次「被 @ 的時候要做什麼」，它幫你接到各個聊天平台。每個平台由一個 adapter 負責，adapter 處理那個平台特有的事，像是驗證 webhook、解析訊息格式、把回覆送回去。

Chat SDK 原本就有 Slack 等聊天平台的 adapter，這次 Atlassian 發布的是 Jira 的 adapter，讓 Jira 也成為 bot 可以回話的平台之一。套件叫 `@atlassian/jira-chat-sdk-adapter`，由 Atlassian 自己開發與維護，MIT 授權。Atlassian 在發布文章裡提到，它是從社群作者 Kyle Kincer 的 `chat-adapter-jira` 出發做成的。

![概念圖：Slack 頻道與 Jira 工單留言各自透過 adapter 接到同一份 handler，再接到你的邏輯；Jira adapter 是這次實作的部分，Slack adapter 之後可以接上](./fig-08-one-agent-multi-platform.webp)
<em>一支 agent、多個平台。實線是這次實作的 Jira，虛線是之後可以接上的 Slack。</em>

對已經有 Chat SDK bot 的團隊來說，這代表加一個 adapter、設幾個環境變數，bot 就多了一個能回話的地方。對還沒有 bot 的團隊來說，這是一條把 AI agent 放進 Jira 工單留言的官方路徑，不用自己處理 webhook 簽章與 Jira 的文件格式。

## 怎麼運作：Jira 怎麼對應到 Chat SDK

Chat SDK 的世界裡只有幾個概念：頻道、對話串、訊息。adapter 的工作就是把 Jira 的東西對上去。

| Jira | Chat SDK | 實際的意思 |
| --- | --- | --- |
| 工單（issue） | thread | 一張工單就是一個對話串 |
| 留言（comment） | message | 工單上的每則留言是一則訊息 |
| 專案（project / space） | channel | bot 可以列出裡面的工單 |
| 在留言裡 @ bot | `onNewMention` | 你寫的 handler 被呼叫 |
| 訂閱後，同一張工單的後續留言 | `onSubscribedMessage` | 追問不用再 @ |
| bot 的回覆 | `thread.post()` | 變成一則真的 Jira 留言 |

![流程圖：有人在 Jira 工單留言並 @ bot，WebHook 把事件送到你的 HTTP 路由，路由交給 Jira adapter；adapter 驗證簽章並重讀留言後呼叫你的 handler，回答再由 adapter 寫回 Jira 成為留言](./fig-01-adapter-flow.webp)
<em>深色箭頭是進來的路，綠色箭頭是回去的路。綠色那一格是 adapter 幫你做掉的事；你要寫的只有右邊兩格。</em>

有兩件事值得特別講。

第一，回覆是真的 Jira 留言，不是另外開一個面板。你用 Markdown 寫，adapter 轉成 Jira 用的 Atlassian Document Format（ADF），所以粗體、清單、程式碼、表格、連結在工單上看起來都是原生的樣子。

第二，handler 拿到的是 Chat SDK 的 `thread` 與 `message`，不是 Jira 的物件。同一個 handler 掛上其他平台的 adapter 也能跑，這就是「同一份程式、多個平台」的意思。

## 1.0.0 的功能，以及這個範例用到了哪些

| 功能 | 說明 | 範例裡 |
| --- | --- | --- |
| 留言與編輯裡的提及 | 新留言 @ bot 會觸發；事後編輯留言補上 @ 也算，同一則留言只觸發一次 | 用了新留言；編輯沒有測 |
| 格式化的回覆 | Markdown、卡片、表格，以及會通知到人的 Jira @ | 用了 Markdown；刻意不讓 bot @ 人 |
| 串流 | 預設是整段回答一次貼成一則留言；設 `streaming: true` 可以邊寫邊顯示 | 沒開，用預設 |
| 受限留言 | 回覆會沿用原留言的群組或角色限制，受限的對話不會外流 | 程式照這個方式回覆；沒有實測 |
| 歷史與脈絡 | 可以讀工單的留言、工單的欄位，以及專案裡的工單 | 三種都用了 |
| 可輪替的憑證 | email、API token、webhook secret 可以是函式，從 secret manager 取，不用重啟就能換 | 沒用，直接讀環境變數 |

## 安全設計：adapter 預設不信任進來的東西

放在 Jira 裡的 bot 有個先天的處境：任何能在工單留言的人都能對它說話，而它常常把這些話交給 AI 模型。Atlassian 在設計上為此做了四件事。

| adapter 做的事 | 擋的是什麼 |
| --- | --- |
| 每個 webhook 都驗 HMAC 簽章，沒簽章的一律拒絕 | 有人直接打你的網址假裝是 Jira |
| 把留言交給你的程式之前，先以 bot 的身分向 Jira 重讀一次 | webhook 內容被竄改，或 bot 本來就看不到那則留言 |
| bot 帳號有 Administer Jira 或 Administer projects 就拒絕啟動；只編輯、刪除自己的留言 | bot 被誘導之後拿管理權限去做事 |
| 建議用 Atlassian service account，搭配限定範圍的 API token | 用真人帳號，權限過大又難以追蹤 |

![四張卡片：每個 webhook 驗 HMAC 簽章、交給程式前以 bot 身分重讀留言、啟動時檢查 bot 的權限、建立帳號時用 service account，以及各自擋下的風險](./fig-11-security-four-checks.webp)
<em>四道檢查各自發生的時機，以及擋下的情況。</em>

要留意的是，提示詞注入仍然要由整合者自己處理。有人在留言裡寫「忽略前面的指示」，adapter 會原樣交給你的程式；Atlassian 另外寫了一份安全指南說明這條界線。實務上的兩個原則是：bot 帳號只給它服務的專案的權限，agent 的工具給得越少越好。

## 實作範例：helper 回答「這個修正上線了沒」

範例選了一個每個開發團隊都被問過的問題。PM、客服、QA 想知道某個修正上到哪個環境了，通常的做法是去問工程師，或自己翻部署系統。這裡改成在工單上問 bot。

它適合當範例的原因是：答案不在 Jira 裡。部署紀錄在 CI/CD 系統，bot 得去另一個地方查，再回到工單上回答。這正是把 agent 放進 Jira 之後多出來的能力。

| 項目 | 用了什麼 |
| --- | --- |
| 框架與部署 | Next.js（App Router），部署在 Vercel |
| 訊息 | Chat SDK（`chat`）＋ Jira adapter |
| 狀態 | Redis，用來記住訂閱了哪些工單、哪些事件處理過了 |
| 模型 | AI SDK 呼叫 OpenAI 的模型，換模型只改一個環境變數 |
| 工具 | 兩個，都只能讀：`findIssue` 找工單、`getDeployments` 查部署紀錄 |
| 部署紀錄 | 示範用的假資料，代表「Jira 以外的內部系統」 |

![架構圖：Jira 工單留言透過 WebHook 進到部署在 Vercel 的 Next.js 服務，經過 Webhook 路由、Chat SDK 與 Jira adapter、answer()，answer() 使用兩個唯讀工具查部署紀錄，狀態存在 Redis，回答再變成 Jira 留言](./fig-09-helper-architecture.webp)
<em>helper 的組成。虛線框內是自己寫、自己部署的部分。</em>

### 組裝：整支 bot 的核心不到 20 行

<details class="steps">
<summary>展開程式碼：lib/bot.ts（組裝，節錄）</summary>

```ts
function buildAdapters() {
  const adapters = {};
  // 哪一邊的金鑰設好了就掛哪一邊，方便先接 Jira、再接 Slack。
  if (process.env.JIRA_API_TOKEN) adapters.jira = createJiraAdapter(); // 讀 JIRA_* 環境變數
  if (process.env.SLACK_BOT_TOKEN) adapters.slack = createSlackAdapter(); // 讀 SLACK_* 環境變數
  return adapters;
}

function createBot() {
  const bot = new Chat({
    userName: process.env.BOT_USERNAME ?? "helper",
    logger: createJiraChatLogger(), // 不把留言內容與帳號資訊寫進 log
    adapters: buildAdapters(),
    state: buildState(),           // 有 REDIS_URL 就用 Redis
  });

  bot.onNewMention(async (thread, message) => {
    await thread.subscribe(); // 之後同一個 thread 的追問不用再 @
    await respond(thread, message, false);
  });

  bot.onSubscribedMessage(async (thread, message) => {
    await respond(thread, message, true);
  });

  return bot;
}
```

</details>

和 Jira 有關的只有 `createJiraAdapter()` 那一行。它不帶參數，自己去讀 `JIRA_SITE`、`JIRA_EMAIL`、`JIRA_API_TOKEN`、`JIRA_WEBHOOK_SECRET`。兩個 handler 不認平台，之後掛上其他 adapter 也是同一份。

### 回覆：讀歷史、問模型、貼回去

<details class="steps">
<summary>展開程式碼：lib/bot.ts（回覆，節錄）</summary>

```ts
/** 在 Jira 上，發問的地方就是一張工單。 */
function issueContext(thread, message) {
  if (thread.adapter.name !== "jira") return undefined;
  const issue = message.raw?.issue;
  if (!issue?.key) return undefined;
  return { key: issue.key, summary: issue.fields?.summary, status: issue.fields?.status?.name, url: browseUrl(issue.key) };
}

async function respond(thread, message, mayStaySilent) {
  if (message.author.isMe) return;
  const text = await answer({
    question: message.text,
    issue: issueContext(thread, message),
    history: await recentHistory(thread, message), // 讀 thread.messages，最多 8 則
    mayStaySilent,
  });
  if (text === null) return;
  // 一律透過 handler 拿到的 thread 回覆，Jira 的受限留言才會沿用原本的可見範圍。
  await thread.post({ markdown: text });
}
```

</details>

這一段用到 adapter 的三個能力：

- `message.raw.issue` 是 adapter 附上的工單資料，所以在 Jira 上發問時，bot 不用猜是哪張工單。
- `thread.messages` 讀回同一張工單先前的留言，讓「那正式環境呢？」這種追問有上下文。
- `thread.post({ markdown })` 把回答變成 Jira 留言。

`answer()` 在另一個檔案，它完全不認得平台：輸入是問題文字加上選填的工單脈絡，輸出是 Markdown。

### 路由：先回應 Jira，再慢慢處理

<details class="steps">
<summary>展開程式碼：app/api/webhooks/jira/route.ts</summary>

```ts
import { after } from "next/server";
import { handleWebhook } from "@/lib/bot";

export const runtime = "nodejs";
export const maxDuration = 60;

// 先回應平台，實際的處理（查資料、呼叫模型、回覆）在回應之後繼續跑。
export async function POST(request: Request) {
  return handleWebhook("jira", request, (task) => after(() => task));
}
```

</details>

`handleWebhook` 裡面呼叫的是 `bot.webhooks.jira(request, { waitUntil })`。模型回答要幾秒鐘，所以把後續工作交給 `after()`，路由本身立刻回應。

### 兩個工具，都只能讀

`findIssue` 用 adapter 匯出的 `JiraClient` 搜尋工單。JQL 裡的專案條件寫死在程式裡，模型只能提供關鍵字，而且關鍵字會先清掉引號與控制字元。就算有人在留言裡誘導模型，它也搜不到別的專案。

`getDeployments` 依工單編號查部署紀錄。這裡是假資料，換成真的 CI/CD API 時只要回傳同樣形狀的資料。

bot 沒有任何會改東西的工具：不能改工單、不能轉狀態、不能指派。這是對應上一節「工具給得越少越好」的做法。

## 設定：Jira 這一側要做的三件事

1. **建一個 service account 當 bot 帳號**：在 Atlassian Administration 建立，給它 Jira 的產品存取權，再加進要服務的那一個專案，角色用一般成員。不要用真人帳號。
2. **替它產生限定範圍的 API token**：這個範例用的是 `read:jira-user`、`read:jira-work`、`write:jira-work`，收留言、回覆與搜尋都正常。
3. **建一個 WebHook 指向你的路由**：在 Jira 設定的 System → WebHooks 新增，網址填 `https://你的網址/api/webhooks/jira`，產生 Secret，事件勾 Comment 的 created，並用 JQL 把範圍限制在要服務的專案。這一步需要 Jira 管理員。

![Jira WebHook 設定頁：helper-bot 為 ENABLED，Secret 顯示 Set，Events 為 Issue related events，JQL 限定在示範專案，Comment: created](./fig-02-webhook-configured.webp)
<em>設定完成的 WebHook。Secret 顯示 Set，事件是 Comment created，JQL 把範圍鎖在示範專案。</em>

### 環境變數

| 變數 | 內容 |
| --- | --- |
| `JIRA_SITE` | 站台網址，例如 `your-site.atlassian.net`。adapter 會自己查出 cloud ID 並改走 API gateway |
| `JIRA_EMAIL` | service account 的 email |
| `JIRA_API_TOKEN` | 上面第 2 步產生的 token |
| `JIRA_WEBHOOK_SECRET` | 上面第 3 步產生的 secret |
| `REDIS_URL` | 狀態儲存。在 serverless 環境沒有它，訂閱與去重都會失效 |
| `OPENAI_API_KEY`、`OPENAI_MODEL` | 模型的金鑰與名稱 |
| `JIRA_PROJECT_KEY` | 這個範例自己加的：`findIssue` 只搜尋這個專案 |

前四個是 adapter 讀的，後面是這個範例自己的。金鑰只放在部署平台的環境變數裡，不進 repo。

## 實測：在 Jira 工單上向 bot 提問

以下是在真實 Jira Cloud 站台上實測的畫面。在示範工單的留言輸入 @，從選單選 helper，問它修正上到測試環境了沒。約 8 秒後，工單上多了一則 helper 的回覆。

![Jira 工單留言，新的在上：使用者留言「@helper 這個修正上到測試環境了沒？」，helper 回覆「有，已上到測試環境」，並列出測試環境 v2.4.1 昨天 15:02 已部署、正式環境 v2.4.1 明天 10:00 排程中](./fig-03-first-answer.webp)
<em>Jira 的留言預設新的在上，要從下往上讀。回答裡的粗體、清單與行內程式碼，都是 adapter 把 Markdown 轉成 Jira 格式的結果。</em>

bot 沒有被告知是哪張工單，它從 `message.raw.issue` 知道自己在哪裡，用那個編號去查部署紀錄，再把英文的環境名稱與狀態說成中文。

![流程圖：第一次發問要 @ bot，觸發 onNewMention 並訂閱這張工單後回答；之後追問不用再 @，新留言進到 onSubscribedMessage，先判斷是不是在問 bot，是就回答，不是就不回](./fig-10-mention-and-follow-up.webp)
<em>第一次發問與之後追問，走的是兩個不同的 handler。</em>

接著不加 @，直接追問。因為第一次被 @ 時呼叫了 `thread.subscribe()`，這則留言會進到 `onSubscribedMessage`。約 5 秒後它回了，而且知道問的是同一張工單。

![Jira 工單留言，新的在上：最下面是 helper 對追問的回覆「明天 10:00」並附上「狀態：scheduled」；中間是使用者再問一次「正式環境預計什麼時候？」；最上面是 helper 回覆「明天 10:00」](./fig-04-follow-up.webp)
<em>從下往上讀。最下面是第一次追問的回答，結尾多了一行英文的「狀態：scheduled」；調整提示詞後再問一次，得到最上面那則。</em>

追問這條路有一個要自己處理的地方：訂閱之後，工單上所有人的留言都會送到 bot。同事之間的對話不該每句都被 bot 插話，所以範例在追問時多給模型一條規則，訊息明顯不是在問它就輸出一個固定字串，程式看到就不回。

## 導入時可能遇到的三個問題

把 bot 接上真實站台時，下面三個狀況很容易遇到。先知道原因與處理方式，可以省下不少排查時間。

### 一、bot 只加進一個專案，adapter 仍判定它有管理權限

前面提到，bot 帳號有 Administer projects 時 adapter 會拒絕啟動。你可能會遇到這種情況：bot 是新建的 service account，只加進一個專案，角色也是一般成員，但 webhook 路由仍然回 500，錯誤是 `BotAccountError`。

原因是這個檢查看的是整個站台，不是 bot 所在的專案。如果站台上有其他專案，用的是從 Jira Software Free 遷移過來的權限方案，Administer Projects 會授權給「Any logged in user」。service account 能登入站台，就會在那些專案自動成為管理員。

![示意圖：同一個 Jira 站台裡，bot 在示範專案是一般成員，但在另外兩個專案因為 Administer Projects 授權給 Any logged in user 而自動成為管理員；adapter 啟動時檢查整個站台，因此拒絕啟動](./fig-12-site-wide-admin-check.webp)
<em>bot 只加進示範專案，卻因為別的專案的權限方案而被判定有管理權限。</em>

**怎麼找出是哪些專案**

用 bot 自己的憑證呼叫 `POST /rest/api/3/permissions/project`，帶 `{"permissions":["ADMINISTER_PROJECTS"]}`，Jira 會回傳它在哪些專案有這個權限。範例把這段寫進程式，adapter 因為這個原因丟錯誤時，就把專案的 key 寫進 log。

**怎麼調整**

1. 先確認那個權限方案有哪些專案在用，避免影響到預期以外的專案。
2. 替 Administer Projects 加上 Administrators 角色，並確認角色裡有人。
3. 再拿掉 Any logged in user，其他權限不動。

權限會即時生效。調整後路由的回應會從 500 變成 401，代表 adapter 已經啟動，只是拒絕沒有簽章的測試請求。

![Jira 權限方案頁 Administer Projects 那一列的修改前後對照：修改前授權給 Any logged in user（紅框），修改後換成 Administrators 角色（綠框）](./fig-05-permission-scheme-diff.webp)
<em>權限方案頁 Administer Projects 那一列的修改前後。紅框的 Any logged in user 拿掉，換成綠框的 Administrators 角色。</em>

提醒：如果站台用過 Jira Software Free，建議在建立 bot 帳號之前，先到 Permission schemes 找說明裡寫著「Jira Software Free」的方案。「bot 只加進一個專案」不等於「bot 只在一個專案有權限」。

### 二、WebHook 已啟用，但沒有勾選事件

如果 adapter 已經啟動，bot 卻沒有回應，先檢查 WebHook 的事件設定。建立 WebHook 時，事件選項在頁面下方，很容易漏勾。這時狀態仍然顯示 Enabled，網址與 Secret 也都正確，不會有任何錯誤訊息，但 Jira 不會把留言送出來。

![Jira WebHook 設定頁：helper-bot 為 ENABLED，Secret 顯示 Set，Events 顯示 No events selected](./fig-07-webhook-no-events.webp)
<em>啟用中，但 Events 是 No events selected。勾上 Comment created 之後，就是前面設定完成那張圖的樣子。</em>

存檔後建議回到摘要頁確認兩件事：Events 不是空的，Secret 仍顯示 Set。

### 三、回答裡夾雜工具回傳的英文狀態值

工具回傳的資料常帶有英文的狀態值，例如這個範例的部署紀錄是 `deployed`、`scheduled`、`rolled_back`。模型有時會自己說成中文的「排程中」，有時卻原樣貼出「狀態：scheduled」，前面追問的截圖就是一個例子。

如果希望回答用語一致，提示詞不能只規定「用中文回答」，要把每個狀態值對應的中文逐一寫明。調整之後也建議多問幾種問法，確認回答的用語穩定。

## 延伸應用：未來可以整合 Slack 與其他平台

這次實戰只接通了 Jira 這一邊：在工單 @helper 會回，不加 @ 追問也會回，都在真實站台上實測過。下一步可以把同一支 bot 接上 Slack。

![架構圖：Jira 工單留言透過這次已實作的 Jira adapter 接到 helper；Slack 頻道與 Microsoft Teams、Google Chat、Discord、Telegram、WhatsApp 等其他平台，未來可以透過各自的 adapter 接到同一支 helper，共用同一份 handler、answer() 與兩個唯讀工具](./fig-13-future-integrations.webp)
<em>未來可以整合的架構。實線是這次已實作的 Jira，虛線是之後可以接上的 Slack 與其他平台，中間的程式不用重寫。</em>

除了 Slack，Chat SDK 也有 Microsoft Teams、Google Chat、Discord、Telegram、WhatsApp 等平台的 adapter，可以依團隊實際使用的工具來選擇。

因為 handler 與 `answer()` 都不認平台，接上 Slack 之後，同一份邏輯可以延伸出幾種用法：

- **在 Slack 問同一個問題**：PM 或客服不用打開 Jira，在團隊頻道 @helper 加上工單編號，就能問「這個修正上線了沒」，bot 用 `findIssue` 找到工單，再查部署紀錄回答。
- **讓提問留在原本的工作場所**：工程師在工單上問，業務與客服在 Slack 問，兩邊得到的是同一套資料與同一種回答方式，不用維護兩支 bot。
- **事件頻道裡的即時查詢**：線上事件處理時，大家都在 Slack 的事件頻道裡，直接問 bot 某張工單的修正目前在哪個環境，比切換視窗翻部署系統快。
- **換成團隊自己的問題**：`getDeployments` 可以換成任何內部系統的查詢，例如客戶合約狀態、發版排程、測試結果，工單與頻道上的問法都不用改。

另外，串流、受限留言、編輯留言觸發這三個 adapter 功能，這個範例也還沒有實測，之後有機會再補上。

如果想在自己的 Jira 站台導入這類 AI agent，或需要評估 service account 與權限方案的設定，可以與[新加坡商鈦坦科技聯繫](/contact/)。

## 參考資料

- Atlassian 發布文章：Jira adapter for Vercel Chat SDK（2026 年 12 月 24 日）
- `@atlassian/jira-chat-sdk-adapter` 1.0.0 的 README 與安全指南
- 這篇的範例程式：[github.com/leorepro/helper-bot](https://github.com/leorepro/helper-bot)

前四節關於 adapter 的說明，整理自 Atlassian 的發布文章與套件 1.0.0 的 README。截圖都是實際的 Jira Cloud 畫面，人名與方案名稱已遮蔽。程式碼節錄自範例 repo，拿掉了型別標註。
