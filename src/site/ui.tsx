import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { LucideIcon } from 'lucide-react'
import { img } from '../doc/assets'
import { A, type Accent } from '../doc/ui'

export { A, HEX, Logo, TriBar, fcfa, type Accent } from '../doc/ui'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>
}

type Tone = 'white' | 'paper' | 'ink' | 'bleu'
const TONES: Record<Tone, string> = {
  white: 'bg-white text-ink',
  paper: 'bg-paper text-ink',
  ink: 'bg-ink text-white',
  bleu: 'bg-bleu text-white',
}

export function Section({ id, children, tone = 'white', className = '' }: { id?: string; children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-28 py-20 sm:py-24 ${TONES[tone]} ${className}`}>
      {children}
    </section>
  )
}

export function Eyebrow({ children, accent, light = false, className = '' }: { children: ReactNode; accent: Accent; light?: boolean; className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.2em] ${light ? 'text-white/85' : A[accent].text} ${className}`}>
      <span className={`h-[3px] w-6 rounded-full ${light && accent === 'ink' ? 'bg-white' : A[accent].bg}`} />
      {children}
    </div>
  )
}

export function SectionTitle({
  num,
  eyebrow,
  title,
  intro,
  accent,
  light = false,
  className = '',
}: {
  num?: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  accent: Accent
  light?: boolean
  className?: string
}) {
  return (
    <div className={`max-w-[760px] ${className}`}>
      {num && (
        <div className={`mb-5 font-display text-[64px] font-extrabold leading-[0.78] tracking-[-0.06em] sm:text-[84px] ${light ? 'text-white/25' : A[accent].text}`}>
          {num}
        </div>
      )}
      <Eyebrow accent={accent} light={light}>
        {eyebrow}
      </Eyebrow>
      <h2 className="mt-3 font-display text-[32px] font-bold leading-[1.04] tracking-[-0.03em] sm:text-[44px]">{title}</h2>
      {intro && <p className={`mt-5 text-[16px] leading-[1.7] sm:text-[17px] ${light ? 'text-white/75' : 'text-ink/70'}`}>{intro}</p>}
    </div>
  )
}

