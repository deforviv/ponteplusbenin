import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { img } from './assets'

export type Accent = 'rouge' | 'vert' | 'bleu' | 'ink'

export const HEX = {
  rouge: '#E8132E',
  vert: '#00A656',
  bleu: '#2340FF',
  ink: '#0C1020',
  rougeSoft: '#FDE8EB',
  vertSoft: '#E2F6EA',
  bleuSoft: '#E6EAFF',
  paper: '#F6F4EF',
  line: '#E4E1DA',
}

export const A = {
  rouge: { bg: 'bg-rouge', text: 'text-rouge', soft: 'bg-rouge-soft', border: 'border-rouge', hex: HEX.rouge, softHex: HEX.rougeSoft },
  vert: { bg: 'bg-vert', text: 'text-vert', soft: 'bg-vert-soft', border: 'border-vert', hex: HEX.vert, softHex: HEX.vertSoft },
  bleu: { bg: 'bg-bleu', text: 'text-bleu', soft: 'bg-bleu-soft', border: 'border-bleu', hex: HEX.bleu, softHex: HEX.bleuSoft },
  ink: { bg: 'bg-ink', text: 'text-ink', soft: 'bg-paper', border: 'border-ink', hex: HEX.ink, softHex: HEX.paper },
} as const

/** Tricolor egg mark used as the farm's logo. */
export function Logo({ size = 16, light = false }: { size?: number; light?: boolean }) {
  const id = `egg-${size}-${light ? 'l' : 'd'}`
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 20 25" aria-hidden>
      <defs>
        <clipPath id={id}>
          <path d="M10 0.8C4.9 0.8 1.2 8.9 1.2 14.9a8.8 8.8 0 0 0 17.6 0C18.8 8.9 15.1 0.8 10 0.8Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="20" height="25" fill={light ? '#fff' : HEX.ink} />
        <rect y="13.2" width="20" height="3.6" fill={HEX.rouge} />
        <rect y="16.8" width="20" height="3.6" fill={HEX.vert} />
        <rect y="20.4" width="20" height="4.6" fill={HEX.bleu} />
      </g>
    </svg>
  )
}

export function TriBar({ className = '' }: { className?: string }) {
  return (
    <span className={`flex overflow-hidden ${className}`}>
      <span className="flex-1 bg-rouge" />
      <span className="flex-1 bg-vert" />
      <span className="flex-1 bg-bleu" />
    </span>
  )
}

/** One A4 sheet with running header and footer. Content box is 182mm × 265mm. */
export function Page({
  n,
  label,
  accent,
  children,
}: {
  n: number
  label: string
  accent: Accent
  children: ReactNode
}) {
  const a = A[accent]
  return (
    <section className="page">
      <div className={`absolute left-0 top-0 h-[3mm] w-[38mm] ${a.bg}`} />
      <header className="absolute left-[14mm] right-[14mm] top-[7.5mm] flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.2em] text-ink/50">
        <span className="flex items-center gap-2 text-ink">
          <Logo size={10} />
          Ponte Plus Bénin
        </span>
        <span className="flex items-center gap-2">
          <span className={`size-1.5 rounded-full ${a.bg}`} />
          {label}
        </span>
      </header>
      <div className="absolute bottom-[15mm] left-[14mm] right-[14mm] top-[17mm] flex flex-col">{children}</div>
      <footer className="absolute bottom-[6.5mm] left-[14mm] right-[14mm] flex items-center justify-between text-[8px] text-ink/45">
        <span className="flex items-center gap-3">
          <TriBar className="h-[3px] w-[16mm] rounded-full" />
          Plan d'affaires · Ferme avicole de Parakou · Novembre 2026
        </span>
        <span className={`tnum grid h-[6mm] min-w-[6mm] place-items-center rounded-full px-1.5 text-[8.5px] font-bold text-white ${a.bg}`}>
          {String(n).padStart(2, '0')}
        </span>
      </footer>
    </section>
  )
}

