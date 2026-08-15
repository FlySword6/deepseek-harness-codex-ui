import type {
  SettingsPlaceholderAction, SettingsSectionGroupId, SettingsSectionRow,
} from './shell-contract.ts'

export interface SettingsNavigationCopy {
  label(key: SettingsNavigationLabelKey): string
  summary(key: SettingsNavigationSummaryKey): string
  action(key: SettingsNavigationActionKey): string
  status(key: SettingsNavigationStatusKey): string
}

type BuiltInNavigationRow = {
  id: string
  group: SettingsSectionGroupId
  order: number
  labelKey: SettingsNavigationLabelKey
  summaryKey: SettingsNavigationSummaryKey
  actions: readonly BuiltInPlaceholderAction[]
}

type BuiltInPlaceholderAction = {
  id: string
  labelKey: SettingsNavigationActionKey
  statusKey?: SettingsNavigationStatusKey
}

export type SettingsNavigationLabelKey =
  | 'nav.general'
  | 'nav.import'
  | 'nav.profile'
  | 'nav.appearance'
  | 'nav.voice'
  | 'nav.configuration'
  | 'nav.personalization'
  | 'nav.pets'
  | 'nav.keyboard'
  | 'nav.usage'
  | 'nav.account'
  | 'nav.plugins'
  | 'nav.browser'
  | 'nav.computerControl'
  | 'nav.hooks'
  | 'nav.connections'
  | 'nav.git'
  | 'nav.environment'
  | 'nav.worktrees'
  | 'nav.archivedChats'

export type SettingsNavigationSummaryKey =
  | 'summary.general'
  | 'summary.import'
  | 'summary.profile'
  | 'summary.appearance'
  | 'summary.voice'
  | 'summary.configuration'
  | 'summary.personalization'
  | 'summary.pets'
  | 'summary.keyboard'
  | 'summary.usage'
  | 'summary.account'
  | 'summary.plugins'
  | 'summary.browser'
  | 'summary.computerControl'
  | 'summary.hooks'
  | 'summary.connections'
  | 'summary.git'
  | 'summary.environment'
  | 'summary.worktrees'
  | 'summary.archivedChats'
  | 'summary.custom'

export type SettingsNavigationActionKey =
  | 'action.connect'
  | 'action.manage'
  | 'action.configure'
  | 'action.open'
  | 'action.review'
  | 'action.add'
  | 'action.sync'

export type SettingsNavigationStatusKey =
  | 'status.placeholder'
  | 'status.ready'

export const SETTINGS_GROUPS: readonly {
  id: SettingsSectionGroupId
  labelKey: 'group.personal' | 'group.integrations' | 'group.coding' | 'group.archived' | 'group.custom'
}[] = [
  { id: 'personal', labelKey: 'group.personal' },
  { id: 'integrations', labelKey: 'group.integrations' },
  { id: 'coding', labelKey: 'group.coding' },
  { id: 'archived', labelKey: 'group.archived' },
  { id: 'custom', labelKey: 'group.custom' },
]

