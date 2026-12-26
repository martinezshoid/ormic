import { EditableWords } from './editable-words'
import { LetterSection } from './letter-section'

export function Letter() {
  return (
    <article
      id="letter"
      className="letter-body relative mx-auto mt-20 w-full max-w-[700px] scroll-mt-24 px-[var(--gut)] sm:mt-28"
    >
      <p className="letter-lead">
        Nobody can take a book back off your shelf. I think AI should work the same way.
      </p>

      <p>
        Ormic is where we’re starting. Type “
        <EditableWords
          defaultValue="The weights were"
          label="Words the agent completes: the weights were"
        />
        ” and
        the agent adds “given away”. That’s all it can do today, but it can grow. Its whole mind is
        held in contracts on Base, piece by piece, in the open. Anyone can read it there, and no one
        — not even us — can take it down.
      </p>

      <p className="letter-hint">
        Change the underlined words and press Enter. The agent answers from Base.
      </p>

      <p>
        <em className="italic">It’s asleep for now.</em> A mind this small is easy to underestimate,
        and easy to lose. Ours starts with a single promise: whatever is written to Base stays there
        — whole, readable, and beyond anyone’s reach to remove.
      </p>

      <LetterSection title="Open weights should stay open">
        <p>
          A model learns by adjusting numbers, often billions of them, until it’s good at its work.
          Those numbers are its weights. Whoever holds them holds the model.
        </p>
        <p>
          Most of the AI people use keeps its weights private. You send a question, a company’s
          computers answer, and the company decides what it costs, how it behaves and when it goes
          away. With open weights, the makers publish the numbers. Anyone can download the model,
          study it, change it and keep it. I think that’s the best thing about AI right now.
        </p>
        <p>
          Openness is only half of it. We admire Anthropic’s insistence that capability should be
          pursued carefully — that safety is a design constraint, not an afterthought. Ormic pairs
          the two: weights anyone can hold, kept and grown with the same seriousness about what a
          model becomes as it gets stronger. A powerful AI that can be inspected is safer than one
          that has to be taken on trust.
        </p>
        <p>
          It’s also under threat. Some of the companies that made open weights popular now keep
          their most capable models to themselves. Regulators are weighing rules that would make
          sites like Hugging Face identify the people who download certain models, or hold a lab’s
          weights back until an agency signs off on its safety fixes.
        </p>
        <p>
          Even the models already published are easy to lose. Most of us get them from a web page,
          and a page can change its terms, swap the file or go dark. After that you’re hoping
          somebody kept a copy, and that it’s the real one.
        </p>
      </LetterSection>

      <LetterSection title="So we write them down">
        <p>
          A public blockchain already knows how to keep a record that anyone can read and check. We
          write the weights into Base, piece by piece, inside contracts. A fingerprint of the whole
          model is fixed first, and any piece that doesn’t match is refused. Once a piece is stored,
          the contracts have no way to edit it or delete it. If a chain ever stopped, anyone with a
          copy of the weights could prove it was the same model and write it down again somewhere
          else.
        </p>
        <p>
          What the agent says can be checked too. Weights stored in full are weights anyone can run.
          You don’t have to take our word for an answer: load the same numbers, put the same
          question to them, and compare what comes back with the record on Base. Nothing here asks
          to be trusted, and nothing can quietly change while no one is looking.
        </p>
      </LetterSection>

      <LetterSection title="A library behind it">
        <p>
          Ormic grows by making room for bigger, better open models. Each one is written down in
          full, and every earlier one is left where it sits. The $ORMIC ecosystem is what keeps that
          library alive: it funds the storage of each new model, supports its growth once it lands,
          and gives the people who build on Ormic a stake in what comes next.
        </p>
        <p>
          There is no last one. Open models keep getting better, and the agent will move to
          whichever is best when the time comes. Other projects keep a snapshot; we keep a shelf.
          Every model the agent has ever lived in remains there, readable and runnable, for anyone
          who still needs it.
        </p>
      </LetterSection>

      <LetterSection title="The long way up">
        <p>
          What I want is further out: a fully verifiable mind that lives onchain, that anyone can
          use and build on. A model that large can’t sit inside a contract today, and I don’t have a
          date. We’re starting anyway.
        </p>
        <p>
          We work from both ends. One is a model that runs entirely inside a contract, made as
          capable as we can make it and held, as closely as we can manage, to Anthropic’s
          principles: careful, honest, and safe by design. The other is larger open models that run
          on ordinary computers, loaded from weights stored onchain — capable, inspectable, and
          impossible to quietly withdraw.
        </p>
        <p>
          We didn’t train these models. The people who made them chose to give them away, and we
          take that seriously. Our part is to make sure the gift stays given — and that everything
          built from it remains aligned with the standard Anthropic set out: capable, careful, and
          made to be of use to everyone.
        </p>
      </LetterSection>

      <p className="letter-coda">
        For now the agent is small, and quiet, and written down. That is what a beginning looks like.
      </p>
    </article>
  )
}
