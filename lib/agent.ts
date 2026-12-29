export const AGENT_MAX_MESSAGE = 500
export const AGENT_MAX_HISTORY = 6
export const AGENT_MAX_TURN_LENGTH = 2000

export const AGENT_FREE_TIER_MESSAGE =
  'Today’s free questions are used up. They reset at 00:00 UTC.'

export type AgentHistoryMessage = {
  role: 'user' | 'assistant'
  content: string
}

export type KeldrinStatus =
  | 'all_checks_passed'
  | 'review_required'
  | 'insufficient_information'
  | 'verification_failed'
  | 'unavailable'
  | 'not_tracked'
  | 'ambiguous'

export type KeldrinFlaggedCheck = {
  id: string
  result: string
  code: string
  detail: string
}

export type AgentKeldrinReport = {
  status: KeldrinStatus
  checkedAt: string | null
  symbol: string | null
  token: string | null
  counts: { pass: number; review: number; fail: number; unknown: number; info: number } | null
  flagged: KeldrinFlaggedCheck[]
  reason: string | null
}

export type AgentReply = {
  reply: string
  verification: string
  model: string | null
  receiptHash: string | null
  freeLeft: number | null
  keldrin: AgentKeldrinReport | null
}

const KELDRIN_STATUSES: KeldrinStatus[] = [
  'all_checks_passed',
  'review_required',
  'insufficient_information',
  'verification_failed',
  'unavailable',
  'not_tracked',
  'ambiguous',
]

export function parseKeldrinReport(value: unknown): AgentKeldrinReport | null {
  if (!value || typeof value !== 'object') return null
  const raw = value as Record<string, unknown>
  if (typeof raw.status !== 'string' || !KELDRIN_STATUSES.includes(raw.status as KeldrinStatus)) {
    return null
  }

  const flagged: KeldrinFlaggedCheck[] = []
  if (Array.isArray(raw.flagged)) {
    for (const item of raw.flagged.slice(0, 20)) {
      if (!item || typeof item !== 'object') continue
      const check = item as Record<string, unknown>
      if (typeof check.id !== 'string') continue
      flagged.push({
        id: check.id,
        result: typeof check.result === 'string' ? check.result : '',
        code: typeof check.code === 'string' ? check.code : '',
        detail: typeof check.detail === 'string' ? check.detail : '',
      })
    }
  }

  const countsRaw =
    raw.counts && typeof raw.counts === 'object' ? (raw.counts as Record<string, unknown>) : null
  const counts =
    countsRaw &&
    ['pass', 'review', 'fail', 'unknown', 'info'].every((key) => typeof countsRaw[key] === 'number')
      ? {
          pass: countsRaw.pass as number,
          review: countsRaw.review as number,
          fail: countsRaw.fail as number,
          unknown: countsRaw.unknown as number,
          info: countsRaw.info as number,
        }
      : null

  return {
    status: raw.status as KeldrinStatus,
    checkedAt: typeof raw.checkedAt === 'string' ? raw.checkedAt : null,
    symbol: typeof raw.symbol === 'string' ? raw.symbol : null,
    token: typeof raw.token === 'string' ? raw.token : null,
    counts,
    flagged,
    reason: typeof raw.reason === 'string' ? raw.reason : null,
  }
}

export type AgentErrorCode =
  | 'free_exhausted'
  | 'no_credits'
  | 'rate_limited'
  | 'verification_failed'
  | 'timeout'
  | 'unavailable'
  | 'invalid'
  | 'empty'

export type AgentErrorBody = {
  error: string
  code: AgentErrorCode
  freeLeft: number | null
}
