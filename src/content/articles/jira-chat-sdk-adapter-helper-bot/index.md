---
title: "Jira adapter 實戰：用 Vercel Chat SDK 做一支 Jira 與 Slack 共用的 bot"
seoTitle: "Jira adapter 實戰：Vercel Chat SDK 做 Jira 與 Slack 共用的 bot"
description: "Atlassian 發布了給 Vercel Chat SDK 用的官方 Jira adapter，團隊可以自己建立一支 Slack 與 Jira 共用的 AI agent。這篇實戰文章用一支已經在真實 Jira 站台與 Slack 頻道回話的 bot 當範例，說明 adapter 怎麼運作、程式怎麼寫、Jira 與 Slack 兩邊怎麼設定，以及導入時可能遇到的三個問題，最後談還可以整合的其他平台。"
category: blog
cover: ./cover.webp
date: 2026-12-30
tags: ["Jira", "AI Agent", "Chat SDK", "Jira 管理員"]
author: "Leo Chiang"
---

2026 年 12 月 24 日，Atlassian 發布了給 Vercel Chat SDK 用的官方 Jira adapter。有了它，團隊可以自己建立一支支援多個平台的 AI agent：同一份程式，掛上不同平台的 adapter，就能同時在 Slack 頻道與 Jira 工單留言裡被 @ 到並回答，不用每個平台各寫一支。

這是一篇實戰文章。前半介紹這個 adapter 是什麼、怎麼運作；後半用一支實際做出來的 bot 當範例，它已經在真實的 Jira 站台與 Slack 頻道回話，兩邊跑的是同一份程式。文章把程式、設定與畫面都攤開來看，最後談還可以整合的其他平台。

- **套件**：`@atlassian/jira-chat-sdk-adapter` 1.0.0，MIT 授權、開源
- **範例**：helper，在 Jira 工單留言或 Slack 頻道 @ 它，它回答「這個修正上線了沒」
- **實測日期**：2026 年 12 月 30 日

<div class="toc"><p class="toc__title">目錄</p><ol>
<li><a href="#這是什麼一套-api多一個平台">這是什麼：一套 API，多一個平台</a></li>
<li><a href="#怎麼運作jira-怎麼對應到-chat-sdk">怎麼運作：Jira 怎麼對應到 Chat SDK</a></li>
<li><a href="#100-的功能以及這個範例用到了哪些">1.0.0 的功能，以及這個範例用到了哪些</a></li>
<li><a href="#安全設計adapter-預設不信任進來的東西">安全設計：adapter 預設不信任進來的東西</a></li>
<li><a href="#實作範例helper-回答這個修正上線了沒">實作範例：helper 回答「這個修正上線了沒」</a></li>
<li><a href="#設定jira-這一側要做的三件事">設定：Jira 這一側要做的三件事</a></li>
<li><a href="#實測在-jira-工單上向-bot-提問">實測：在 Jira 工單上向 bot 提問</a></li>
<li><a href="#接上-slack同一份程式在頻道裡也回答">接上 Slack：同一份程式，在頻道裡也回答</a></li>
<li><a href="#導入時可能遇到的三個問題">導入時可能遇到的三個問題</a></li>
<li><a href="#延伸應用兩邊一起用以及還能整合的平台">延伸應用：兩邊一起用，以及還能整合的平台</a></li>
<li><a href="#總結">總結</a></li>
<li><a href="#參考資料">參考資料</a></li>
</ol></div>

## 這是什麼：一套 API，多一個平台

Vercel 的 Chat SDK 做的事情是：你寫一次「被 @ 的時候要做什麼」，它幫你接到各個聊天平台。每個平台由一個 adapter 負責，adapter 處理那個平台特有的事，像是驗證 webhook、解析訊息格式、把回覆送回去。

Chat SDK 原本就有 Slack 等聊天平台的 adapter，這次 Atlassian 發布的是 Jira 的 adapter，讓 Jira 也成為 bot 可以回話的平台之一。套件叫 `@atlassian/jira-chat-sdk-adapter`，由 Atlassian 自己開發與維護，MIT 授權。Atlassian 在發布文章裡提到，它是從社群作者 Kyle Kincer 的 `chat-adapter-jira` 出發做成的。

