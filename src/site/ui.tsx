import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { img } from '../doc/assets'

export { Logo, TriBar } from '../doc/ui'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>
}

type Tone = 'white' | 'dawn' | 'aurora' | 'night'
const TONES: Record<Tone, string> = {
  white: 'bg-white text-night',
  dawn: 'bg-dawn text-night',
  aurora: 'bg-aurora text-white',
  night: 'bg-night text-white',
}

export function Section({ id, children, tone = 'white', className = '' }: { id?: string; children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <section id={id} className={`relative scroll-mt-28 overflow-hidden py-20 sm:py-28 ${TONES[tone]} ${className}`}>
      {children}
    </section>
  )
}

/** Soft coloured light behind glass surfaces. */
export function Glow({ className = '', color = '#7b5cff' }: { className?: string; color?: string }) {
  return <span aria-hidden className={`pointer-events-none absolute rounded-full opacity-60 blur-[90px] ${className}`} style={{ background: color }} />
}

export function Badge({ children, light = false, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium ${light ? 'glass-dark text-white' : 'glass text-night/80'} ${className}`}
    >
      <span className={`size-1.5 rounded-full ${light ? 'bg-[#7CF5B4]' : 'bg-bleu'}`} />
      {children}
    </span>
  )
}

/** Serif italic highlight inside a heading. */
export function Accent({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <span className={`serif-accent ${light ? 'text-dawn' : 'text-electric'} pr-[0.04em]`}>{children}</span>
}

export function Title({
  children,
  as: Tag = 'h2',
  size = 'lg',
  className = '',
}: {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  size?: 'xl' | 'lg' | 'md'
  className?: string
}) {
  const sizes = {
    xl: 'text-[44px] leading-[1.02] sm:text-[64px] lg:text-[78px]',
    lg: 'text-[34px] leading-[1.06] sm:text-[48px]',
    md: 'text-[26px] leading-[1.12] sm:text-[32px]',
  }
  return <Tag className={`font-site font-semibold tracking-[-0.035em] ${sizes[size]} ${className}`}>{children}</Tag>
}

export function Lead({ children, light = false, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  return <p className={`text-[16.5px] leading-[1.7] sm:text-[18px] ${light ? 'text-white/80' : 'text-night/65'} ${className}`}>{children}</p>
}

export function SectionHead({
  badge,
  title,
  lead,
  light = false,
  center = false,
  className = '',
}: {
  badge: string
  title: ReactNode
  lead?: ReactNode
  light?: boolean
  center?: boolean
  className?: string
}) {
  return (
    <div className={`max-w-[720px] ${center ? 'mx-auto text-center' : ''} ${className}`}>
      <Badge light={light}>{badge}</Badge>
      <Title className="mt-5">{title}</Title>
      {lead && (
        <Lead light={light} className="mt-5">
          {lead}
        </Lead>
      )}
    </div>
  )
}

type BtnVariant = 'dark' | 'light' | 'glass' | 'whatsapp' | 'outline'
const BTN: Record<BtnVariant, { box: string; dot: string }> = {
  dark: { box: 'bg-night text-white hover:bg-[#1a2060]', dot: 'bg-white/15 text-white' },
  light: { box: 'bg-white text-night hover:bg-mist', dot: 'bg-night text-white' },
  glass: { box: 'glass-dark text-white hover:bg-white/20', dot: 'bg-white/20 text-white' },
  whatsapp: { box: 'bg-vert text-white hover:bg-vert-deep', dot: 'bg-white/20 text-white' },
  outline: { box: 'border border-night/12 bg-white text-night hover:border-night/30', dot: 'bg-mist text-bleu' },
}

/** Pill button with a round arrow badge. */
export function Btn({
  to,
  href,
  external = false,
  variant = 'dark',
  icon: Icon,
  children,
  className = '',
}: {
  to?: string
  href?: string
  external?: boolean
  variant?: BtnVariant
  icon?: LucideIcon
  children: ReactNode
  className?: string
}) {
  const v = BTN[variant]
  const cls = `group inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bleu ${v.box} ${className}`
  const inner = (
    <>
      <span className="py-2">{children}</span>
      <span className={`grid size-10 place-items-center rounded-full transition-transform group-hover:rotate-45 ${v.dot}`}>
        {Icon ? <Icon size={18} strokeWidth={2.2} /> : <ArrowUpRight size={18} strokeWidth={2.2} />}
      </span>
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {inner}
    </a>
  )
}

export function TextLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2 text-[15px] font-semibold ${light ? 'text-white' : 'text-bleu'}`}>
      {children}
      <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

const TILE = {
  blue: 'from-[#2340ff] to-[#7b5cff]',
  pink: 'from-[#c86bff] to-[#ff7ab6]',
  peach: 'from-[#ff8a5c] to-[#ffb020]',
  green: 'from-[#00a656] to-[#3fd6a0]',
  red: 'from-[#e8132e] to-[#ff7a59]',
}
export type TileTone = keyof typeof TILE

/** Gradient icon square. */
export function IconTile({ icon: Icon, tone = 'blue', size = 46 }: { icon: LucideIcon; tone?: TileTone; size?: number }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-[14px] bg-gradient-to-br text-white shadow-[0_10px_24px_-10px_rgb(35_64_255/0.6)] ${TILE[tone]}`}
      style={{ width: size, height: size }}
    >
      <Icon size={size * 0.46} strokeWidth={2.1} />
    </span>
  )
}

export function GlassCard({ children, className = '', dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  return <div className={`rounded-[28px] ${dark ? 'glass-dark' : 'glass'} ${className}`}>{children}</div>
}

/** Card with an illustrated 3D-glass header, title, text and link. */
export function ServiceCard({ image, title, children, to, tag }: { image: string; title: string; children: ReactNode; to: string; tag?: string }) {
  return (
    <Link
      to={to}
      className="group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_1px_0_rgb(11_16_51/0.04),0_24px_50px_-30px_rgb(11_16_51/0.35)] ring-1 ring-night/[0.06] transition-transform hover:-translate-y-1"
    >
      <div className="relative aspect-[5/4] overflow-hidden bg-[#d6dae2]">
        <img src={img(image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
        {tag && <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-[12px] font-semibold text-night/80">{tag}</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-site text-[20px] font-semibold tracking-[-0.02em] text-night">{title}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-[1.65] text-night/65">{children}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-[14.5px] font-semibold text-bleu">
          En savoir plus
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

export function Photo({
  name,
  alt,
  className = '',
  pos = 'center',
  rounded = 'rounded-[28px]',
  eager = false,
  children,
}: {
  name: string
  alt: string
  className?: string
  pos?: string
  rounded?: string
  eager?: boolean
  children?: ReactNode
}) {
  return (
    <figure className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden bg-cloud ${rounded} ${className}`}>
      <img src={img(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos }} />
      {children}
    </figure>
  )
}

