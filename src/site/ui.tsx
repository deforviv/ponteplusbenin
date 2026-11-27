import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Plus, type LucideIcon } from 'lucide-react'
import { img } from '../doc/assets'

export { Logo } from '../doc/ui'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
}

/* Colour panels: neutrals plus the card colours. */
export type Tone = 'blanc' | 'pierre' | 'sable' | 'noir' | 'nuit' | 'terre' | 'sauge' | 'sauge-clair' | 'jaune' | 'carmin' | 'foret' | 'bleu'

export const TONE: Record<Tone, string> = {
  blanc: 'bg-white text-noir',
  pierre: 'bg-pierre text-noir',
  sable: 'bg-sable text-noir',
  noir: 'bg-noir text-white',
  nuit: 'bg-nuit text-white',
  terre: 'bg-terre text-white',
  sauge: 'bg-sauge text-white',
  'sauge-clair': 'bg-sauge-clair text-noir',
  jaune: 'bg-jaune text-noir',
  carmin: 'bg-carmin text-white',
  foret: 'bg-foret text-white',
  bleu: 'bg-bleu text-white',
}

const LIGHT_TONES: Tone[] = ['blanc', 'pierre', 'sable', 'sauge-clair', 'jaune']
export const isDark = (t: Tone) => !LIGHT_TONES.includes(t)

/* Typography */

export function Eyebrow({ children, as: Tag = 'p', className = '' }: { children: ReactNode; as?: 'p' | 'h1' | 'h2' | 'h3' | 'span'; className?: string }) {
  return <Tag className={`text-[12px] font-semibold uppercase leading-[1.5] tracking-[0.2em] ${className}`}>{children}</Tag>
}

export function Heading({
  children,
  as: Tag = 'h2',
  size = 'lg',
  className = '',
}: {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'p'
  size?: 'xl' | 'lg' | 'md' | 'sm'
  className?: string
}) {
  const sizes = {
    xl: 'text-[40px] leading-[1.04] sm:text-[56px] lg:text-[72px]',
    lg: 'text-[32px] leading-[1.1] sm:text-[42px] lg:text-[50px]',
    md: 'text-[26px] leading-[1.18] sm:text-[30px]',
    sm: 'text-[21px] leading-[1.25] sm:text-[23px]',
  }
  return <Tag className={`text-balance font-light tracking-[-0.025em] ${sizes[size]} ${className}`}>{children}</Tag>
}

export function Lead({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[16px] leading-[1.75] opacity-80 sm:text-[17px] ${className}`}>{children}</p>
}

/* Actions */

type LinkProps = { to?: string; href?: string; external?: boolean }

export type BtnVariant = 'dark' | 'light' | 'outline' | 'outline-light' | 'whatsapp'
const BTN: Record<BtnVariant, string> = {
  dark: 'bg-noir text-white hover:bg-noir/85',
  light: 'bg-white text-noir hover:bg-pierre',
  outline: 'border border-noir text-noir hover:bg-noir hover:text-white',
  'outline-light': 'border border-white/80 text-white hover:border-white hover:bg-white hover:text-noir',
  whatsapp: 'bg-vert-deep text-white hover:bg-[#006233]',
}

export function Btn({
  children,
  to,
  href,
  external,
  variant = 'dark',
  icon: Icon = ArrowRight,
  type = 'button',
  className = '',
}: LinkProps & {
  children: ReactNode
  variant?: BtnVariant
  icon?: LucideIcon
  type?: 'button' | 'submit'
  className?: string
}) {
  const cls = `group inline-flex h-12 shrink-0 items-center justify-center gap-3 px-6 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${BTN[variant]} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      <Icon size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5" />
    </>
  )
  if (to)
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    )
  if (href)
    return (
      <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className={cls}>
        {inner}
      </a>
    )
  return (
    <button type={type} className={cls}>
      {inner}
    </button>
  )
}

const LINK_CLS = 'inline-flex items-center gap-2.5 border-b border-current pb-1.5 text-[12px] font-semibold uppercase tracking-[0.16em]'

function LinkArrow() {
  return <ArrowRight size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
}

/** Underlined "Découvrir →" style link. */
export function TextLink({ children, to, href, external, className = '' }: LinkProps & { children: ReactNode; className?: string }) {
  const cls = `group ${LINK_CLS} ${className}`
  if (to)
    return (
      <Link to={to} className={cls}>
        {children}
        <LinkArrow />
      </Link>
    )
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className={cls}>
      {children}
      <LinkArrow />
    </a>
  )
}

/* Imagery */

