export const AGENT_MAX_MESSAGE = 500
export const AGENT_MAX_HISTORY = 6
export const AGENT_MAX_TURN_LENGTH = 2000

export type AgentHistoryMessage = {
  role: 'user' | 'assistant'
  content: string
}

export type AgentReply = {
  reply: string
  verification: string
  model: string | null
  receiptHash: string | null
}
