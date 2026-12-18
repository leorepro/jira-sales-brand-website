// AI 專區：導覽列的 AI 下拉選單與 /ai/ 總覽頁共用這份清單。
// 每一項直接連到對應的專題網站或站內頁（href 是站外、path 是站內）。
// feature: true 的項目在 /ai/ 總覽頁不放進卡片列，改用獨立的大區塊介紹（導覽選單照常列出）。
export type AiLink = { key: string; icon?: string; title: string; tagline: string; href?: string; path?: string; feature?: boolean };

export const aiLinks: AiLink[] = [
  { key: 'rovo', icon: 'rovo', title: 'Rovo', tagline: '懂你公司的 AI', href: 'https://rovo.tw/' },
  { key: 'teamwork-graph', title: 'Teamwork Graph', tagline: '在哪裡工作都有脈絡', href: 'https://twgcli.com/' },
  { key: 'amp', title: 'AMP', tagline: '人與 Agent 一起工作的方式', path: 'ai/amp/' },
  { key: 'trust', title: 'AI 安全與信任', tagline: 'Rovo 如何使用與保護資料', path: 'trust/' },
  { key: 'workshop', title: 'Rovo agent 工作坊', tagline: 'from zero to hero：帶團隊做出第一個 agent', path: 'ai/rovo-agent-workshop/', feature: true },
];
