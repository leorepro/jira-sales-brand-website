// Jira 依團隊／範本／產業的頁面資料彙整。建置時會檢查互相引用的 slug 都存在，找不到就讓建置失敗。
import type { ImageMetadata } from 'astro';
import type { JiraTemplate, JiraTeam, JiraIndustry, TeamKey } from './types';
import { templatesA } from './templates-a';
import { templatesB } from './templates-b';
import { teams as teamList } from './teams';
import { industries as industryList } from './industries';
import { media } from './media';
import { products } from '../products';

export type { JiraTemplate, JiraTeam, JiraIndustry, TeamKey };

export const teamOrder: TeamKey[] = ['software', 'marketing', 'design', 'operations', 'it'];
export const teams: JiraTeam[] = [...teamList].sort((a, b) => teamOrder.indexOf(a.key) - teamOrder.indexOf(b.key));
export const templates: JiraTemplate[] = [...templatesA, ...templatesB];
export const industries: JiraIndustry[] = industryList;

/** 每個團隊的色調（沿用網站產品色系） */
export const teamTone: Record<TeamKey, string> = {
  software: 'software', marketing: 'strategy', design: 'product', operations: 'teamwork', it: 'service',
};

export const templateBySlug = new Map(templates.map((t) => [t.slug, t]));
export const teamByKey = new Map(teams.map((t) => [t.key, t]));
export const industryByKey = new Map(industries.map((i) => [i.key, i]));
const productKeys = new Set(products.map((p) => p.key));

// ── 建置時檢查 ──
const problems: string[] = [];
const need = (ok: boolean, msg: string) => { if (!ok) problems.push(msg); };
const images = import.meta.glob<{ default: ImageMetadata }>('../../assets/jira-solutions/*.webp', { eager: true });
const file = (key: string) => media[key] ? images[`../../assets/jira-solutions/${media[key]}`]?.default : undefined;

for (const t of templates) {
  need(teamByKey.has(t.team), `範本 ${t.slug}：team「${t.team}」不存在`);
  need(!!file(`templates/${t.slug}-hero`), `範本 ${t.slug}：缺主圖`);
  t.features.forEach((f) => need(!!file(`templates/${t.slug}-${f.img}`), `範本 ${t.slug}：缺功能圖 ${f.img}`));
  t.related.forEach((s) => need(templateBySlug.has(s) && s !== t.slug, `範本 ${t.slug}：相關範本「${s}」不存在`));
}
for (const t of teams) {
  t.templates.forEach((s) => need(templateBySlug.has(s), `團隊 ${t.key}：範本「${s}」不存在`));
  t.scenarios.forEach((s) => need(!s.template || templateBySlug.has(s.template), `團隊 ${t.key}：情境範本「${s.template}」不存在`));
  t.flow.forEach((f) => need(!!file(`teams/${t.key}-${f.img}`), `團隊 ${t.key}：缺圖 ${f.img}`));
  need(!!file(`teams/${t.key}-hero`), `團隊 ${t.key}：缺主圖`);
  t.products.forEach((p) => need(productKeys.has(p), `團隊 ${t.key}：產品「${p}」不存在`));
}
for (const i of industries) {
  i.templates.forEach((s) => need(templateBySlug.has(s), `產業 ${i.key}：範本「${s}」不存在`));
  i.teams.forEach((k) => need(teamByKey.has(k), `產業 ${i.key}：團隊「${k}」不存在`));
  i.scenarios.forEach((s) => {
    need(teamByKey.has(s.team), `產業 ${i.key}：情境團隊「${s.team}」不存在`);
    need(!s.template || templateBySlug.has(s.template), `產業 ${i.key}：情境範本「${s.template}」不存在`);
  });
  need(templateBySlug.has(i.heroTemplate), `產業 ${i.key}：heroTemplate「${i.heroTemplate}」不存在`);
  i.products.forEach((p) => need(productKeys.has(p), `產業 ${i.key}：產品「${p}」不存在`));
}
if (problems.length) throw new Error(`Jira 解決方案資料有誤：\n${problems.join('\n')}`);

/** 取得圖片（key 例：templates/scrum-hero、teams/it-plan） */
export function solutionImage(key: string): ImageMetadata {
  const img = file(key);
  if (!img) throw new Error(`找不到圖片 ${key}`);
  return img;
}

/** 深色畫面的截圖（版面改用深色底框） */
export const darkImages = new Set([
  'teams/software-hero', 'teams/software-plan', 'teams/software-orchestrate', 'teams/software-review', 'teams/software-scale',
  'templates/event-planning-hero', 'templates/event-planning-1', 'templates/product-backlog-template-3', 'templates/product-backlog-template-4',
]);

export const paths = {
  team: (k: string) => `products/jira/teams/${k}/`,
  template: (s: string) => `products/jira/templates/${s}/`,
  templates: 'products/jira/templates/',
  industry: (k: string) => `products/jira/industries/${k}/`,
};