export function Photo({
  name,
  alt,
  className = '',
  pos = 'center',
  eager = false,
  zoom = false,
  children,
}: {
  name: string
  alt: string
  className?: string
  pos?: string
  eager?: boolean
  zoom?: boolean
  children?: ReactNode
}) {
  return (
    <figure className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden bg-sable ${className}`}>
      <img
        src={img(name)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${zoom ? 'transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]' : ''}`}
        style={{ objectPosition: pos }}
      />
      {children}
    </figure>
  )
}

/* Hero slider */

export type Slide = {
  image: string
  alt: string
  /** object-position from the sm breakpoint up */
  pos?: string
  /** object-position on phones */
  mobilePos?: string
  eyebrow: string
  title: ReactNode
  text?: ReactNode
  cta?: { label: string } & LinkProps
}

const SLIDE_MS = 6500

function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Full-bleed hero that crossfades between photos on its own.
 * No previous/next/pause controls: it pauses while hovered or focused and while the tab is hidden,
 * and stays on the first slide when the visitor prefers reduced motion.
 */
export function HeroSlider({ label, slides, size = 'page' }: { label: string; slides: Slide[]; size?: 'home' | 'page' | 'short' }) {
  const [{ active, prev, cycle }, setState] = useState({
    active: 0,
    prev: -1,
    cycle: 0,
  })
  const [hold, setHold] = useState(false)
  const [hidden, setHidden] = useState(false)
  const reduced = useReducedMotion()
  const auto = !reduced && slides.length > 1
  const paused = hold || hidden

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // A timer drives the slides; pausing keeps the time left so the progress line and the timer stay in step.
  const remaining = useRef(SLIDE_MS)
  useEffect(() => {
    if (!auto || paused) return
    let fired = false
    const started = performance.now()
    const id = window.setTimeout(() => {
      fired = true
      remaining.current = SLIDE_MS
      setState((s) => ({ active: (s.active + 1) % slides.length, prev: s.active, cycle: s.cycle + 1 }))
    }, remaining.current)
    return () => {
      window.clearTimeout(id)
      if (!fired) remaining.current = Math.max(0, remaining.current - (performance.now() - started))
    }
  }, [auto, paused, cycle, slides.length])

  const heights = {
    home: 'h-[100svh] min-h-[620px] max-h-[1080px]',
    page: 'h-[82svh] min-h-[560px] max-h-[880px]',
    short: 'h-[66svh] min-h-[520px] max-h-[720px]',
  }
  const slide = slides[active]

  return (
    <section
      aria-roledescription="carrousel"
      aria-label={label}
      className={`relative isolate overflow-hidden bg-noir text-white ${heights[size]}`}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false)
      }}
    >
      {slides.map((s, i) => {
        const on = i === active
        const leaving = i === prev
        // The incoming slide fades in above the previous one; idle slides hide instantly underneath.
        const layer = on ? 'z-[2] opacity-100 transition-opacity duration-[1400ms] ease-in-out' : leaving ? 'z-[1] opacity-100' : 'z-0 opacity-0'
        // A new key restarts the zoom each time a slide becomes active; the leaving slide keeps its key.
        const zoomKey = on ? `a${cycle}` : leaving ? `a${cycle - 1}` : 'idle'
        return (
          <div key={s.image} aria-hidden={!on} className={`absolute inset-0 ${layer}`}>
            <img
              key={zoomKey}
              src={img(s.image)}
              alt={on ? s.alt : ''}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : undefined}
              className={`h-full w-full object-cover object-[var(--pos-m)] sm:object-[var(--pos)] ${(on || leaving) && auto ? 'animate-kenburns' : ''}`}
              style={
                {
                  '--pos': s.pos ?? 'center',
                  '--pos-m': s.mobilePos ?? s.pos ?? 'center',
                } as CSSProperties
              }
            />
          </div>
        )
      })}

      {/* Legibility: darker at the top for the header, at the bottom and on the left for the caption. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(180deg,rgb(0_0_0/0.5)_0%,rgb(0_0_0/0)_24%,rgb(0_0_0/0)_42%,rgb(0_0_0/0.68)_100%),linear-gradient(90deg,rgb(0_0_0/0.38)_0%,rgb(0_0_0/0)_62%)]"
      />

      <Container className="relative z-[4] flex h-full flex-col justify-end pb-8 pt-32 sm:pb-10">
        <div key={cycle} className="max-w-[780px] animate-rise">
          <Eyebrow className="text-white/85">{slide.eyebrow}</Eyebrow>
          <p className="mt-4 text-balance text-[38px] font-light leading-[1.05] tracking-[-0.03em] sm:text-[54px] lg:text-[68px]">{slide.title}</p>
          {slide.text && <p className="mt-5 max-w-[560px] text-[16px] leading-[1.65] text-white/85 sm:text-[18px]">{slide.text}</p>}
          {slide.cta && (
            <div className="mt-8">
              <Btn to={slide.cta.to} href={slide.cta.href} external={slide.cta.external} variant="light">
                {slide.cta.label}
              </Btn>
            </div>
          )}
        </div>

        <div className="mt-10 flex items-center justify-between gap-6 border-t border-white/25 pt-5 sm:mt-14">
          <Eyebrow as="h1" className="text-white/80">
            {label}
          </Eyebrow>
          {auto && (
            <div aria-hidden className="flex items-center gap-4">
              <span className="tnum hidden text-[12px] font-medium tracking-[0.16em] text-white/80 sm:inline">
                {pad(active + 1)} / {pad(slides.length)}
              </span>
              <div className="flex gap-2">
                {slides.map((s, i) => (
                  <span key={s.image} className="relative h-[2px] w-8 overflow-hidden bg-white/30 sm:w-14">
                    <span
                      key={i === active ? cycle : 'still'}
                      className="absolute inset-0 origin-left bg-white"
                      style={
                        i === active
                          ? {
                              animation: `hero-progress ${SLIDE_MS}ms linear forwards`,
                              animationPlayState: paused ? 'paused' : 'running',
                            }
                          : { transform: `scaleX(${i < active ? 1 : 0})` }
                      }
                    />
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}

/* Layout blocks */

export function Section({ id, tone = 'blanc', className = '', children }: { id?: string; tone?: Tone; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-36 py-20 sm:py-28 ${TONE[tone]} ${className}`}>
      {children}
    </section>
  )
}

export function SectionHead({ eyebrow, title, text, action, className = '' }: { eyebrow: string; title: ReactNode; text?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-16 ${className}`}>
      <div className="max-w-[780px]">
        <Eyebrow className="opacity-70">{eyebrow}</Eyebrow>
        <Heading className="mt-4">{title}</Heading>
        {text && <Lead className="mt-5 max-w-[640px]">{text}</Lead>}
      </div>
      {action && <div className="shrink-0 lg:pb-2">{action}</div>}
    </div>
  )
}