![概念圖：Slack 頻道與 Jira 工單留言各自透過 adapter 接到同一份 handler，再接到你的邏輯；Slack adapter 與 Jira adapter 這次都實作了](./fig-08-one-agent-multi-platform.webp)
<em>一支 agent、多個平台。這次 Jira 與 Slack 兩邊都接上了，共用同一份 handler。</em>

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

範例選了一個每個開發團隊都被問過的問題。PM、客服、QA 想知道某個修正上到哪個環境了，通常的做法是去問工程師，或自己翻部署系統。這裡改成直接問 bot。

問的人不會都在同一個地方。工程師與 QA 本來就開著工單，在留言裡問最順；PM、客服與業務多半在 Slack 頻道裡，不一定記得工單編號。所以這支 bot 兩邊都接：在 Jira 工單 @ 它，或在 Slack 頻道 @ 它，得到的是同一套資料、同一種回答。

它適合當範例的原因是：答案不在 Jira 裡。部署紀錄在 CI/CD 系統，bot 得去另一個地方查，再回到工單上回答。這正是把 agent 放進 Jira 之後多出來的能力。

| 項目 | 用了什麼 |
| --- | --- |
| 框架與部署 | Next.js（App Router），部署在 Vercel |
| 訊息 | Chat SDK（`chat`）＋ Jira adapter ＋ Slack adapter |
| 狀態 | Redis，用來記住訂閱了哪些工單、哪些事件處理過了 |
| 模型 | AI SDK 呼叫 OpenAI 的模型，換模型只改一個環境變數 |
| 工具 | 兩個，都只能讀：`findIssue` 找工單、`getDeployments` 查部署紀錄 |
| 部署紀錄 | 示範用的假資料，代表「Jira 以外的內部系統」 |

![架構圖：Jira 工單留言與 Slack 頻道的訊息各自進到部署在 Vercel 的 Next.js 服務的 Webhook 路由，經過 Chat SDK 與兩個 adapter、answer()，answer() 使用兩個唯讀工具查部署紀錄，狀態存在 Redis，回答再貼回原本發問的工單或頻道](./fig-09-helper-architecture.webp)
<em>helper 的組成。黑框內是部署在 Vercel 上的 Next.js 服務，也就是自己寫的部分；Jira 與 Slack 各有一條路由，之後走的是同一條路。</em>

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

和 Jira 有關的只有 `createJiraAdapter()` 那一行。它不帶參數，自己去讀 `JIRA_SITE`、`JIRA_EMAIL`、`JIRA_API_TOKEN`、`JIRA_WEBHOOK_SECRET`。Slack 也一樣只有 `createSlackAdapter()` 一行。兩個 handler 不認平台，Jira 與 Slack 用的是同一份。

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

### 路由：先回應平台，再慢慢處理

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

`handleWebhook` 裡面呼叫的是 `bot.webhooks.jira(request, { waitUntil })`。模型回答要幾秒鐘，所以把後續工作交給 `after()`，路由本身立刻回應。Slack 的路由是另一個檔案，內容只差在把 `"jira"` 換成 `"slack"`。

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

![流程圖：第一次發問要 @ bot，觸發 onNewMention 並訂閱這個對話串後回答；之後追問不用再 @，新訊息進到 onSubscribedMessage，先判斷是不是在問 bot，是就回答，不是就不回](./fig-10-mention-and-follow-up.webp)
<em>第一次發問與之後追問，走的是兩個不同的 handler。Jira 的對話串是一張工單，Slack 的對話串是一個討論串，流程相同。</em>

接著不加 @，直接追問。因為第一次被 @ 時呼叫了 `thread.subscribe()`，這則留言會進到 `onSubscribedMessage`。約 5 秒後它回了，而且知道問的是同一張工單。

![Jira 工單留言，新的在上：最下面是 helper 對追問的回覆「明天 10:00」並附上「狀態：scheduled」；中間是使用者再問一次「正式環境預計什麼時候？」；最上面是 helper 回覆「明天 10:00」](./fig-04-follow-up.webp)
<em>從下往上讀。最下面是第一次追問的回答，結尾多了一行英文的「狀態：scheduled」；調整提示詞後再問一次，得到最上面那則。</em>

