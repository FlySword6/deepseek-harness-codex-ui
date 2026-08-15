export interface DeepSeekBalanceInfo {
  currency: 'CNY' | 'USD'
  total_balance: string
  granted_balance: string
  topped_up_balance: string
}

export interface DeepSeekBalanceSnapshot {
  is_available: boolean
  balance_infos: readonly DeepSeekBalanceInfo[]
}

export interface DeepSeekTokenUsageSnapshot {
  prompt_tokens: number
  completion_tokens: number
  total_tokens: number
  prompt_cache_hit_tokens?: number
  prompt_cache_miss_tokens?: number
}

export interface DeepSeekUsageSnapshot {
  source: 'placeholder' | 'deepseek-api'
  refreshedAt: string
  estimatedCostUsd: string
  balance: DeepSeekBalanceSnapshot
  usage: DeepSeekTokenUsageSnapshot
}

export interface DeepSeekUsageAdapter {
  readUsage(): Promise<DeepSeekUsageSnapshot>
}

export const PLACEHOLDER_DEEPSEEK_USAGE: DeepSeekUsageSnapshot = {
  source: 'placeholder',
  refreshedAt: 'pending',
  estimatedCostUsd: '0.00',
  balance: {
    is_available: true,
    balance_infos: [{
      currency: 'USD',
      total_balance: '0.00',
      granted_balance: '0.00',
      topped_up_balance: '0.00',
    }],
  },
  usage: {
    prompt_tokens: 0,
    completion_tokens: 0,
    total_tokens: 0,
    prompt_cache_hit_tokens: 0,
    prompt_cache_miss_tokens: 0,
  },
}