/** Photo with a frosted caption panel. */
export function PhotoCard({
  name,
  alt,
  title,
  sub,
  pos,
  className = '',
}: {
  name: string
  alt: string
  title: ReactNode
  sub?: ReactNode
  pos?: string
  className?: string
}) {
  return (
    <Photo name={name} alt={alt} pos={pos} className={className}>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/55 to-transparent" />
      <figcaption className="glass-dark absolute inset-x-3 bottom-3 rounded-[20px] p-4 text-white">
        <div className="font-site text-[17px] font-semibold tracking-[-0.01em]">{title}</div>
        {sub && <div className="mt-0.5 text-[13.5px] text-white/80">{sub}</div>}
      </figcaption>
    </Photo>
  )
}

/** Glass chip floating over imagery. */
export function FloatChip({ icon, tone = 'blue', title, sub, className = '' }: { icon: LucideIcon; tone?: TileTone; title: ReactNode; sub?: ReactNode; className?: string }) {
  return (
    <div className={`glass absolute z-10 flex items-center gap-3 rounded-[20px] py-3 pl-3 pr-5 ${className}`}>
      <IconTile icon={icon} tone={tone} size={40} />
      <div>
        <div className="font-site text-[15px] font-semibold leading-tight text-night">{title}</div>
        {sub && <div className="mt-0.5 text-[12.5px] text-night/60">{sub}</div>}
      </div>
    </div>
  )
}

export type HeroFeature = { icon: LucideIcon; title: string; sub: string }