追問這條路有一個要自己處理的地方：訂閱之後，工單上所有人的留言都會送到 bot。同事之間的對話不該每句都被 bot 插話，所以範例在追問時多給模型一條規則，訊息明顯不是在問它就輸出一個固定字串，程式看到就不回。

## 接上 Slack：同一份程式，在頻道裡也回答

Jira 這邊跑通之後，再把同一支 bot 接上 Slack。處理訊息的程式一行都不用改，要做的只有 Slack 這一側的設定，加上兩個環境變數。

### Slack 這一側要做的三件事

1. **建立 Slack app 並安裝到 workspace**：在 Slack 的 app 管理頁用 manifest 建立。安裝需要 workspace 允許你安裝 app，或由管理員核准。
2. **設定權限與事件**：bot 需要的權限與要訂閱的事件如下表。Event Subscriptions 的 Request URL 填 `https://你的網址/api/webhooks/slack`。
3. **把 bot 加進要服務的頻道**：bot 只收得到它所在頻道的訊息。

| 項目 | 內容 |
| --- | --- |
| Bot scopes | `app_mentions:read`、`chat:write`、`channels:history`、`channels:read`、`users:read` |
| 訂閱的事件 | `app_mention`、`message.channels` |

環境變數多兩個：

- `SLACK_BOT_TOKEN`：安裝 app 之後取得的 bot token。
- `SLACK_SIGNING_SECRET`：app 的 Signing Secret，adapter 用它驗證每個請求。

範例的 `buildAdapters()` 是「哪一邊的金鑰設好了就掛哪一邊」，所以這兩個環境變數設好、重新部署之後，Slack adapter 就會啟用，Jira 那一邊不受影響。

### 實測：在 Slack 頻道向 bot 提問

以下是在真實 Slack workspace 的示範頻道實測的畫面。這次問的人沒有給工單編號，只說「行動支付那個 bug」。bot 在 15 秒內回覆，自己找到對應的工單，沒有反問是哪一張。

![Slack 討論串：使用者在頻道 @helper 問「行動支付那個 bug 上線了沒？」，helper 回覆「還沒正式上線；只有測試環境已部署，正式環境已排程在明天 10:00」，並列出工單、測試環境與正式環境的版本與時間、工單連結；使用者不加 @ 追問「正式環境預計什麼時候？」，helper 回覆「明天 10:00 上正式環境」](./fig-14-slack-thread.webp)
<em>Slack 的討論串，舊的在上。第二個問題沒有 @，bot 一樣回了。</em>

把兩邊的過程放在一起看。第一段是在 Jira 工單上問，第二段是在 Slack 頻道裡問：

![時序圖分成兩段。第一段在 Jira 工單上問：提問的人在工單留言 @helper，Jira 用 WebHook 把留言事件連同工單資料送到 helper，helper 驗過簽章先回應並訂閱這張工單，把問題與所在工單交給 answer()，answer() 用工單編號查部署紀錄，寫好回答後由 helper 用 thread.post() 貼成工單留言。第二段在 Slack 頻道裡問：Slack 把 app_mention 事件送到 helper，helper 驗過簽章先回應並訂閱討論串，answer() 先用 findIssue 以關鍵字向 Jira 找工單，再用工單編號查部署紀錄，寫好回答與工單連結後由 helper 用 thread.post() 貼回 Slack 討論串](./fig-15-slack-sequence.webp)
<em>上半是在 Jira 工單上問的 10 個步驟，下半是在 Slack 頻道裡問的 12 個步驟。中間灰色區塊是兩邊共用的程式；Slack 多出來的是第 6、7 步，先回 Jira 找工單。</em>

在 Slack 問和在 Jira 問，bot 的回答方式有兩個地方不一樣：

![對照圖：在 Jira 工單上問時，bot 已經知道是哪一張工單，直接查部署紀錄後回答成一則工單留言；在 Slack 頻道裡問時，bot 多一步先用關鍵字找工單，再查部署紀錄，回答時多附上工單連結](./fig-16-jira-vs-slack.webp)
<em>上面是在 Jira 問，下面是在 Slack 問。橘色的兩格是 Slack 多出來的部分。</em>