export function SectionHead({
  num,
  title,
  kicker,
  accent,
  compact = false,
}: {
  num: string
  title: ReactNode
  kicker: string
  accent: Accent
  compact?: boolean
}) {
  const a = A[accent]
  return (
    <div className={`flex shrink-0 items-end gap-5 border-b border-ink/10 ${compact ? 'mb-4 pb-3' : 'mb-5 pb-4'}`}>
      <div className={`font-display font-extrabold leading-[0.74] tracking-[-0.07em] ${a.text} ${compact ? 'text-[72px]' : 'text-[92px]'}`}>
        {num}
      </div>
      <div className="pb-0.5">
        <div className={`text-[9px] font-bold uppercase tracking-[0.24em] ${a.text}`}>{kicker}</div>
        <h2 className={`mt-1.5 font-display font-bold leading-[1.02] tracking-[-0.025em] text-ink ${compact ? 'text-[25px]' : 'text-[29px]'}`}>
          {title}
        </h2>
      </div>
    </div>
  )
}

/** Secondary heading used inside a section. */
export function ContHead({ num, kicker, title, accent }: { num: string; kicker: string; title: ReactNode; accent: Accent }) {
  const a = A[accent]
  return (
    <div className="mb-4 flex shrink-0 items-center gap-3 border-b border-ink/10 pb-3">
      <span className={`grid h-[36px] min-w-[36px] place-items-center rounded-[10px] px-1.5 font-display text-[17px] font-extrabold text-white ${a.bg}`}>
        {num}
      </span>
      <div>
        <div className={`text-[8.5px] font-bold uppercase tracking-[0.24em] ${a.text}`}>{kicker}</div>
        <h2 className="mt-0.5 font-display text-[20px] font-bold leading-tight tracking-[-0.02em] text-ink">{title}</h2>
      </div>
    </div>
  )
}

export function H3({ children, accent, className = '' }: { children: ReactNode; accent: Accent; className?: string }) {
  return (
    <h3 className={`flex items-center gap-2 font-display text-[15px] font-bold tracking-[-0.01em] text-ink ${className}`}>
      <span className={`h-[14px] w-[4px] rounded-full ${A[accent].bg}`} />
      {children}
    </h3>
  )
}

