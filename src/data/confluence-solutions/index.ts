// Confluence 範本與功能指南的頁面資料彙整。建置時檢查互相引用的 slug、圖片與影片都存在，找不到就讓建置失敗。
import type { ImageMetadata } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import type { CfTemplate, CfGuide, CfCategory, GuideGroup, GuideMedia } from './types';
import { cfTemplatesA } from './templates-a';
import { cfTemplatesB } from './templates-b';
import { guidesEssentials } from './guides-essentials';
import { guidesExtend } from './guides-extend';
import { products } from '../products';
import { templateBySlug as jiraTemplateBySlug } from '../jira-solutions';

export type { CfTemplate, CfGuide, CfCategory, GuideGroup, GuideMedia };

export const cfTemplates: CfTemplate[] = [...cfTemplatesA, ...cfTemplatesB];
export const guides: CfGuide[] = [...guidesEssentials, ...guidesExtend];

export const categories: { key: CfCategory; name: string; tone: string }[] = [
  { key: 'project', name: '專案與會議', tone: 'teamwork' },
  { key: 'strategy', name: '策略規劃', tone: 'strategy' },
  { key: 'product', name: '產品與軟體開發', tone: 'product' },
  { key: 'it', name: 'IT 服務', tone: 'service' },
  { key: 'marketing', name: '行銷', tone: 'software' },
  { key: 'hr', name: '人資與營運', tone: 'guard' },
];
export const categoryByKey = new Map(categories.map((c) => [c.key, c]));

export const guideGroups: { key: GuideGroup; name: string; en: string; text: string }[] = [
  { key: 'essentials', name: 'Confluence 基礎', en: 'Confluence essentials', text: '從找內容、建頁面、排版到多人協作、白板與資料庫，先掌握每天會用到的功能。' },
  { key: 'extend', name: '延伸應用與整合', en: 'Extend Confluence', text: '把 Confluence 和 Jira、Jira Service Management、Loom、聊天工具與外部資料串在一起。' },
];

export const cfTemplateBySlug = new Map(cfTemplates.map((t) => [t.slug, t]));
export const guideBySlug = new Map(guides.map((g) => [g.slug, g]));
const productKeys = new Set(products.map((p) => p.key));

// ── 圖片 ──
const images = import.meta.glob<{ default: ImageMetadata }>('../../assets/confluence-solutions/**/*.webp', { eager: true });
const img = (rel: string) => images[`../../assets/confluence-solutions/${rel}.webp`]?.default;
const videoDir = path.resolve(process.cwd(), 'public/confluence-media/guides');
const hasVideo = (file: string) => fs.existsSync(path.join(videoDir, `${file}.mp4`));

// ── 建置時檢查 ──
const problems: string[] = [];
const need = (ok: boolean, msg: string) => { if (!ok) problems.push(msg); };
for (const t of cfTemplates) {
  need(categoryByKey.has(t.category), `範本 ${t.slug}：分類「${t.category}」不存在`);
  need(!!img(`templates/${t.slug}`) && !!img(`templates/${t.slug}-card`), `範本 ${t.slug}：缺預覽圖`);
  t.related.forEach((s) => need(cfTemplateBySlug.has(s) && s !== t.slug, `範本 ${t.slug}：相關範本「${s}」不存在`));
  t.jira?.templates.forEach((s) => need(jiraTemplateBySlug.has(s), `範本 ${t.slug}：Jira 範本「${s}」不存在`));
}
for (const g of guides) {
  g.products.forEach((p) => need(productKeys.has(p), `指南 ${g.slug}：產品「${p}」不存在`));
  g.templates?.forEach((s) => need(cfTemplateBySlug.has(s), `指南 ${g.slug}：範本「${s}」不存在`));
  const ids = new Set<string>();
  g.sections.forEach((s) => {
    need(!ids.has(s.id), `指南 ${g.slug}：段落 id「${s.id}」重複`); ids.add(s.id);
    if (s.media?.type === 'image') need(!!img(`guides/${s.media.file}`), `指南 ${g.slug}：缺圖 ${s.media.file}`);
    if (s.media?.type === 'video') need(hasVideo(s.media.file), `指南 ${g.slug}：缺影片 ${s.media.file}`);
  });
}
if (problems.length) throw new Error(`Confluence 範本／指南資料有誤：\n${problems.join('\n')}`);

/** 範本預覽圖：card 為上方裁切版，full 為完整長圖 */
export const templateImage = (slug: string, kind: 'card' | 'full' = 'card'): ImageMetadata =>
  img(kind === 'card' ? `templates/${slug}-card` : `templates/${slug}`)!;
export const guideImage = (file: string): ImageMetadata => img(`guides/${file}`)!;
/** 指南的代表圖（第一張圖片；沒有圖就用第一支影片的封面） */
export const guideCover = (g: CfGuide): { image?: ImageMetadata; poster?: string; alt: string } | undefined => {
  const m = g.sections.find((s) => s.media)?.media;
  if (!m) return undefined;
  return m.type === 'image' ? { image: guideImage(m.file), alt: m.alt } : { poster: `confluence-media/guides/${m.file}.jpg`, alt: m.alt };
};

export const cfPaths = {
  templates: 'products/confluence/templates/',
  template: (s: string) => `products/confluence/templates/${s}/`,
  guides: 'products/confluence/guides/',
  guide: (s: string) => `products/confluence/guides/${s}/`,
};
