import type { InjectFace, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type { DeepSeekUsageCardCopy } from './DeepSeekUsageCard.tsx'
import type { DeepSeekUsageSnapshot } from './usage-contract.ts'
import css from './SidebarUsageQuota.module.css'

export interface SidebarUsageQuotaInjected {
  usage: DeepSeekUsageSnapshot
  copy: DeepSeekUsageCardCopy
}

export type SidebarUsageQuotaProps =
  PropsRuntime<'sidebar.usage'> & InjectFace<SidebarUsageQuotaInjected>

function formatInteger(value: number): string {
  return new Intl.NumberFormat().format(value)
}

function primaryBalance(usage: DeepSeekUsageSnapshot): string {
  const balance = usage.balance.balance_infos[0]
  if (balance === undefined) return '$0.00'
  const prefix = balance.currency === 'USD' ? '$' : '¥'
  return `${prefix}${balance.total_balance}`
}

function openUsageSurface(source: DeepSeekUsageSnapshot['source']): void {
  window.dispatchEvent(new CustomEvent('dsh/sidebar-usage/open', {
    detail: { source },
  }))
}

export function SidebarUsageQuota({ wide, usage, copy }: SidebarUsageQuotaProps) {
  const cost = `$${usage.estimatedCostUsd}`
  const tokens = formatInteger(usage.usage.total_tokens)
  const balance = primaryBalance(usage)
  const label = `${copy.title}: ${copy.cost} ${cost}, ${copy.tokens} ${tokens}`

  if (!wide) {
    return (
      <button
        type="button"
        className={css.rail}
        aria-label={label}
        title={label}
        data-extension-id="deepseek-usage"
        onClick={() => { openUsageSurface(usage.source) }}
      >
        <img src="/deepseek-whale.png" alt="" />
      </button>
    )
  }

  return (
    <button
      type="button"
      className={css.root}
      aria-label={label}
      data-extension-id="deepseek-usage"
      onClick={() => { openUsageSurface(usage.source) }}
    >
      <span className={css.logoBox} aria-hidden="true">
        <img src="/deepseek-whale.png" alt="" />
      </span>
      <span className={css.copy}>
        <span className={css.title}>{copy.title}</span>
        <span className={css.meta}>
          <span>{copy.cost} {cost}</span>
          <span aria-hidden="true">·</span>
          <span>{copy.tokens} {tokens}</span>
        </span>
      </span>
      <span className={css.balance}>
        <span>{copy.balance}</span>
        <strong>{balance}</strong>
      </span>
    </button>
  )
}
