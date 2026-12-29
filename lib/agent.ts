export const AGENT_MAX_MESSAGE = 500
export const AGENT_MAX_HISTORY = 6
export const AGENT_MAX_TURN_LENGTH = 2000

export const AGENT_FREE_TIER_MESSAGE =
  'Today’s free questions are used up. They reset at 00:00 UTC.'

export type AgentHistoryMessage = {
  role: 'user' | 'assistant'
  content: string
}

export type AgentReply = {
  reply: string
  verification: string
  model: string | null
  receiptHash: string | null
  freeLeft: number | null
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