export function P({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[10.6px] leading-[1.58] text-ink/80 ${className}`}>{children}</p>
}

export function B({ children, accent }: { children: ReactNode; accent?: Accent }) {
  return <strong className={`font-semibold ${accent ? A[accent].text : 'text-ink'}`}>{children}</strong>
}

export function Photo({
  name,
  className = '',
  pos = 'center',
  caption,
  accent = 'ink',
  rounded = 'rounded-[12px]',
}: {
  name: string
  className?: string
  pos?: string
  caption?: string
  accent?: Accent
  rounded?: string
}) {
  return (
    <figure className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden bg-paper ${rounded} ${className}`}>
      <img src={img(name)} alt={caption ?? ''} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos }} />
      {caption && (
        <figcaption className="absolute bottom-2 left-2 flex max-w-[92%] items-center gap-1.5 rounded-full bg-white px-2.5 py-[3px] text-[8px] font-semibold text-ink shadow-[0_2px_8px_rgb(0_0_0/0.18)]">
          <span className={`size-1.5 shrink-0 rounded-full ${A[accent].bg}`} />
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export function IconChip({ icon: Icon, accent, size = 30, soft = false }: { icon: LucideIcon; accent: Accent; size?: number; soft?: boolean }) {
  const a = A[accent]
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-[9px] ${soft ? `${a.soft} ${a.text}` : `${a.bg} text-white`}`}
      style={{ width: size, height: size }}
    >
      <Icon size={size * 0.52} strokeWidth={2.2} />
    </span>
  )
}

export function Stat({
  value,
  unit,
  label,
  accent,
  variant = 'solid',
  className = '',
}: {
  value: ReactNode
  unit?: ReactNode
  label: ReactNode
  accent: Accent
  variant?: 'solid' | 'soft' | 'line'
  className?: string
}) {
  const a = A[accent]
  const box =
    variant === 'solid' ? `${a.bg} text-white` : variant === 'soft' ? `${a.soft} text-ink` : `border-[1.5px] ${a.border} bg-white text-ink`
  return (
    <div className={`rounded-[12px] px-3.5 py-3 ${box} ${className}`}>
      <div className={`tnum whitespace-nowrap font-display text-[22px] font-extrabold leading-none tracking-[-0.03em] ${variant === 'solid' ? '' : a.text}`}>
        {value}
        {unit && <span className="ml-1 text-[11px] font-bold tracking-normal opacity-80">{unit}</span>}
      </div>
      <div className={`mt-1.5 text-[9px] font-medium leading-[1.35] ${variant === 'solid' ? 'text-white/85' : 'text-ink/65'}`}>{label}</div>
    </div>
  )
}

type Col = { label: ReactNode; align?: 'left' | 'right' | 'center'; className?: string }

export function Table({
  cols,
  rows,
  accent,
  foot,
  dense = false,
  className = '',
}: {
  cols: Col[]
  rows: ReactNode[][]
  accent: Accent
  foot?: ReactNode[]
  dense?: boolean
  className?: string
}) {
  const a = A[accent]
  const pad = dense ? 'px-2.5 py-[5px]' : 'px-3 py-[7px]'
  const al = (c: Col) => (c.align === 'right' ? 'text-right' : c.align === 'center' ? 'text-center' : 'text-left')
  return (
    <table className={`tnum w-full border-separate border-spacing-0 text-[9.6px] leading-[1.4] ${className}`}>
      <thead>
        <tr>
          {cols.map((c, i) => (
            <th
              key={i}
              className={`${a.bg} ${pad} ${al(c)} align-bottom text-[8.6px] font-bold uppercase tracking-[0.06em] text-white ${
                i === 0 ? 'rounded-l-[8px]' : ''
              } ${i === cols.length - 1 ? 'rounded-r-[8px]' : ''} ${c.className ?? ''}`}
            >
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, ri) => (
          <tr key={ri}>
            {r.map((cell, ci) => (
              <td
                key={ci}
                className={`${pad} ${al(cols[ci])} border-b border-ink/[0.07] align-top ${ci === 0 ? 'font-medium text-ink' : 'text-ink/80'} ${
                  cols[ci].align === 'right' ? 'whitespace-nowrap' : ''
                }`}
                style={ri % 2 === 1 ? { background: `${a.softHex}99` } : undefined}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
        {foot && (
          <tr>
            {foot.map((cell, ci) => (
              <td
                key={ci}
                className={`${pad} ${al(cols[ci])} whitespace-nowrap bg-ink font-bold text-white ${ci === 0 ? 'rounded-l-[8px]' : ''} ${
                  ci === foot.length - 1 ? 'rounded-r-[8px]' : ''
                }`}
              >
                {cell}
              </td>
            ))}
          </tr>
        )}
      </tbody>
    </table>
  )
}

export function Pill({ children, accent, solid = false }: { children: ReactNode; accent: Accent; solid?: boolean }) {
  const a = A[accent]
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-[2px] text-[8.5px] font-bold ${solid ? `${a.bg} text-white` : `${a.soft} ${a.text}`}`}>
      {children}
    </span>
  )
}

/** French thousands grouping with non-breaking spaces so figures never wrap. */
export const fcfa = (n: number) => n.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0')

/** Keeps a figure and its unit on one line inside running text. */
export function N({ children, accent }: { children: ReactNode; accent?: Accent }) {
  return <span className={`whitespace-nowrap font-semibold ${accent ? A[accent].text : 'text-ink'}`}>{children}</span>
}
