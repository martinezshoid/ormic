'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AGENT_FREE_TIER_MESSAGE,
  AGENT_MAX_HISTORY,
  AGENT_MAX_MESSAGE,
  parseKeldrinReport,
  type AgentErrorCode,
  type AgentHistoryMessage,
  type AgentReply,
} from '@/lib/agent'

type Turn = {
  id: number
  question: string
  status: 'pending' | 'done' | 'error'
  answer?: AgentReply
  error?: string
  errorCode?: AgentErrorCode
}

const FALLBACK_ERROR = 'The agent could not answer just now. Try again in a moment.'

const STARTERS = ['What is Ormic?', 'Why write weights to Base?', 'How is an answer verified?']

const VERIFICATION_LABELS: Record<string, string> = {
  verified: 'Verified by r0',
  degraded: 'Verified with warnings',
  failed: 'Verification failed',
  demo: 'Demo',
}

const KELDRIN_STATUS_LABELS: Record<string, string> = {
  all_checks_passed: 'All checks passed',
  review_required: 'Review required',
  insufficient_information: 'Insufficient information',
  verification_failed: 'Verification failed',
  unavailable: 'Check unavailable',
  not_tracked: 'Token not tracked',
  ambiguous: 'Symbol ambiguous',
}

function verificationLabel(state: string) {
  return VERIFICATION_LABELS[state] ?? state
}

function keldrinStatusLabel(status: string) {
  return KELDRIN_STATUS_LABELS[status] ?? 'Check recorded'
}

function formatCheckedAt(value: string | null) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  const stamp = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }).format(date)
  return `${stamp} UTC`
}

function canRetry(code?: AgentErrorCode) {
  return code !== 'free_exhausted' && code !== 'invalid'
}

function completedHistory(turns: Turn[]): AgentHistoryMessage[] {
  const history: AgentHistoryMessage[] = []
  for (const turn of turns) {
    if (turn.status !== 'done' || !turn.answer) continue
    history.push({ role: 'user', content: turn.question })
    history.push({ role: 'assistant', content: turn.answer.reply })
  }
  return history.slice(-AGENT_MAX_HISTORY)
}