- **它要先找到是哪一張工單**：在 Jira 上，問題就留在工單裡，bot 一開始就知道是哪一張。在 Slack 頻道裡沒有這個線索，所以它先用「行動支付」這個關鍵字搜尋工單，找到之後再去查部署紀錄。
- **回答最後會附上工單連結**：人在 Slack 時看不到工單，附上連結可以直接點回 Jira。在工單上回答時就不需要。

這兩件事都不用為 Slack 另外寫程式，是同一支 bot 依照發問的地方自己調整的。追問的方式也和 Jira 相同：第一次要 @ 它，之後在同一個討論串直接問就可以。

### 接 Slack 時要留意的地方

- **剛部署完第一次驗證可能逾時**：serverless 服務冷啟動需要時間，可以先對路由送一次請求，再回 Slack 按 Retry。
- **用空請求確認 adapter 的狀態**：對 `/api/webhooks/slack` 送一個空的 POST。在這個範例裡，回 503 代表 adapter 沒有掛上（缺環境變數），回 401 代表已經啟動，只是拒絕沒有簽章的請求。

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

### 三、同一件事，bot 有時說中文、有時直接貼英文代號

bot 查到的資料，在系統裡多半是用英文代號記錄的。以這個範例的部署紀錄來說，環境記成 `staging`、`production`，狀態記成 `deployed`、`scheduled`、`rolled_back`。

模型把這些資料寫成回答時，用字並不固定：有時會自己翻成中文的「排程中」，有時卻把英文原樣貼出來，變成「狀態：scheduled」，前面在 Jira 追問的截圖就是一個例子。問的人如果是 PM 或客服，不一定看得懂這些代號，同一個狀態每次說法不同也容易誤會。

只在提示詞寫「用中文回答」並不夠，要把每個代號該說成什麼逐一寫明。這個範例最後寫進提示詞的對照如下：

![對照圖：環境名稱 staging 說成測試環境、production 說成正式環境；狀態值 deployed 說成已部署、scheduled 說成已排程、rolled_back 說成已退版；時間說成今天 15:02、明天 10:00 並一律用台北時間。下方是調整前後的回答：只寫用中文回答時出現「狀態：scheduled」，逐一寫明對照之後回答「正式環境：v2.4.1，明天 10:00，已排程」](./fig-17-status-wording.webp)
<em>上排是寫進提示詞的三類對照，下排是調整前後 bot 實際的回答。</em>

寫對照時有幾件事要留意：

- **每一個值都要列出來**：只舉一兩個例子，沒列到的值仍可能被原樣貼出。這個範例的三個狀態值都各自指定了中文。
- **明確寫「回答裡不要出現英文代號」**：只給對照，模型有時會中英並列，例如「已排程（scheduled）」。
- **同一個意思只用一種說法**：「已排程」和「排程中」混用，讀的人會以為是兩種狀態。
- **時間也要規定講法**：指定時區，並說成「今天 15:02」「明天 10:00」，比完整的日期時間好讀。
- **版本號這類識別碼保留原樣**：像 `v2.4.1`，讀的人要拿去比對，不需要翻譯。

同樣的做法也適用在其他常見的代號，例如 Jira 的工單狀態（In Progress、Done）、優先度（Highest、Low）、內部服務的英文名稱。團隊平常怎麼稱呼，就在提示詞裡寫成那個說法。

這個範例補上規則之後，在 Slack 的兩則回答都把狀態說成「已部署」「已排程」。調整之後也建議多問幾種問法，確認回答的用語穩定。

## 延伸應用：兩邊一起用，以及還能整合的平台

Jira 與 Slack 都接通之後，同一支 bot 可以這樣用：

- **讓提問留在原本的工作場所**：工程師與 QA 在工單上問，PM、客服與業務在 Slack 問，兩邊得到的是同一套資料與同一種回答方式，不用維護兩支 bot。
- **不記得工單編號也能問**：在 Slack 用關鍵字描述問題，bot 會先找到工單再回答，並附上工單連結。
- **事件頻道裡的即時查詢**：線上事件處理時，大家都在 Slack 的事件頻道裡，直接問 bot 某個修正目前在哪個環境，比切換視窗翻部署系統快。
- **換成團隊自己的問題**：`getDeployments` 可以換成任何內部系統的查詢，例如客戶合約狀態、發版排程、測試結果，工單與頻道上的問法都不用改。

