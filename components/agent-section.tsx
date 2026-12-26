import { AGENT_SNIPPET, AGENT_STEPS, BASE_DOCS_URL, CLANKER_SDK_URL } from '@/lib/content'
import { CodeBlock } from './code-block'

export function AgentSection() {
  return (
    <section
      id="agent"
      aria-labelledby="agent-heading"
      className="mx-auto mt-24 w-full max-w-[700px] scroll-mt-24 px-[var(--gut)] sm:mt-28"
    >
      <div className="border-t border-line pt-8">
        <p className="eyebrow">For developers</p>
        <h2
          id="agent-heading"
          className="mt-3 text-balance font-serif text-[clamp(1.9rem,4.2vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ink"
        >
          The agent, through Clanker
        </h2>

        <div className="mt-6 flex flex-col gap-4 text-[17px] leading-[1.65] text-prose">
          <p>
            Ormic can be deployed and interacted with through the Clanker SDK on Base. The agent
            reads from weights that are permanently stored onchain — there is no private copy and no
            server that could quietly swap one in.
          </p>
          <p>
            Responses are reproducible because the underlying weights live on Base and cannot be
            altered. Run the same model with the same prompt and you get the same answer; anyone can
            confirm that the weights you ran are the ones on the record.
          </p>
          <p>
            Connecting Clanker lets the library grow with its community. Access to the agent can be
            token-gated for $ORMIC holders, or left open to everyone who wants to help fund the next
            model.
          </p>
        </div>

        <ol className="mt-10 flex flex-col">
          {AGENT_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 border-t border-line py-4 first:border-t-0 first:pt-0"
            >
              <span
                aria-hidden="true"
                className="pt-0.5 font-serif text-[15px] italic text-brand"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-serif text-[19px] font-medium leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-[15.5px] leading-relaxed text-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <CodeBlock code={AGENT_SNIPPET} caption="Integration sketch · TypeScript" />

        <p className="mt-4 text-[14px] leading-relaxed text-faint">
          A starting point, not a finished contract. The Ormic registry address and manifest ABI are
          not yet published; they will appear here together with the $ORMIC contract address.
        </p>

        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-soft">
          <a
            href={CLANKER_SDK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-ink"
          >
            Clanker SDK on GitHub
          </a>
          <a
            href={BASE_DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-ink"
          >
            Base developer docs
          </a>
        </p>
      </div>
    </section>
  )
}
