import relampoLogo from '../assets/relampo-logo.png'

const footerLinks = [
  { id: 'linkedin', label: 'LinkedIn', icon: 'in' },
  { id: 'github', label: 'GitHub', icon: '{}' },
  { id: 'discord', label: 'Discord', icon: '()' },
  { id: 'instagram', label: 'Instagram', icon: '[]' },
  { id: 'youtube', label: 'YouTube', icon: '>>' },
  { id: 'docs', label: 'Docs', icon: '[]' },
]

function Footer() {
  return (
    <footer className="mt-24 border-t border-white/8 bg-[#060608]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="border-b border-white/8 pb-10">
          <p className="text-center text-xl font-medium tracking-[0.12em] text-white/80 sm:text-2xl">
            CONNECT WITH US
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {footerLinks.map((link) => (
              <a
                key={link.id}
                href="#"
                className="group flex flex-col items-center gap-3 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-[#f4c637]/20 bg-[#0d0d10] text-lg font-semibold text-[#f4c637] transition group-hover:-translate-y-0.5 group-hover:border-[#f4c637]/40">
                  {link.icon}
                </div>
                <span className="text-base text-white/65 transition group-hover:text-white sm:text-lg">
                  {link.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-center py-8 text-white/55">
          <div className="flex items-center gap-3 text-center">
            <img
              src={relampoLogo}
              alt="Relampo logo"
              className="h-6 w-6 rounded-[6px] object-cover"
            />
            <p className="text-lg text-white/60 sm:text-xl">
              &copy; 2026 Relampo · Performance testing made simple.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