const BUILT_IN_ROWS: readonly BuiltInNavigationRow[] = [
  {
    id: 'general',
    group: 'personal',
    order: 0,
    labelKey: 'nav.general',
    summaryKey: 'summary.general',
    actions: [{ id: 'defaults', labelKey: 'action.configure', statusKey: 'status.ready' }],
  },
  {
    id: 'import',
    group: 'personal',
    order: 10,
    labelKey: 'nav.import',
    summaryKey: 'summary.import',
    actions: [{ id: 'sources', labelKey: 'action.connect' }],
  },
  {
    id: 'profile',
    group: 'personal',
    order: 20,
    labelKey: 'nav.profile',
    summaryKey: 'summary.profile',
    actions: [{ id: 'identity', labelKey: 'action.manage' }],
  },
  {
    id: 'appearance',
    group: 'personal',
    order: 30,
    labelKey: 'nav.appearance',
    summaryKey: 'summary.appearance',
    actions: [{ id: 'theme', labelKey: 'action.configure', statusKey: 'status.ready' }],
  },
  {
    id: 'voice',
    group: 'personal',
    order: 40,
    labelKey: 'nav.voice',
    summaryKey: 'summary.voice',
    actions: [{ id: 'voice-provider', labelKey: 'action.connect' }],
  },
  {
    id: 'models',
    group: 'personal',
    order: 50,
    labelKey: 'nav.configuration',
    summaryKey: 'summary.configuration',
    actions: [{ id: 'model-runtime', labelKey: 'action.configure', statusKey: 'status.ready' }],
  },
  {
    id: 'agent-presets',
    group: 'personal',
    order: 60,
    labelKey: 'nav.personalization',
    summaryKey: 'summary.personalization',
    actions: [{ id: 'presets', labelKey: 'action.manage', statusKey: 'status.ready' }],
  },
  {
    id: 'pets',
    group: 'personal',
    order: 70,
    labelKey: 'nav.pets',
    summaryKey: 'summary.pets',
    actions: [{ id: 'assistants', labelKey: 'action.add' }],
  },
  {
    id: 'keyboard-shortcuts',
    group: 'personal',
    order: 80,
    labelKey: 'nav.keyboard',
    summaryKey: 'summary.keyboard',
    actions: [{ id: 'shortcuts', labelKey: 'action.configure' }],
  },
  {
    id: 'usage-billing',
    group: 'personal',
    order: 90,
    labelKey: 'nav.usage',
    summaryKey: 'summary.usage',
    actions: [{ id: 'deepseek-balance', labelKey: 'action.sync' }],
  },
  {
    id: 'account',
    group: 'personal',
    order: 100,
    labelKey: 'nav.account',
    summaryKey: 'summary.account',
    actions: [{ id: 'account-session', labelKey: 'action.open' }],
  },
  {
    id: 'plugins',
    group: 'integrations',
    order: 200,
    labelKey: 'nav.plugins',
    summaryKey: 'summary.plugins',
    actions: [{ id: 'plugin-market', labelKey: 'action.manage', statusKey: 'status.ready' }],
  },
  {
    id: 'browser',
    group: 'integrations',
    order: 210,
    labelKey: 'nav.browser',
    summaryKey: 'summary.browser',
    actions: [{ id: 'browser-provider', labelKey: 'action.configure' }],
  },
  {
    id: 'computer-control',
    group: 'integrations',
    order: 220,
    labelKey: 'nav.computerControl',
    summaryKey: 'summary.computerControl',
    actions: [{ id: 'permissions', labelKey: 'action.review' }],
  },
  {
    id: 'hooks',
    group: 'coding',
    order: 300,
    labelKey: 'nav.hooks',
    summaryKey: 'summary.hooks',
    actions: [{ id: 'hook-runtime', labelKey: 'action.configure' }],
  },
  {
    id: 'connections',
    group: 'coding',
    order: 310,
    labelKey: 'nav.connections',
    summaryKey: 'summary.connections',
    actions: [{ id: 'remote-connections', labelKey: 'action.connect' }],
  },
  {
    id: 'git',
    group: 'coding',
    order: 320,
    labelKey: 'nav.git',
    summaryKey: 'summary.git',
    actions: [{ id: 'git-provider', labelKey: 'action.configure' }],
  },
  {
    id: 'environment',
    group: 'coding',
    order: 330,
    labelKey: 'nav.environment',
    summaryKey: 'summary.environment',
    actions: [{ id: 'env-vars', labelKey: 'action.manage' }],
  },
  {
    id: 'worktrees',
    group: 'coding',
    order: 340,
    labelKey: 'nav.worktrees',
    summaryKey: 'summary.worktrees',
    actions: [{ id: 'worktree-policy', labelKey: 'action.configure' }],
  },
  {
    id: 'archived-chats',
    group: 'archived',
    order: 400,
    labelKey: 'nav.archivedChats',
    summaryKey: 'summary.archivedChats',
    actions: [{ id: 'archive-browser', labelKey: 'action.open' }],
  },
]

function materializeActions(
  copy: SettingsNavigationCopy,
  actions: readonly BuiltInPlaceholderAction[],
): readonly SettingsPlaceholderAction[] {
  return actions.map(action => ({
    id: action.id,
    label: copy.action(action.labelKey),
    status: action.statusKey === undefined ? copy.status('status.placeholder') : copy.status(action.statusKey),
  }))
}

export function buildSettingsRows(
  contributedRows: readonly Pick<SettingsSectionRow, 'id' | 'order' | 'label'>[],
  copy: SettingsNavigationCopy,
): readonly SettingsSectionRow[] {
  const contributedById = new Map(contributedRows.map(row => [row.id, row]))
  const knownIds = new Set(BUILT_IN_ROWS.map(row => row.id))
  const builtIn = BUILT_IN_ROWS.map((row) => {
    const contribution = contributedById.get(row.id)
    return {
      id: row.id,
      order: row.order,
      group: row.group,
      label: copy.label(row.labelKey),
      hasSection: contribution !== undefined,
      summary: copy.summary(row.summaryKey),
      actions: materializeActions(copy, row.actions),
    } satisfies SettingsSectionRow
  })
  const custom = contributedRows
    .filter(row => !knownIds.has(row.id))
    .map(row => ({
      ...row,
      order: 500 + row.order,
      group: 'custom' as const,
      hasSection: true,
      summary: copy.summary('summary.custom'),
      actions: [],
    }))

  return [...builtIn, ...custom].sort((a, b) => a.order - b.order)
}
