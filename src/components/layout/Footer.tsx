import { Link } from 'react-router-dom'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone-400">
            Playground kreatif interaktif untuk manipulasi gambar, efek digital, dan seni generatif.
            Experiment. Distort. Create.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-500">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: '/studio', label: 'Studio' },
              { to: '/generative', label: 'Generative Lab' },
              { to: '/presets', label: 'Presets' },
              { to: '/projects', label: 'My Projects' },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-bone-400 transition-colors hover:text-acid-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-500">
            Local-first
          </p>
          <p className="mt-4 text-sm leading-relaxed text-bone-400">
            Gambar diproses di browser. Project yang tersimpan tetap di perangkat ini kecuali kamu
            mengekspornya.
          </p>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-bone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Glitch Lab. Dibuat untuk eksperimen.</p>
          <p className="font-mono uppercase tracking-[0.18em]">Create → Experiment → Export</p>
        </div>
      </div>
    </footer>
  )
}
