import { X_URL } from '@/lib/content'

export function OrmicPanel() {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-[16px] leading-relaxed text-prose">
        $ORMIC is the token that funds the library: the permanent storage of each new model on Base,
        and the agent’s growth once a model lands.
      </p>

      <div className="rounded-[10px] border border-dashed border-line bg-sink px-5 py-6 text-center">
        <p className="meta-label">Contract address</p>
        <p className="mt-2 font-serif text-[26px] font-normal italic leading-none text-ink">
          Coming soon
        </p>
      </div>

      <p className="text-[15px] leading-relaxed text-soft">
        The address will be published here, and on X, the moment it is live. Until then, no address
        is official.{' '}
        <a
          href={X_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link text-ink"
        >
          Follow updates on X
        </a>
      </p>
    </div>
  )
}