export function AgentChat() {
  const [turns, setTurns] = useState<Turn[]>([])
  const [input, setInput] = useState('')
  const [pending, setPending] = useState(false)
  const [freeLeft, setFreeLeft] = useState<number | null>(null)
  const inFlight = useRef(false)
  const nextId = useRef(0)

  const exhausted = freeLeft === 0

  // The free tier resets at 00:00 UTC; re-enable the form if the page stays open past midnight.
  useEffect(() => {
    if (freeLeft !== 0) return
    const now = new Date()
    const nextReset = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)
    const timer = setTimeout(() => setFreeLeft(null), Math.max(1000, nextReset - now.getTime()))
    return () => clearTimeout(timer)
  }, [freeLeft])

  function updateTurn(id: number, update: Partial<Turn>) {
    setTurns((current) => current.map((turn) => (turn.id === id ? { ...turn, ...update } : turn)))
  }

  async function ask(rawQuestion: string) {
    const question = rawQuestion.trim()
    if (!question || inFlight.current || exhausted) return

    inFlight.current = true
    setPending(true)

    const id = ++nextId.current
    const history = completedHistory(turns)
    setTurns((current) => [...current, { id, question, status: 'pending' }])

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, history }),
        signal: AbortSignal.timeout(60_000),
      })

      const data = (await response.json().catch(() => null)) as
        | (Partial<AgentReply> & { error?: string; code?: AgentErrorCode })
        | null

      if (typeof data?.freeLeft === 'number') setFreeLeft(data.freeLeft)

      if (!response.ok || !data || typeof data.reply !== 'string') {
        updateTurn(id, {
          status: 'error',
          error: typeof data?.error === 'string' ? data.error : FALLBACK_ERROR,
          errorCode: data?.code,
        })
        return
      }

      updateTurn(id, {
        status: 'done',
        answer: {
          reply: data.reply,
          verification: typeof data.verification === 'string' ? data.verification : 'unknown',
          model: typeof data.model === 'string' ? data.model : null,
          receiptHash: typeof data.receiptHash === 'string' ? data.receiptHash : null,
          freeLeft: typeof data.freeLeft === 'number' ? data.freeLeft : null,
          keldrin: parseKeldrinReport(data.keldrin),
        },
      })
    } catch (error) {
      const timedOut = error instanceof DOMException && error.name === 'TimeoutError'
      updateTurn(id, {
        status: 'error',
        errorCode: timedOut ? 'timeout' : 'unavailable',
        error: timedOut
          ? 'The agent took too long to answer. Try again in a moment.'
          : 'Could not reach the agent. Check your connection and try again.',
      })
    } finally {
      inFlight.current = false
      setPending(false)
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (inFlight.current || exhausted) return
    const question = input.trim()
    if (!question) return
    setInput('')
    void ask(question)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter') return
    // Enter confirms a CJK candidate; Safari also reports keyCode 229 there, so don't submit then.
    if (event.nativeEvent.isComposing || event.keyCode === 229) {
      event.preventDefault()
      return
    }
    event.preventDefault()
    if (inFlight.current || exhausted) return
    event.currentTarget.form?.requestSubmit()
  }

  function retry(turn: Turn) {
    if (inFlight.current || exhausted) return
    setTurns((current) => current.filter((item) => item.id !== turn.id))
    void ask(turn.question)
  }

  return (
    <div className="agent-chat">
      <span className="eyebrow">Ask the agent</span>

      <form className="agent-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="agent-question" className="sr-only">
          Ask the Ormic agent a question
        </label>
        <input
          id="agent-question"
          name="question"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={AGENT_MAX_MESSAGE}
          placeholder={exhausted ? 'Free questions used for today' : 'Ask about open weights or Base'}
          autoComplete="off"
          autoCapitalize="sentences"
          enterKeyHint="send"
          aria-describedby="agent-note"
          className="agent-input"
          disabled={exhausted}
        />
        <button
          type="submit"
          className="pill-button agent-submit"
          disabled={pending || exhausted || !input.trim()}
        >
          {pending ? 'Asking…' : 'Ask'}
        </button>
      </form>

      <p id="agent-note" className="agent-note" data-state={exhausted ? 'limit' : undefined}>
        {exhausted ? (
          AGENT_FREE_TIER_MESSAGE
        ) : (
          <>
            Answers come from open weights running in verified hardware through r0. Each reply
            carries its verification and a signed receipt hash.{' '}
            {typeof freeLeft === 'number' ? (
              <>
                Free tier: {freeLeft} {freeLeft === 1 ? 'question' : 'questions'} left today,
                resets at 00:00 UTC.
              </>
            ) : (
              <>Free tier: a few questions a day, resets at 00:00 UTC.</>
            )}
          </>
        )}
      </p>

      {turns.length === 0 && !exhausted && (
        <div className="agent-starters">
          <span className="agent-starters-label">Try</span>
          <ul className="agent-starter-list">
            {STARTERS.map((prompt) => (
              <li key={prompt}>
                <button
                  type="button"
                  className="agent-starter"
                  onClick={() => void ask(prompt)}
                  disabled={pending}
                >
                  {prompt}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ol
        className="agent-thread"
        aria-live="polite"
        aria-label="Conversation with the Ormic agent"
      >
        {turns.map((turn) => (
          <li key={turn.id} className="agent-turn">
            <div className="agent-entry">
              <span className="agent-who">You</span>
              <div className="agent-question">{turn.question}</div>
            </div>

            <div className="agent-entry">
              <span className="agent-who agent-who-agent">Ormic</span>

              {turn.status === 'pending' && (
                <div className="agent-answer agent-waiting">
                  <span aria-hidden="true" className="agent-asterisk">
                    *
                  </span>
                  Thinking
                </div>
              )}

              {turn.status === 'done' && turn.answer && (
                <>
                  <div className="agent-answer">{turn.answer.reply}</div>
                  <div className="agent-proof">
                    <span className="agent-state" data-state={turn.answer.verification}>
                      <span aria-hidden="true" className="agent-state-dot" />
                      {verificationLabel(turn.answer.verification)}
                    </span>
                    <span className="agent-receipt">
                      <span className="agent-receipt-label">Receipt</span>
                      {turn.answer.receiptHash ? (
                        <code className="agent-hash">{turn.answer.receiptHash}</code>
                      ) : (
                        <span>not returned</span>
                      )}
                    </span>
                    {turn.answer.model && (
                      <span className="agent-model">{turn.answer.model}</span>
                    )}
                  </div>
                  {turn.answer.keldrin && (
                    <div className="agent-keldrin" data-state={turn.answer.keldrin.status}>
                      <span aria-hidden="true" className="agent-keldrin-dot" />
                      <span className="agent-keldrin-label">Checked with Keldrin</span>
                      <span className="agent-keldrin-detail">
                        {[
                          turn.answer.keldrin.symbol,
                          keldrinStatusLabel(turn.answer.keldrin.status),
                          formatCheckedAt(turn.answer.keldrin.checkedAt),
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </div>
                  )}
                </>
              )}

              {turn.status === 'error' && (
                <>
                  <div className="agent-answer agent-error">{turn.error}</div>
                  {canRetry(turn.errorCode) && (
                    <button
                      type="button"
                      className="text-link agent-retry"
                      onClick={() => retry(turn)}
                      disabled={pending || exhausted}
                    >
                      Try again
                    </button>
                  )}
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