![架構圖：Jira 工單留言與 Slack 頻道分別透過這次已實作的 Jira adapter 與 Slack adapter 接到 helper；Microsoft Teams、Google Chat、Discord、Telegram、WhatsApp 等其他平台，未來可以透過各自的 adapter 接到同一支 helper，共用同一份 handler、answer() 與兩個唯讀工具](./fig-13-future-integrations.webp)
<em>實線是這次已實作的 Jira 與 Slack，虛線是之後可以接上的其他平台，中間的程式不用重寫。</em>

除了 Jira 與 Slack，Chat SDK 也有 Microsoft Teams、Google Chat、Discord、Telegram、WhatsApp 等平台的 adapter，可以依團隊實際使用的工具來選擇。做法和這次接 Slack 相同：多掛一個 adapter、多一條路由，handler 與 `answer()` 不用動。

### 不放在 Vercel，也可以架在自己的伺服器

這個範例部署在 Vercel，是因為推上去就有 HTTPS 網址，設定最少。開發與測試階段可以先用 Vercel 的免費方案，把 bot 做出來、在示範專案與測試頻道裡確認效果。

Chat SDK 與 adapter 本身只是 npm 套件，沒有綁定 Vercel 平台。等做法確定、要放進正式環境時，如果公司規定資料與金鑰要留在自己的環境，可以改放在自己的雲端伺服器。需要準備的有四樣：

- **對外的 HTTPS 網址**：Jira 的 WebHook 與 Slack 的 Request URL 都要能從外部連進來，所以要有網域、憑證，防火牆也要放行。
- **Node.js 執行環境**：範例是 Next.js，可以用 `next build` 加 `next start` 執行，或包成容器。
- **Redis**：用來記住訂閱了哪些工單與討論串，自己架或用代管服務都可以。
- **環境變數**：Jira 的四個、Slack 的兩個與模型的金鑰，改放在自己的主機或密鑰管理服務。

要留意的是路由裡的 `after()`：它讓路由先回應平台，再在背景把回答做完。自架的 Next.js 伺服器支援這個寫法；如果改用其他框架，要自己確保回應送出之後，背景工作會執行完。

另外，串流、受限留言、編輯留言觸發這三個 adapter 功能，這個範例還沒有實測，之後有機會再補上。

## 總結

這次實作可以整理成幾個重點：

- **一支 bot，兩個平台**：同一份 handler 與同一個 `answer()`，掛上 Jira adapter 與 Slack adapter 之後，在工單留言或 Slack 頻道 @ 它都會回答，資料與答案相同。
- **多接一個平台的成本很低**：接 Slack 只多了一個 adapter、一條路由和兩個環境變數，回答的邏輯沒有改。
- **安全檢查由 adapter 負責**：驗簽章、以 bot 身分重讀留言、檢查 bot 的權限都內建在套件裡；要自己留意的是 bot 帳號的權限範圍，以及給 agent 的工具越少越好。
- **導入時先檢查三件事**：bot 帳號是否因為別的專案而帶有管理權限、WebHook 有沒有勾選事件、提示詞有沒有把英文代號對應的中文寫清楚。
- **之後還能再擴充**：其他聊天平台用同樣的方式接上，工具也可以換成團隊自己的內部系統。

如果想在自己的 Jira 站台導入這類 AI agent，或需要評估 service account 與權限方案的設定，可以與[新加坡商鈦坦科技聯繫](/contact/)。

## 參考資料

想進一步了解這個 adapter，可以參考 Atlassian 的兩份資料：

- Atlassian 發布文章：<a href="https://www.atlassian.com/blog/jira/chat-sdk-adapter" target="_blank" rel="noopener">Jira adapter for Vercel Chat SDK</a>（2026 年 12 月 24 日）
- 套件的 README 與安全指南：<a href="https://github.com/atlassian/jira-chat-sdk-adapter" target="_blank" rel="noopener">@atlassian/jira-chat-sdk-adapter</a>（1.0.0）