/** Full-bleed 50/50 band: photo on one side, coloured content panel on the other. */
export function Split({
  id,
  image,
  alt,
  pos,
  tone = 'blanc',
  reverse = false,
  children,
}: {
  id?: string
  image: string
  alt: string
  pos?: string
  tone?: Tone
  reverse?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className={`grid scroll-mt-36 lg:grid-cols-2 ${TONE[tone]}`}>
      <Photo name={image} alt={alt} pos={pos} className={`min-h-[380px] sm:min-h-[520px] lg:min-h-[700px] ${reverse ? 'lg:order-2' : ''}`} />
      <div className="flex items-center px-5 py-16 sm:px-12 sm:py-20 lg:py-24 xl:px-20">
        <div className="w-full max-w-[560px]">{children}</div>
      </div>
    </section>
  )
}

/** Full-width photograph with a solid text box laid over its lower corner. */
export function Banner({
  id,
  image,
  alt,
  pos,
  tone = 'blanc',
  align = 'left',
  children,
}: {
  id?: string
  image: string
  alt: string
  pos?: string
  tone?: Tone
  align?: 'left' | 'right'
  children: ReactNode
}) {
  return (
    <section id={id} className="relative scroll-mt-36">
      <Photo name={image} alt={alt} pos={pos} className="h-[340px] sm:h-[520px] lg:h-[760px]" />
      <div className="lg:absolute lg:inset-0 lg:flex lg:items-end lg:pb-16">
        <Container className={`flex ${align === 'right' ? 'lg:justify-end' : ''}`}>
          <div className={`relative -mt-16 w-full p-8 sm:-mt-24 sm:p-10 lg:mt-0 lg:max-w-[540px] lg:p-12 ${TONE[tone]}`}>{children}</div>
        </Container>
      </div>
    </section>
  )
}

/** Large centred sentence. */
export function Statement({ eyebrow, tone = 'pierre', children }: { eyebrow: string; tone?: Tone; children: ReactNode }) {
  return (
    <section className={`py-24 sm:py-32 ${TONE[tone]}`}>
      <Container className="max-w-[1120px] text-center">
        <Eyebrow className="opacity-70">{eyebrow}</Eyebrow>
        <p className="mx-auto mt-7 text-balance text-[28px] font-light leading-[1.28] tracking-[-0.02em] sm:text-[38px] lg:text-[46px]">{children}</p>
      </Container>
    </section>
  )
}

