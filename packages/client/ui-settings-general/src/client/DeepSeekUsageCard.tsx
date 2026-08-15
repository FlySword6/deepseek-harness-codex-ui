import type { DeepSeekUsageSnapshot } from './usage-contract.ts'
import css from './DeepSeekUsageCard.module.css'

export interface DeepSeekUsageCardCopy {
  title: string
  eyebrow: string
  cost: string
  tokens: string
  balance: string
  cache: string
  prompt: string
  completion: string
  sync: string
}

export interface DeepSeekUsageCardProps {
  usage: DeepSeekUsageSnapshot
  copy: DeepSeekUsageCardCopy
}

function formatInteger(value: number): string {
  return new Intl.NumberFormat().format(value)
}

function primaryBalance(usage: DeepSeekUsageSnapshot): string {
  const balance = usage.balance.balance_infos[0]
  if (balance === undefined) return '$0.00'
  const prefix = balance.currency === 'USD' ? '$' : '¥'
  return `${prefix}${balance.total_balance}`
}

function cacheLabel(usage: DeepSeekUsageSnapshot): string {
  const hit = usage.usage.prompt_cache_hit_tokens ?? 0
  const miss = usage.usage.prompt_cache_miss_tokens ?? 0
  const total = hit + miss
  if (total === 0) return '0%'
  return `${Math.round((hit / total) * 100)}%`
}

export function DeepSeekUsageCard({ usage, copy }: DeepSeekUsageCardProps) {
  return (
    <section className={css.card} aria-label={copy.title}>
      <div className={css.brandMark}>
        <img src="/deepseek-whale.png" alt="" />
      </div>
      <div className={css.main}>
        <div className={css.eyebrow}>{copy.eyebrow}</div>
        <div className={css.title}>{copy.title}</div>
        <div className={css.metrics}>
          <div className={css.metric}>
            <span>{copy.cost}</span>
            <strong>${usage.estimatedCostUsd}</strong>
          </div>
          <div className={css.metric}>
            <span>{copy.tokens}</span>
            <strong>{formatInteger(usage.usage.total_tokens)}</strong>
          </div>
          <div className={css.metric}>
            <span>{copy.balance}</span>
            <strong>{primaryBalance(usage)}</strong>
          </div>
          <div className={css.metric}>
            <span>{copy.cache}</span>
            <strong>{cacheLabel(usage)}</strong>
          </div>
        </div>
        <div className={css.breakdown}>
          <span>{copy.prompt}: {formatInteger(usage.usage.prompt_tokens)}</span>
          <span>{copy.completion}: {formatInteger(usage.usage.completion_tokens)}</span>
          <span>{copy.sync}: {usage.refreshedAt}</span>
        </div>
      </div>
    </section>
  )
}
