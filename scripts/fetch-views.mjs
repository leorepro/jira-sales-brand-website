// 從 GA4 取每篇文章的累計瀏覽人數，換算成 1 到 5 的人氣星等後寫到 public/views.json，建置時由 src/data/util.ts 讀取。
// 星等：1–5 人一顆星，每多 5 人加一顆，21 人以上五顆星。檔案只存星等，不存實際人數。
// 需要環境變數 GA4_PROPERTY_ID（數字的資源編號）與 GA4_ACCESS_TOKEN（部署流程用 Workload Identity Federation 臨時換到的存取權杖，沒有長期金鑰）。
// 兩者缺一（本機、PR 檢查、fork）時寫出空物件，頁面就不顯示星等。
// 有權杖但 GA4 取不到時，改用線上現有的 views.json，避免數字整批消失；兩邊都失敗才讓這次執行失敗。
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

// 同一篇文章可能有「有無結尾斜線」「index.html」幾種路徑，統一成 /分類/slug/
const normalize = (p) => {
  let s = p.split('?')[0].split('#')[0].replace(/index\.html$/, '');
  if (!s.endsWith('/')) s += '/';
  return s;
};

async function fetchViews(property, access) {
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
const access = process.env.GA4_ACCESS_TOKEN;
if (!property) {
  console.log('沒有設定 GA4_PROPERTY_ID，略過人氣星等。');
  save({});
} else {
  try {
    if (!access) throw new Error('沒有取得存取權杖');
    save(await fetchViews(property, access));
  } catch (err) {
    console.warn(`GA4 擷取失敗：${err.message}，改用線上現有的星等。`);
    const res = await fetch(LIVE).catch(() => null);
    if (!res?.ok) { console.error('線上也沒有可用的 views.json。'); process.exit(1); }
    save(await res.json());
  }
}
