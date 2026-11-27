import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { CONTACT, NAV, WA_HELLO, whatsappUrl } from './config'
import { Btn, Container, Logo, TriBar } from './ui'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <div className="min-h-screen bg-white font-site text-night">
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
        <div className="glass mx-auto flex h-[64px] max-w-[1200px] items-center justify-between gap-4 rounded-full pl-5 pr-2">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Ponte Plus Bénin, accueil">
            <Logo size={19} />
            <span className="whitespace-nowrap text-[16px] font-bold tracking-[-0.02em] sm:text-[17px]">Ponte Plus Bénin</span>
          </Link>
          <nav aria-label="Navigation principale" className="hidden items-center gap-1 rounded-full bg-white/60 p-1 lg:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors ${isActive ? 'bg-night text-white' : 'text-night/70 hover:text-night'}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Btn to="/commander">Commander</Btn>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="grid size-12 place-items-center rounded-full bg-night text-white lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <div id="menu-mobile" className="glass mx-auto mt-2 max-w-[1200px] rounded-[28px] p-3 lg:hidden">
            <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
              {[...NAV, { to: '/commander', label: 'Commander' }].map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) => `rounded-[18px] px-4 py-3.5 text-[16px] font-medium ${isActive ? 'bg-night text-white' : 'text-night/80'}`}
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-dawn relative overflow-hidden border-t border-night/[0.06]">
        <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr_1.2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <Logo size={21} />
              <span className="text-[18px] font-bold tracking-[-0.02em]">Ponte Plus Bénin</span>
            </Link>
            <p className="mt-4 max-w-[300px] text-[20px] font-semibold leading-snug tracking-[-0.02em]">
              Produire plus d'œufs, <span className="serif-accent text-electric">créer plus de valeur.</span>
            </p>
            <TriBar className="mt-5 h-[4px] w-24 rounded-full" />
          </div>
          <div>
            <h2 className="text-[13px] font-semibold text-night/45">Le site</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {[...NAV, { to: '/commander', label: 'Commander' }].map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-night/75 transition-colors hover:text-night">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[13px] font-semibold text-night/45">Nous contacter</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-night/75">
              {CONTACT.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="flex items-center gap-2.5 transition-colors hover:text-night">
                    <Phone size={16} className="text-bleu" />
                    <span className="whitespace-nowrap">{p.label}</span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <MapPin size={16} className="text-rouge" />
                {CONTACT.city}
              </li>
            </ul>
          </div>
          <div className="glass rounded-[24px] p-5">
            <h2 className="text-[16px] font-semibold tracking-[-0.01em]">Une envie d'œufs frais ?</h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-night/60">Écrivez-nous sur WhatsApp, nous vous répondons rapidement.</p>
            <Btn href={whatsappUrl(WA_HELLO)} external variant="whatsapp" icon={MessageCircle} className="mt-4">
              WhatsApp
            </Btn>
          </div>
        </Container>
        <div className="border-t border-night/[0.06]">
          <Container className="flex flex-col gap-2 py-6 text-[13px] text-night/50 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Ponte Plus Bénin · Ferme avicole de Parakou</span>
            <span>Des œufs frais, livrés chez vous</span>
          </Container>
        </div>
      </footer>

      <a
        href={whatsappUrl(WA_HELLO)}
        target="_blank"
        rel="noreferrer"
        aria-label="Commander sur WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-vert py-3 pl-4 pr-5 text-[14.5px] font-semibold text-white shadow-[0_14px_34px_-8px_rgb(0_166_86/0.55)] transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle size={20} />
        <span className="hidden sm:inline">Commander sur WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>
      <ScrollRestoration />
    </div>
  )
}