/** Photo above a coloured panel; the whole card links when `to` or `href` is set. */
export function ColorCard({
  id,
  image,
  alt,
  pos,
  tone,
  eyebrow,
  title,
  text,
  to,
  href,
  external,
  link = 'Découvrir',
  ratio = 'aspect-[4/3]',
  className = '',
}: LinkProps & {
  id?: string
  image: string
  alt: string
  pos?: string
  tone: Tone
  eyebrow?: string
  title: ReactNode
  text?: ReactNode
  link?: string
  ratio?: string
  className?: string
}) {
  const body = (
    <>
      <Photo name={image} alt={alt} pos={pos} zoom className={ratio} />
      <div className={`flex flex-1 flex-col p-7 sm:p-8 ${TONE[tone]}`}>
        {eyebrow && <Eyebrow className="opacity-75">{eyebrow}</Eyebrow>}
        <h3 className={`${eyebrow ? 'mt-3' : ''} text-balance text-[24px] font-light leading-[1.2] tracking-[-0.02em] sm:text-[26px]`}>{title}</h3>
        {text && <p className="mt-3 text-[15px] leading-[1.65] opacity-85">{text}</p>}
        {(to || href) && (
          <span className="mt-auto pt-8">
            <span className={LINK_CLS}>
              {link}
              <LinkArrow />
            </span>
          </span>
        )}
      </div>
    </>
  )
  const cls = `group flex scroll-mt-36 flex-col ${className}`
  if (to)
    return (
      <Link id={id} to={to} className={cls}>
        {body}
      </Link>
    )
  if (href)
    return (
      <a id={id} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className={cls}>
        {body}
      </a>
    )
  return (
    <article id={id} className={cls}>
      {body}
    </article>
  )
}

/** Solid coloured tile with a line icon. */
export function Tile({
  icon: Icon,
  tone,
  title,
  text,
  kicker,
  to,
  className = '',
}: {
  icon?: LucideIcon
  tone: Tone
  title: ReactNode
  text?: ReactNode
  kicker?: string
  to?: string
  className?: string
}) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        {Icon && <Icon size={34} strokeWidth={1.25} aria-hidden />}
        {kicker && <span className="tnum text-[12px] font-semibold tracking-[0.16em] opacity-70">{kicker}</span>}
      </div>
      <div className="mt-auto pt-12">
        <h3 className="text-balance text-[22px] font-light leading-[1.22] tracking-[-0.02em] sm:text-[24px]">{title}</h3>
        {text && <p className="mt-3 text-[15px] leading-[1.65] opacity-85">{text}</p>}
        {to && (
          <span className={`mt-7 ${LINK_CLS}`}>
            Découvrir
            <LinkArrow />
          </span>
        )}
      </div>
    </>
  )
  const cls = `group flex min-h-[260px] flex-col p-7 sm:p-8 ${TONE[tone]} ${className}`
  return to ? (
    <Link to={to} className={`${cls} transition-[filter] duration-300 hover:brightness-[1.06]`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

/** List of short facts separated by thin rules. */
export function Facts({ items, className = '' }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`border-t border-current/20 ${className}`}>
      {items.map((t, i) => (
        <li key={i} className="flex items-baseline gap-5 border-b border-current/20 py-4 text-[16px] leading-[1.5]">
          <span className="tnum text-[12px] font-semibold tracking-[0.16em] opacity-60">{pad(i + 1)}</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

/** Sticky in-page navigation shown under the header. */
export function InPageNav({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="Dans cette page" className="sticky top-16 z-30 border-b border-noir/10 bg-white lg:top-[72px]">
      <Container className="flex gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it) => (
          <a
            key={it.id}
            href={`#${it.id}`}
            className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-[18px] text-[12px] font-semibold uppercase tracking-[0.16em] text-noir/55 transition-colors hover:border-noir hover:text-noir"
          >
            {it.label}
          </a>
        ))}
      </Container>
    </nav>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-noir/15">
      {items.map((x) => (
        <details key={x.q} className="group border-b border-noir/15">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] leading-[1.4] tracking-[-0.01em] sm:text-[20px] [&::-webkit-details-marker]:hidden">
            {x.q}
            <Plus size={20} strokeWidth={1.5} aria-hidden className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="-mt-1 max-w-[720px] pb-7 pr-10 text-[15.5px] leading-[1.75] text-noir/70">{x.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Closing call-to-action band in a solid colour. */
export function CtaBand({ tone = 'jaune', eyebrow, title, text, children }: { tone?: Tone; eyebrow: string; title: ReactNode; text?: ReactNode; children: ReactNode }) {
  return (
    <section className={TONE[tone]}>
      <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div>
          <Eyebrow className="opacity-75">{eyebrow}</Eyebrow>
          <Heading className="mt-4">{title}</Heading>
          {text && <Lead className="mt-5 max-w-[620px]">{text}</Lead>}
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">{children}</div>
      </Container>
    </section>
  )
}
