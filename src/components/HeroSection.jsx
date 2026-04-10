import heroRelampoBg from '../assets/hero-relampo-bg.png'
import ProductCanvas from './ProductCanvas'
import SectionShell from './SectionShell'

function HeroSection({ data }) {
  return (
    <SectionShell
      id={data.id}
      className="relative min-h-[66vh] overflow-hidden px-4 py-5 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center lg:gap-12 lg:px-8 lg:py-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,7,9,0.98)_0%,rgba(7,7,9,0.88)_36%,rgba(7,7,9,0.48)_68%,rgba(7,7,9,0.18)_100%)]" />
      <div className="pointer-events-none absolute inset-0">
        <img
          src={heroRelampoBg}
          alt=""
          className="h-full w-full object-cover object-center opacity-72"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_34%,rgba(255,209,84,0.18),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_24%)]" />
      <p
        data-block-id="hero-eyebrow"
        className="absolute right-8 top-8 z-10 hidden font-display text-right text-xs font-semibold uppercase tracking-[0.4em] text-white/45 lg:block"
      >
        {data.eyebrow}
      </p>

      <div className="relative z-10 self-start pt-1 animate-rise space-y-7 lg:-mt-4 lg:ml-auto lg:flex lg:max-w-[41rem] lg:flex-col">
        <div
          data-block-id="hero-badge"
          className="ml-3 inline-flex w-fit self-start rounded-full border border-[#f4c637]/22 px-2 py-1.5 text-sm font-semibold leading-none text-[#ffd86d]"
        >
          {data.badge}
        </div>

        <div className="space-y-6">
          <p
            data-block-id="hero-eyebrow-mobile"
            className="font-display text-right text-xs font-semibold uppercase tracking-[0.4em] text-white/45 lg:hidden"
          >
            {data.eyebrow}
          </p>
          <h1
            data-block-id="hero-title"
            className="max-w-[17ch] font-display text-[2.9rem] font-bold leading-[0.98] tracking-[-0.05em] text-white sm:text-[3.35rem] lg:text-[3.8rem]"
          >
            {data.title}
          </h1>
          <p
            data-block-id="hero-description"
            className="max-w-[36rem] text-lg leading-8 text-white/68 sm:text-xl"
          >
            {data.description}
          </p>
        </div>

        <div
          className="flex flex-col gap-4 sm:flex-row"
          data-block-id="hero-actions"
        >
          <button className="rounded-lg bg-[#f4c637] px-3.5 py-3 text-[0.96rem] font-semibold text-[#17140a] shadow-[0_18px_40px_rgba(244,198,55,0.28)] transition hover:-translate-y-1">
            {data.actions.primary}
          </button>
          <button className="rounded-lg border border-white/12 bg-white/4 px-3.5 py-3 text-[0.96rem] font-semibold text-white transition hover:border-white/25 hover:bg-white/8">
            {data.actions.secondary}
          </button>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/48">
          {data.trustItems.map((item) => (
            <span key={item} data-block-id={`trust-${item.toLowerCase().replaceAll(' ', '-')}`}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 self-end">
        <ProductCanvas hero={data} />
      </div>
    </SectionShell>
  )
}

export default HeroSection
