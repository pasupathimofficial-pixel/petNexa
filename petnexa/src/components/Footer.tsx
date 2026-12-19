import Logo from './Logo'
import { NAV } from './Navbar'
import type { Route } from '../hooks/useRoute'

export default function Footer({ onNavigate }: { onNavigate: (r: Route) => void }) {
  return (
    <footer className="mt-20 bg-ink-900 text-ink-300">
      <div className="container-x flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo light />
          <p className="mt-3 text-sm">Vaccinations, emergency tags, shopping and community for pet parents. Built to work even without internet.</p>
        </div>
        <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3" aria-label="Footer">
          {NAV.map((n) => (
            <button key={n.route} onClick={() => onNavigate(n.route)} className="text-left transition hover:text-white">
              {n.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} Petnexa. Your data is saved securely to your account.</div>
    </footer>
  )
}
