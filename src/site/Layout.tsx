import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Download, MapPin, Menu, MessageCircle, Phone, ShoppingBasket, X } from 'lucide-react'
import { CONTACT, NAV, PDF_URL, whatsappUrl } from './config'
import { Btn, Container, Logo, TriBar } from './ui'

const WA_HELLO = 'Bonjour PONTE PLUS BÉNIN, je souhaite commander des œufs.'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <div className="min-h-screen bg-white text-ink">
      <header className="sticky top-0 z-50 border-b border-ink/[0.07] bg-white/90 backdrop-blur-md">
        <Container className="flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Ponte Plus Bénin, accueil">
            <Logo size={20} />
            <span className="whitespace-nowrap font-display text-[16px] font-extrabold tracking-[-0.02em] sm:text-[18px]">Ponte Plus Bénin</span>
          </Link>
          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors ${isActive ? 'bg-paper text-ink' : 'text-ink/65 hover:text-ink'}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Btn to="/commander" icon={ShoppingBasket}>
                Commander
              </Btn>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="grid size-11 place-items-center rounded-full border border-ink/10 lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </Container>
        {open && (
          <div id="menu-mobile" className="border-t border-ink/[0.07] bg-white lg:hidden">
            <Container className="flex flex-col gap-1 py-4">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) => `rounded-[12px] px-4 py-3 text-[16px] font-medium ${isActive ? 'bg-paper text-ink' : 'text-ink/75'}`}
                >
                  {n.label}
                </NavLink>
              ))}
              <Btn to="/commander" icon={ShoppingBasket} className="mt-2">
                Commander mes œufs
              </Btn>
            </Container>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-ink text-white">
        <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <Logo size={22} light />
              <span className="font-display text-[19px] font-extrabold tracking-[-0.02em]">Ponte Plus Bénin</span>
            </Link>
            <p className="mt-4 max-w-[300px] font-display text-[20px] font-semibold leading-snug">Produire plus d'œufs, créer plus de valeur.</p>
            <TriBar className="mt-5 h-[5px] w-28 rounded-full" />
            <p className="mt-5 text-[14px] leading-relaxed text-white/60">Ferme moderne de poules pondeuses à Parakou, au cœur du Nord-Bénin.</p>
          </div>
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/50">Le site</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {[...NAV, { to: '/commander', label: 'Commander' }].map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-white/80 transition-colors hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/50">Contact</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-white/80">
              {CONTACT.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="flex items-center gap-2.5 transition-colors hover:text-white">
                    <Phone size={16} className="text-[#7CF5B4]" />
                    <span className="whitespace-nowrap">{p.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={whatsappUrl(WA_HELLO)} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <MessageCircle size={16} className="text-[#7CF5B4]" />
                  <span>
                    WhatsApp : <span className="whitespace-nowrap">{CONTACT.whatsappLabel}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={16} className="text-[#FF9AA7]" />
                {CONTACT.city}
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/50">Plan d'affaires</h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-white/70">Le projet complet en 29 pages : marché, poulailler, production, budget et rentabilité.</p>
            <Btn href={PDF_URL} download variant="ghost" icon={Download} className="mt-5">
              Télécharger le PDF
            </Btn>
          </div>
        </Container>
        <div className="border-t border-white/10">
          <Container className="flex flex-col gap-2 py-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Ponte Plus Bénin · Ferme avicole de Parakou</span>
            <span>Œufs frais livrés chaque semaine à Parakou</span>
          </Container>
        </div>
      </footer>

      <a
        href={whatsappUrl(WA_HELLO)}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-vert py-3 pl-4 pr-5 text-[14.5px] font-semibold text-white shadow-[0_10px_30px_rgb(0_166_86/0.4)] transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle size={20} />
        <span className="hidden sm:inline">Commander sur WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>
      <ScrollRestoration />
    </div>
  )
}
