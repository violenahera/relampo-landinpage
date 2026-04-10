import relampoLogo from '../assets/relampo-logo.png'

function Navbar({ data }) {
  return (
    <header
      data-section-id={data.id}
      className="glass-panel animate-fade-in rounded-2xl px-4 py-3 sm:px-6"
    >
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-3" data-block-id="brand">
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-[#f2c63d]/25 bg-[#111114] shadow-[0_0_30px_rgba(255,196,25,0.12)]">
            <img
              src={relampoLogo}
              alt="Relampo logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="font-display text-2xl font-bold uppercase tracking-[0.24em] text-white">
              {data.brand.name}
            </p>
            <p className="text-xs text-white/45">{data.brand.tagline}</p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-sm text-white/78 lg:flex">
          {data.items.map((item) => (
            <a
              key={item}
              href="#"
              data-block-id={`nav-${item.toLowerCase()}`}
              className="transition hover:text-[#f4c637]"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3" data-block-id="actions">
          <button className="rounded-lg border border-white/12 px-4 py-2 text-sm font-medium text-white/88 transition hover:border-[#f4c637]/50 hover:text-white">
            {data.actions.secondary}
          </button>
          <button className="rounded-lg bg-[#f4c637] px-4 py-2 text-sm font-semibold text-[#17140a] shadow-[0_14px_30px_rgba(244,198,55,0.25)] transition hover:-translate-y-0.5">
            {data.actions.primary}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
