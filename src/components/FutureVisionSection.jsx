import SectionShell from './SectionShell'

function FutureVisionSection({ data }) {
  return (
    <SectionShell id={data.id} className="mt-24 grid gap-6 lg:grid-cols-[0.84fr_1.16fr]">
      <div className="glass-panel rounded-[28px] p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#f4c637]/80">
          {data.label}
        </p>
        <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl">
          {data.title}
        </h2>
        <p className="mt-5 text-base leading-8 text-white/64">{data.description}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {data.cards.map((card) => (
          <article
            key={card.id}
            data-block-id={card.id}
            className="glass-panel editable-block rounded-[24px] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#f4c637]/25"
          >
            <div className="mb-5 h-11 w-11 rounded-2xl border border-[#f4c637]/18 bg-[#17130a] text-center text-2xl leading-[44px] text-[#f4c637]">
              +
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white">
              {card.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-white/62">{card.description}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  )
}

export default FutureVisionSection
