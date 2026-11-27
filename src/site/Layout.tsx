import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { ArrowRight, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { CONTACT, NAV, WA_HELLO, whatsappUrl } from './config'
import { SERVICES } from './data'
import { Btn, Container, Logo } from './ui'

/** Pages that open on a full-bleed photo slider, under a transparent header. */
const HERO_PATHS = ['/', '/services', '/notre-ferme', '/qualite', '/commander']
const MENU = [...NAV, { to: '/commander', label: 'Commander' }]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const solid = scrolled || open || !HERO_PATHS.includes(path)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="min-h-screen bg-white font-sans text-noir">
      <header className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${scrolled && !open ? '-translate-y-9' : ''}`}>
        {/* Utility bar: hidden once the visitor scrolls. */}
        <div className="h-9 bg-noir text-white">
          <Container className="flex h-full items-center justify-between gap-6 text-[11px] font-medium uppercase tracking-[0.14em]">
            <span className="hidden items-center gap-2 text-white/75 sm:flex">
              <MapPin size={13} strokeWidth={1.75} aria-hidden />
              Ferme avicole · {CONTACT.city}
            </span>
            <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
              {CONTACT.phones.map((p, i) => (
                <a key={p.tel} href={`tel:${p.tel}`} className={`tnum items-center gap-2 whitespace-nowrap transition-colors hover:text-white/70 ${i ? 'hidden md:flex' : 'flex'}`}>
                  <Phone size={12} strokeWidth={1.75} aria-hidden />
                  {p.label}
                </a>
              ))}
              <a href={whatsappUrl(WA_HELLO)} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition-colors hover:text-white/70">
                <MessageCircle size={13} strokeWidth={1.75} aria-hidden />
                WhatsApp
              </a>
            </div>
          </Container>
        </div>

        <div className={`border-b transition-colors duration-300 ${solid ? 'border-noir/10 bg-white text-noir' : 'border-white/20 bg-transparent text-white'}`}>
          <Container className="flex h-16 items-center justify-between gap-6 lg:h-[72px]">
            <Link to="/" aria-label="Ponte Plus Bénin, accueil" className="flex items-center gap-3">
              <Logo size={17} light={!solid} />
              <span className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.24em] sm:text-[14px]">Ponte Plus Bénin</span>
            </Link>

            <nav aria-label="Navigation principale" className="hidden items-center gap-10 lg:flex">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className="relative py-2 text-[12px] font-semibold uppercase tracking-[0.16em] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <span className="hidden sm:block">
                <Btn to="/commander" variant={solid ? 'dark' : 'outline-light'} className="h-11!">
                  Commander
                </Btn>
              </span>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="menu-mobile"
                aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                className="-mr-2 grid size-11 place-items-center lg:hidden"
              >
                {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
              </button>
            </div>
          </Container>
        </div>
      </header>

      {open && (
        <div id="menu-mobile" className="fixed inset-x-0 bottom-0 top-[100px] z-40 overflow-y-auto bg-white text-noir lg:hidden">
          <Container className="flex min-h-full flex-col py-6">
            <nav aria-label="Navigation mobile">
              {MENU.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className="flex items-center justify-between border-b border-noir/10 py-5 text-[28px] font-light tracking-[-0.02em] aria-[current=page]:font-normal"
                >
                  {n.label}
                  <ArrowRight size={22} strokeWidth={1.25} aria-hidden />
                </NavLink>
              ))}
            </nav>
            <div className="mt-auto pt-12">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-noir/55">Nous appeler</p>
              <ul className="mt-4 space-y-2">
                {CONTACT.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="tnum text-[20px]">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
              <Btn href={whatsappUrl(WA_HELLO)} external variant="whatsapp" icon={MessageCircle} className="mt-6 w-full">
                Écrire sur WhatsApp
              </Btn>
            </div>
          </Container>
        </div>
      )}

      <main>
        <Outlet />
      </main>

      <footer className="bg-noir text-white">
        <Container className="grid gap-10 border-b border-white/15 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/55">Ponte Plus Bénin</p>
            <p className="mt-4 max-w-[660px] text-balance text-[30px] font-light leading-[1.15] tracking-[-0.025em] sm:text-[42px]">
              Des œufs frais, de notre ferme à votre table.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Btn href={whatsappUrl(WA_HELLO)} external variant="whatsapp" icon={MessageCircle}>
              Écrire sur WhatsApp
            </Btn>
            <Btn to="/commander" variant="outline-light">
              Commander
            </Btn>
          </div>
        </Container>

        <Container className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.2fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <Logo size={18} light />
              <span className="text-[14px] font-semibold uppercase tracking-[0.24em]">Ponte Plus Bénin</span>
            </Link>
            <p className="mt-5 max-w-[300px] text-[14.5px] leading-[1.7] text-white/60">
              Ferme avicole de Parakou, au Nord-Bénin. Des œufs frais pour les familles, les commerces et les restaurants de la ville.
            </p>
          </div>
          <FooterCol title="Le site">
            {MENU.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </FooterCol>
          <FooterCol title="Nos services">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`} className="transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterCol>
          <FooterCol title="Nous contacter">
            {CONTACT.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="tnum flex items-center gap-3 whitespace-nowrap transition-colors hover:text-white">
                  <Phone size={15} strokeWidth={1.5} aria-hidden />
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href={whatsappUrl(WA_HELLO)} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-white">
                <MessageCircle size={15} strokeWidth={1.5} aria-hidden />
                WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={15} strokeWidth={1.5} aria-hidden />
              {CONTACT.city}
            </li>
          </FooterCol>
        </Container>

        <div className="border-t border-white/15">
          <Container className="flex flex-col gap-2 py-6 text-[11px] font-medium uppercase tracking-[0.16em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Ponte Plus Bénin</span>
            <span>Livraison à Parakou · Paiement à la livraison</span>
          </Container>
        </div>
      </footer>

      {/* Shown once the visitor scrolls, so it never covers the hero caption. */}
      {path !== '/commander' && (
        <a
          href={whatsappUrl(WA_HELLO)}
          target="_blank"
          rel="noreferrer"
          aria-label="Commander sur WhatsApp"
          tabIndex={scrolled ? undefined : -1}
          className={`fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2.5 bg-vert-deep px-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)] transition-[opacity,translate,background-color] duration-300 hover:bg-[#006233] ${
            scrolled ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
          }`}
        >
          <MessageCircle size={19} strokeWidth={1.75} aria-hidden />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}
      <ScrollRestoration />
    </div>
  )
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/45">{title}</h2>
      <ul className="mt-5 space-y-3 text-[15px] text-white/75">{children}</ul>
    </div>
  )
}
