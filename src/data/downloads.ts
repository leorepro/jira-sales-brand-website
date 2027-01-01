// 需要先填表才能下載的資料清單。
// name：帶進 JSM 索取表單「想索取的資料」欄位的名稱，也會出現在工單標題（例如「【Jira Premium 實戰課簡報下載】公司名稱」）。
// key：這份資料自己的下載頁 /download-center/<key>/。files：那一頁上的檔案，放在 public/downloads/。
// 新增資料：在這裡加一筆，再到該資料的頁面放一顆用 downloadForm(name) 當連結、帶 data-download-form={name} 的按鈕即可。
export interface DownloadFile { label: string; href: string; size: string }
export interface DownloadItem { key: string; name: string; title: string; chip: string; accent: string; meta: string; page: string; files: DownloadFile[] }

export const downloads: DownloadItem[] = [
  {
    key: 'sales-kit', name: '服務方案簡介', title: 'Atlassian × 鈦坦科技 服務方案簡介', chip: '銷售資料', accent: 'blue', meta: '34 頁', page: 'sales-kit/',
    files: [
      { label: 'PDF', href: '/downloads/atlassian-titansoft-sales-kit.pdf', size: '約 17 MB' },
      { label: 'PowerPoint', href: '/downloads/atlassian-titansoft-sales-kit.pptx', size: '約 18 MB' },
    ],
  },
  { key: 'rovo-agent-workshop', name: 'Rovo agent 工作坊簡報', title: 'Rovo agent 工作坊：from zero to hero', chip: 'AI', accent: 'purple', meta: '78 頁', page: 'ai/rovo-agent-workshop/', files: [{ label: 'PDF', href: '/downloads/rovo-agent-workshop-slides.pdf', size: '約 8 MB' }] },
  { key: 'jira-best-practices', name: 'Jira Best Practices 實戰課簡報', title: 'Jira Best Practices 2 小時實戰課', chip: 'Jira', accent: 'blue', meta: '91 頁', page: 'products/jira/training/', files: [{ label: 'PDF', href: '/downloads/jira-best-practices-slides.pdf', size: '約 8 MB' }, { label: 'PPT（可編輯）', href: '/downloads/jira-best-practices-slides.pptx', size: '約 3 MB' }] },
  { key: 'jira-premium', name: 'Jira Premium 實戰課簡報', title: 'Jira Premium 2 小時實戰課', chip: 'Jira Premium', accent: 'orange', meta: '74 頁', page: 'products/jira/premium-training/', files: [{ label: 'PDF', href: '/downloads/jira-premium-slides.pdf', size: '約 4 MB' }] },
  { key: 'confluence-best-practices', name: 'Confluence Best Practices 實戰課簡報', title: 'Confluence Best Practices 2 小時實戰課', chip: 'Confluence', accent: 'lime', meta: '90 頁', page: 'products/confluence/training/', files: [{ label: 'PDF', href: '/downloads/confluence-best-practices-slides.pdf', size: '約 3 MB' }] },
  { key: 'jira-confluence', name: 'Jira × Confluence 實戰課簡報', title: 'Jira × Confluence 搭配使用 2 小時實戰課', chip: 'Jira × Confluence', accent: 'magenta', meta: '83 頁', page: 'products/jira/confluence-training/', files: [{ label: 'PDF', href: '/downloads/jira-confluence-slides.pdf', size: '約 4 MB' }] },
  { key: 'system-of-work', name: 'System of Work 簡介簡報', title: 'Atlassian System of Work 簡介簡報', chip: '協作方法論', accent: 'teal', meta: '15 頁', page: 'blog/atlassian-system-of-work/', files: [{ label: 'PDF', href: '/downloads/atlassian-system-of-work-slides.pdf', size: '約 5 MB' }] },
  { key: 'automation-steps-guide', name: 'Automation 步數計費管理員指南', title: 'Atlassian Automation 步數計費管理員指南', chip: '白皮書', accent: 'orange', meta: '15 頁', page: 'blog/automation-step-billing/', files: [{ label: 'PDF', href: '/downloads/atlassian-automation-steps-admin-guide.pdf', size: '約 3 MB' }] },
  { key: 'mcp-v2-guide', name: 'Atlassian MCP v2 管理員指南', title: 'Atlassian MCP v2 管理員指南：升級、控管與成本最佳化', chip: '白皮書', accent: 'purple', meta: '16 頁', page: 'blog/atlassian-mcp-server-admin-controls/', files: [{ label: 'PDF', href: '/downloads/atlassian-mcp-v2-admin-guide.pdf', size: '約 5 MB' }] },
];

export const downloadName = (key: string) => {
  const d = downloads.find((x) => x.key === key);
  if (!d) throw new Error(`downloads.ts 沒有這份資料：${key}`);
  return d.name;
};
