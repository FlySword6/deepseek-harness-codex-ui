/** `sidebar` namespace dictionaries: shell controls (brand row, New Session, fold toggle). */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'session.new': '新会话',
  'session.new.label': '新建会话',
  'toggle.open': '打开侧边栏',
  'toggle.collapse': '收起侧边栏',
  'home.nav': '主页导航',
  'home.pullRequests': '拉取请求',
  'home.sites': '站点',
  'home.scheduled': '已安排',
  'home.plugins': '插件',
} satisfies Record<string, string>

/** The sidebar namespace key union. */
export type SidebarKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'session.new': 'New Session',
  'session.new.label': 'New session',
  'toggle.open': 'Open sidebar',
  'toggle.collapse': 'Collapse sidebar',
  'home.nav': 'Home navigation',
  'home.pullRequests': 'Pull requests',
  'home.sites': 'Sites',
  'home.scheduled': 'Scheduled',
  'home.plugins': 'Plugins',
} satisfies Record<SidebarKey, string>
