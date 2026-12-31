/** 從文章 Markdown 內文取出「常見問題」的問答，供 FAQPage 結構化資料使用。 */
export interface FaqItem { q: string; a: string }

const FAQ_HEADING = /^(#{2,4})\s+.*(常見問題|常見問答|FAQ)/;

/** 把 Markdown／HTML 轉成純文字 */
function plain(s: string): string {
  return s
    // 行內程式碼裡的 <KEY> 這類字樣不是 HTML 標籤，先保護起來
    .replace(/`([^`]*)`/g, (_, c: string) => c.replace(/</g, '\u0001').replace(/>/g, '\u0002'))
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^\s*[-*]\s+/gm, '')
    .replace(/\*\*|__|`/g, '')
    .replace(/\\([\[\]_*])/g, '$1')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\u0001/g, '<').replace(/\u0002/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

const cleanQ = (s: string) => plain(s).replace(/^(❓\s*)?(Q\s*\d*\s*[.:：｜|、]?\s*|[一二三四五六七八九十]+、\s*)?/, '').trim();
const cleanA = (s: string) => plain(s).replace(/^(➡️|✏️|A\s*[:：])\s*/, '').trim();

/** 取第一個段落，以及緊接在後的條列 */
function firstBlock(lines: string[]): string {
  const out: string[] = [];
  let i = 0;
  while (i < lines.length && !lines[i].trim()) i++;
  while (i < lines.length && lines[i].trim()) out.push(lines[i++]);
  while (i < lines.length && !lines[i].trim()) i++;
  if (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
    while (i < lines.length && lines[i].trim()) out.push(lines[i++]);
  }
  return out.join('\n');
}

export function extractFaq(body: string | undefined): FaqItem[] {
  if (!body) return [];
  const lines = body.split('\n');
  const start = lines.findIndex((l) => FAQ_HEADING.test(l));
  if (start < 0) return [];
  const level = lines[start].match(FAQ_HEADING)![1].length;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const h = lines[i].match(/^(#{1,6})\s/);
    if ((h && h[1].length <= level) || /^---\s*$/.test(lines[i])) { end = i; break; }
  }
  const sec = lines.slice(start + 1, end);
  const text = sec.join('\n');
  const items: FaqItem[] = [];

  // 寫法一：收合區塊 <details><summary>問題</summary>答案</details>
  for (const m of text.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)) {
    items.push({ q: cleanQ(m[1]), a: cleanA(m[2]) });
  }
  // 寫法二：每個問題是一個小標題
  if (!items.length) {
    sec.forEach((l, i) => {
      if (/^#{3,6}\s/.test(l)) items.push({ q: cleanQ(l.replace(/^#+\s+/, '')), a: cleanA(firstBlock(sec.slice(i + 1))) });
    });
  }
  // 寫法三：粗體問題，答案接在同一段
  if (!items.length) {
    sec.forEach((l, i) => {
      const m = l.match(/^\s*(?:<strong>|\*\*)\s*(Q[\s\S]*?)(?:<\/strong>|\*\*)(.*)$/);
      if (m) items.push({ q: cleanQ(m[1]), a: cleanA(firstBlock([m[2], ...sec.slice(i + 1)])) });
    });
  }
  // 寫法四：編號清單，第一行是問題，縮排的下一行是答案
  if (!items.length) {
    sec.forEach((l, i) => {
      const m = l.match(/^\d+\.\s+(.*)$/);
      if (!m) return;
      const ans: string[] = [];
      for (let j = i + 1; j < sec.length && /^\s{2,}\S/.test(sec[j]); j++) ans.push(sec[j]);
      items.push({ q: cleanQ(m[1]), a: cleanA(ans.join('\n')) });
    });
  }
  const valid = items.filter((x) => x.q && x.a);
  return valid.length >= 2 ? valid : [];
}

export function faqSchema(items: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