export function Text({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[15.5px] leading-[1.75] text-ink/75 ${className}`}>{children}</p>
}

export function Strong({ children, accent }: { children: ReactNode; accent?: Accent }) {
  return <strong className={`font-semibold ${accent ? A[accent].text : 'text-ink'}`}>{children}</strong>
}

type BtnVariant = 'primary' | 'dark' | 'green' | 'outline' | 'light' | 'ghost'
const BTN: Record<BtnVariant, string> = {
  primary: 'bg-rouge text-white hover:bg-rouge-deep',
  dark: 'bg-ink text-white hover:bg-ink/85',
  green: 'bg-vert text-white hover:bg-vert-deep',
  outline: 'border border-ink/15 bg-white text-ink hover:border-ink/40',
  light: 'bg-white text-ink hover:bg-paper',
  ghost: 'border border-white/35 text-white hover:bg-white/10',
}

export function Btn({
  to,
  href,
  children,
  variant = 'primary',
  icon: Icon,
  iconRight = false,
  external = false,
  download = false,
  className = '',
}: {
  to?: string
  href?: string
  children: ReactNode
  variant?: BtnVariant
  icon?: LucideIcon
  iconRight?: boolean
  external?: boolean
  download?: boolean
  className?: string
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bleu ${BTN[variant]} ${className}`
  const inner = (
    <>
      {Icon && !iconRight && <Icon size={17} strokeWidth={2.2} />}
      {children}
      {Icon && iconRight && <Icon size={17} strokeWidth={2.2} />}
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
    <a href={href} className={cls} download={download || undefined} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {inner}
    </a>
  )
}

export function Photo({
  name,
  alt,
  className = '',
  pos = 'center',
  caption,
  accent = 'ink',
  rounded = 'rounded-[22px]',
  eager = false,
}: {
  name: string
  alt: string
  className?: string
  pos?: string
  caption?: string
  accent?: Accent
  rounded?: string
  eager?: boolean
}) {
  return (
    <figure className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden bg-paper ${rounded} ${className}`}>
      <img
        src={img(name)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: pos }}
      />
      {caption && (
        <figcaption className="absolute bottom-3 left-3 flex max-w-[90%] items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-ink shadow-[0_4px_14px_rgb(0_0_0/0.18)]">
          <span className={`size-2 shrink-0 rounded-full ${A[accent].bg}`} />
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export function IconChip({ icon: Icon, accent, size = 44, soft = false }: { icon: LucideIcon; accent: Accent; size?: number; soft?: boolean }) {
  const a = A[accent]
  return (
    <span className={`grid shrink-0 place-items-center rounded-[12px] ${soft ? `${a.soft} ${a.text}` : `${a.bg} text-white`}`} style={{ width: size, height: size }}>
      <Icon size={size * 0.48} strokeWidth={2.1} />
    </span>
  )
}

export function Feature({
  icon,
  title,
  children,
  accent,
  variant = 'line',
  className = '',
}: {
  icon: LucideIcon
  title: ReactNode
  children: ReactNode
  accent: Accent
  variant?: 'line' | 'soft' | 'solid'
  className?: string
}) {
  const a = A[accent]
  const Icon = icon
  const box = variant === 'solid' ? `${a.bg} text-white` : variant === 'soft' ? `${a.soft} text-ink` : 'border border-ink/10 bg-white text-ink'
  return (
    <div className={`rounded-[20px] p-6 ${box} ${className}`}>
      {variant === 'solid' ? (
        <span className="grid size-11 place-items-center rounded-[12px] bg-white/20 text-white">
          <Icon size={21} strokeWidth={2.1} />
        </span>
      ) : (
        <IconChip icon={icon} accent={accent} />
      )}
      <h3 className="mt-5 font-display text-[19px] font-bold leading-snug tracking-[-0.01em]">{title}</h3>
      <div className={`mt-2 text-[14.5px] leading-[1.65] ${variant === 'solid' ? 'text-white/85' : 'text-ink/70'}`}>{children}</div>
    </div>
  )
}

export function StatCard({
  value,
  unit,
  label,
  accent,
  variant = 'solid',
  compact = false,
  className = '',
}: {
  value: ReactNode
  unit?: ReactNode
  label: ReactNode
  accent: Accent
  variant?: 'solid' | 'soft' | 'line' | 'dark'
  compact?: boolean
  className?: string
}) {
  const a = A[accent]
  const box =
    variant === 'solid'
      ? `${a.bg} text-white`
      : variant === 'soft'
        ? `${a.soft} text-ink`
        : variant === 'dark'
          ? 'bg-white/[0.06] text-white ring-1 ring-white/10'
          : 'border border-ink/10 bg-white text-ink'
  const LIGHT: Record<Accent, string> = { rouge: 'text-[#FF8A98]', vert: 'text-[#7CF5B4]', bleu: 'text-[#8F9DFF]', ink: 'text-white' }
  const valueColor = variant === 'solid' ? '' : variant === 'dark' ? LIGHT[accent] : a.text
  return (
    <div className={`rounded-[20px] p-5 sm:p-6 ${box} ${className}`}>
      <div
        className={`tnum font-display font-extrabold leading-none tracking-[-0.035em] ${compact ? 'text-[22px] sm:text-[26px]' : 'text-[26px] sm:text-[32px] lg:text-[36px]'} ${valueColor}`}
      >
        <span className="whitespace-nowrap">{value}</span>
        {unit && <span className="ml-1.5 inline-block whitespace-nowrap text-[13px] font-bold tracking-normal opacity-80">{unit}</span>}
      </div>
      <div className={`mt-2.5 text-[13.5px] font-medium leading-snug ${variant === 'solid' ? 'text-white/85' : variant === 'dark' ? 'text-white/65' : 'text-ink/65'}`}>
        {label}
      </div>
    </div>
  )
}

type Col = { label: ReactNode; align?: 'left' | 'right' | 'center' }

export function DataTable({
  cols,
  rows,
  accent,
  foot,
  className = '',
  minWidth = 560,
}: {
  cols: Col[]
  rows: ReactNode[][]
  accent: Accent
  foot?: ReactNode[]
  className?: string
  minWidth?: number
}) {
  const a = A[accent]
  const al = (c: Col) => (c.align === 'right' ? 'text-right' : c.align === 'center' ? 'text-center' : 'text-left')
  return (
    <div className={`overflow-x-auto rounded-[18px] border border-ink/10 bg-white ${className}`}>
      <table className="tnum w-full border-collapse text-[14px]" style={{ minWidth }}>
        <thead>
          <tr className={`${a.bg} text-white`}>
            {cols.map((c, i) => (
              <th key={i} scope="col" className={`px-4 py-3 text-[11.5px] font-bold uppercase tracking-[0.08em] ${al(c)}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="border-t border-ink/[0.07]" style={ri % 2 ? { background: `${a.softHex}80` } : undefined}>
              {r.map((cell, ci) => (
                <td key={ci} className={`px-4 py-3 align-top ${al(cols[ci])} ${ci === 0 ? 'font-medium text-ink' : 'text-ink/75'} ${cols[ci].align === 'right' ? 'whitespace-nowrap' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {foot && (
          <tfoot>
            <tr className="bg-ink text-white">
              {foot.map((cell, ci) => (
                <td key={ci} className={`whitespace-nowrap px-4 py-3 font-bold ${al(cols[ci])}`}>
                  {cell}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  )
}

/** Scales a fixed-size SVG chart to its container; scrolls sideways on narrow screens. */
export function ChartFrame({ children, minWidth = 560, className = '' }: { children: ReactNode; minWidth?: number; className?: string }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <div className="[&_svg]:h-auto [&_svg]:w-full" style={{ minWidth }}>
        {children}
      </div>
    </div>
  )
}

export function PageHero({
  image,
  alt,
  eyebrow,
  title,
  intro,
  accent,
  pos = 'center',
  children,
}: {
  image: string
  alt: string
  eyebrow: string
  title: ReactNode
  intro: ReactNode
  accent: Accent
  pos?: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <img src={img(image)} alt={alt} className="absolute inset-0 h-full w-full object-cover opacity-60" style={{ objectPosition: pos }} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(12_16_32/0.92)_0%,rgb(12_16_32/0.65)_55%,rgb(12_16_32/0.25)_100%)]" />
      <Container className="relative py-24 sm:py-32">
        <Eyebrow accent={accent} light>
          {eyebrow}
        </Eyebrow>
        <h1 className="mt-4 max-w-[820px] font-display text-[42px] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-[64px]">{title}</h1>
        <div className="mt-6 h-[6px] w-36 overflow-hidden rounded-full">
          <div className="flex h-full">
            <span className="flex-1 bg-rouge" />
            <span className="flex-1 bg-vert" />
            <span className="flex-1 bg-bleu" />
          </div>
        </div>
        <p className="mt-6 max-w-[620px] text-[17px] leading-[1.7] text-white/80">{intro}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </section>
  )
}

/** Horizontal in-page navigation for long pages. */
export function SubNav({ items }: { items: { id: string; label: string }[] }) {
  return (
    <div className="sticky top-[72px] z-30 border-b border-ink/[0.07] bg-white/95 backdrop-blur-md">
      <Container>
        <nav aria-label="Sections de la page" className="-mx-1 flex gap-1 overflow-x-auto py-3">
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className="shrink-0 rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-ink/65 transition-colors hover:bg-paper hover:text-ink"
            >
              {it.label}
            </a>
          ))}
        </nav>
      </Container>
    </div>
  )
}

export function Pill({ children, accent, solid = false }: { children: ReactNode; accent: Accent; solid?: boolean }) {
  const a = A[accent]
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[12.5px] font-semibold ${solid ? `${a.bg} text-white` : `${a.soft} ${a.text}`}`}>{children}</span>
  )
}
