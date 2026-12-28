'use client'

import { useRef, useState } from 'react'
import {
  AGENT_MAX_HISTORY,
  AGENT_MAX_MESSAGE,
  type AgentHistoryMessage,
  type AgentReply,
} from '@/lib/agent'

type Turn = {
  id: number
  question: string
  status: 'pending' | 'done' | 'error'
  answer?: AgentReply
  error?: string
}

const FALLBACK_ERROR = 'The agent could not answer just now. Try again in a moment.'

const VERIFICATION_LABELS: Record<string, string> = {
  verified: 'Verified by r0',
  degraded: 'Verified with warnings',
  failed: 'Verification failed',
  demo: 'Demo',
}

function verificationLabel(state: string) {
  return VERIFICATION_LABELS[state] ?? state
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
  const inFlight = useRef(false)
  const nextId = useRef(0)

  function updateTurn(id: number, update: Partial<Turn>) {
    setTurns((current) => current.map((turn) => (turn.id === id ? { ...turn, ...update } : turn)))
  }

  async function ask(rawQuestion: string) {
    const question = rawQuestion.trim()
    if (!question || inFlight.current) return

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
        | (Partial<AgentReply> & { error?: string })
        | null

      if (!response.ok || !data || typeof data.reply !== 'string') {
        updateTurn(id, {
          status: 'error',
          error: typeof data?.error === 'string' ? data.error : FALLBACK_ERROR,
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
        },
      })
    } catch (error) {
      const timedOut = error instanceof DOMException && error.name === 'TimeoutError'
      updateTurn(id, {
        status: 'error',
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
    if (inFlight.current) return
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
    if (inFlight.current) return
    event.currentTarget.form?.requestSubmit()
  }

  function retry(turn: Turn) {
    if (inFlight.current) return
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
          placeholder="Ask about open weights or Base"
          autoComplete="off"
          autoCapitalize="sentences"
          enterKeyHint="send"
          aria-describedby="agent-note"
          className="agent-input"
        />
        <button
          type="submit"
          className="pill-button agent-submit"
          disabled={pending || !input.trim()}
        >
          {pending ? 'Asking…' : 'Ask'}
        </button>
      </form>

      <p id="agent-note" className="agent-note">
        Answers come from open weights running in verified hardware through r0. Free tier: a few
        questions a day, reset at 00:00 UTC. Each reply shows its verification and receipt hash.
      </p>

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
                </>
              )}

              {turn.status === 'error' && (
                <>
                  <div className="agent-answer agent-error">{turn.error}</div>
                  <button
                    type="button"
                    className="text-link agent-retry"
                    onClick={() => retry(turn)}
                    disabled={pending}
                  >
                    Try again
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