/** Full-bleed photographic hero with glass details. */
export function PhotoHero({
  image,
  alt,
  pos = 'center',
  mobilePos,
  badge,
  title,
  lead,
  actions,
  aside,
  features,
  light = false,
}: {
  image: string
  alt: string
  pos?: string
  mobilePos?: string
  badge: string
  title: ReactNode
  lead: ReactNode
  actions?: ReactNode
  aside?: ReactNode
  features?: HeroFeature[]
  light?: boolean
}) {
  return (
    <section className={`relative flex min-h-[720px] flex-col overflow-hidden lg:min-h-[820px] ${light ? 'bg-mist text-night' : 'bg-night text-white'}`}>
      <img src={img(image)} alt={alt} className="absolute inset-0 hidden h-full w-full object-cover sm:block" style={{ objectPosition: pos }} />
      <img src={img(image)} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover sm:hidden" style={{ objectPosition: mobilePos ?? pos }} />
      {light ? (
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(246_247_255/0.92)_0%,rgb(246_247_255/0.55)_55%,rgb(246_247_255/0.2)_100%)] lg:bg-[linear-gradient(90deg,rgb(246_247_255/0.96)_0%,rgb(246_247_255/0.7)_42%,rgb(246_247_255/0)_70%)]" />
      ) : (
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_16_51/0.7)_0%,rgb(11_16_51/0.35)_55%,rgb(11_16_51/0.7)_100%)] lg:bg-[linear-gradient(90deg,rgb(11_16_51/0.8)_0%,rgb(11_16_51/0.4)_48%,rgb(11_16_51/0)_74%),linear-gradient(0deg,rgb(11_16_51/0.55)_0%,transparent_30%)]" />
      )}
      <Container className="relative flex flex-1 flex-col pb-8 pt-36 sm:pt-44">
        <div className="flex flex-1 items-start justify-between gap-10">
          <div className="max-w-[640px]">
            <Badge light={!light}>{badge}</Badge>
            <Title as="h1" size="xl" className="mt-6">
              {title}
            </Title>
            <Lead light={!light} className="mt-6 max-w-[540px]">
              {lead}
            </Lead>
            {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {aside && <div className="hidden pt-4 lg:block">{aside}</div>}
        </div>
        {features && (
          <div className={`mt-14 grid grid-cols-2 gap-1 rounded-[26px] p-2 sm:gap-3 sm:p-3 lg:grid-cols-4 ${light ? 'glass' : 'glass-dark'}`}>
            {features.map((f) => (
              <div key={f.title} className="flex items-center gap-2.5 rounded-[18px] px-2 py-2 sm:gap-3 sm:px-3 sm:py-2.5">
                <span className={`hidden size-11 shrink-0 place-items-center rounded-full sm:grid ${light ? 'bg-white text-bleu' : 'bg-white/15 text-white'}`}>
                  <f.icon size={19} strokeWidth={2} />
                </span>
                <div>
                  <div className="text-[13.5px] font-semibold leading-tight sm:text-[14.5px]">{f.title}</div>
                  <div className={`mt-0.5 text-[12px] leading-snug sm:text-[13px] ${light ? 'text-night/60' : 'text-white/70'}`}>{f.sub}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}

/** Gradient hero built around a 3D glass render. */
export function AuroraHero({
  image,
  badge,
  title,
  lead,
  actions,
  children,
}: {
  image?: string
  badge: string
  title: ReactNode
  lead: ReactNode
  actions?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="bg-aurora relative overflow-hidden text-white">
      {image && <img src={img(image)} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-95" />}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(35_32_160/0.55)_0%,rgb(35_32_160/0.15)_50%,transparent_75%)]" />
      <Container className="relative pb-20 pt-40 sm:pb-28 sm:pt-48">
        <div className="max-w-[640px]">
          <Badge light>{badge}</Badge>
          <Title as="h1" size="xl" className="mt-6">
            {title}
          </Title>
          <Lead light className="mt-6 max-w-[540px]">
            {lead}
          </Lead>
          {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
        {children}
      </Container>
    </section>
  )
}

/** Rounded gradient call-to-action band. */
export function CtaBand({ image, title, lead, actions }: { image?: string; title: ReactNode; lead: ReactNode; actions: ReactNode }) {
  return (
    <div className="bg-aurora relative overflow-hidden rounded-[32px] text-white shadow-[0_40px_80px_-40px_rgb(74_53_255/0.7)]">
      {image && <img src={img(image)} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[80%_center]" />}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(35_32_160/0.5)_0%,transparent_60%)]" />
      <div className="relative max-w-[600px] px-7 py-14 sm:px-12 sm:py-16">
        <Title>{title}</Title>
        <Lead light className="mt-4">
          {lead}
        </Lead>
        <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
      </div>
    </div>
  )
}

export function CheckList({ items, light = false }: { items: ReactNode[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((t, i) => (
        <li key={i} className={`flex items-start gap-3 text-[15.5px] leading-[1.55] ${light ? 'text-white/85' : 'text-night/75'}`}>
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2340ff] to-[#7b5cff] text-white">
            <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
              <path d="M2.5 6.2 5 8.6 9.6 3.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {t}
        </li>
      ))}
    </ul>
  )
}
