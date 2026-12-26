// 從 GA4 取每篇文章的累計瀏覽人數，換算成 1 到 5 的人氣星等後寫到 public/views.json，建置時由 src/data/util.ts 讀取。
// 星等：1–5 人一顆星，每多 5 人加一顆，21 人以上五顆星。檔案只存星等，不存實際人數。
// 需要環境變數 GA4_PROPERTY_ID（數字的資源編號）與 GA4_SA_KEY（服務帳號的 JSON 金鑰內容）。
// 沒有金鑰（本機、PR 檢查、fork）時寫出空物件，頁面就不顯示人數。
// 有金鑰但 GA4 取不到時，改用線上現有的 views.json，避免數字整批消失；兩邊都失敗才讓這次執行失敗。
import { createSign } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';

const OUT = 'public/views.json';
const LIVE = 'https://jira.titansoft.com.tw/views.json';
const SECTIONS = /^\/(blog|cases|news|press)\/[^/]+\/$/;
const START = '2020-01-01';

const save = (map) => {
  mkdirSync('public', { recursive: true });
  writeFileSync(OUT, JSON.stringify(map));
  console.log(`views.json：${Object.keys(map).length} 篇`);
};

const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');

async function token(key) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'RS256', typ: 'JWT' });
  const claim = b64({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 600 });
  const sig = createSign('RSA-SHA256').update(`${head}.${claim}`).sign(key.private_key).toString('base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claim}.${sig}` }),
  });
  if (!res.ok) throw new Error(`取得存取權杖失敗（${res.status}）`);
  return (await res.json()).access_token;
}

// 同一篇文章可能有「有無結尾斜線」「index.html」幾種路徑，統一成 /分類/slug/
const normalize = (p) => {
  let s = p.split('?')[0].split('#')[0].replace(/index\.html$/, '');
  if (!s.endsWith('/')) s += '/';
  return s;
};

async function fetchViews(property, key) {
  const access = await token(key);
  const map = {};
  const limit = 10000;
  for (let offset = 0; ; offset += limit) {
    const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${property}:runReport`, {
      method: 'POST',
      headers: { authorization: `Bearer ${access}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        dateRanges: [{ startDate: START, endDate: 'today' }],
        dimensions: [{ name: 'pagePath' }],
        metrics: [{ name: 'totalUsers' }],
        limit, offset,
      }),
    });
    if (!res.ok) throw new Error(`GA4 回應 ${res.status}`);
    const data = await res.json();
    for (const row of data.rows ?? []) {
      const path = normalize(row.dimensionValues[0].value);
      if (!SECTIONS.test(path)) continue;
      // 人數不能跨路徑相加（同一人會重複計算），取各種寫法中最大的一個
      map[path] = Math.max(map[path] ?? 0, Number(row.metricValues[0].value));
    }
    if (offset + limit >= (data.rowCount ?? 0)) break;
  }
  const stars = {};
  for (const [path, n] of Object.entries(map)) if (n > 0) stars[path] = Math.min(5, Math.ceil(n / 5));
  return stars;
}

const property = process.env.GA4_PROPERTY_ID;
const rawKey = process.env.GA4_SA_KEY;
if (!property || !rawKey) {
  console.log('沒有設定 GA4_PROPERTY_ID 或 GA4_SA_KEY，略過瀏覽人數。');
  save({});
} else {
  try {
    save(await fetchViews(property, JSON.parse(rawKey)));
  } catch (err) {
    console.warn(`GA4 擷取失敗：${err.message}，改用線上現有的數字。`);
    const res = await fetch(LIVE).catch(() => null);
    if (!res?.ok) { console.error('線上也沒有可用的 views.json。'); process.exit(1); }
    save(await res.json());
  }
}
