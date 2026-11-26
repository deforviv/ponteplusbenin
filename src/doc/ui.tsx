import type { CSSProperties, ReactNode } from 'react'
import { ArrowRight, Check, type LucideIcon } from 'lucide-react'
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
  paper: '#F3F4F9',
  mist: '#EEF0FF',
  line: '#E3E5EE',
  lime: '#7CF5B4',
}

export const A = {
  rouge: { bg: 'bg-rouge', text: 'text-rouge', soft: 'bg-rouge-soft', border: 'border-rouge', hex: HEX.rouge, softHex: HEX.rougeSoft },
  vert: { bg: 'bg-vert', text: 'text-vert', soft: 'bg-vert-soft', border: 'border-vert', hex: HEX.vert, softHex: HEX.vertSoft },
  bleu: { bg: 'bg-bleu', text: 'text-bleu', soft: 'bg-bleu-soft', border: 'border-bleu', hex: HEX.bleu, softHex: HEX.bleuSoft },
  ink: { bg: 'bg-ink', text: 'text-ink', soft: 'bg-paper', border: 'border-ink', hex: HEX.ink, softHex: HEX.paper },
} as const

/* ------------------------------------------------------------------ brand */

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

/* ------------------------------------------------------------ decoration */

const RIBBONS = {
  serpentine: {
    box: '0 0 400 400',
    ratio: 1,
    sw: 36,
    d: 'M -40 132 L 186 40 C 244 16 274 80 228 110 L 72 222 C 26 254 56 308 110 288 L 330 198 C 388 174 418 234 372 264 L 206 410',
  },
  coil: {
    box: '0 0 440 200',
    ratio: 200 / 440,
    sw: 18,
    d: 'M -10 176 C 30 96 112 72 122 132 C 130 184 60 188 66 138 C 72 82 162 52 202 102 C 238 148 198 198 162 170 C 128 142 172 72 242 74 C 302 76 322 132 302 162 C 282 192 238 172 252 130 C 266 88 344 62 450 92',
  },
  arch: {
    box: '0 0 320 200',
    ratio: 200 / 320,
    sw: 24,
    d: 'M 30 -30 L 30 92 C 30 164 124 164 124 92 L 124 -30 M 196 -30 L 196 110 C 196 192 300 192 300 110 L 300 -30',
  },
  swoosh: {
    box: '0 0 400 300',
    ratio: 0.75,
    sw: 34,
    d: 'M -30 256 L 238 70 C 300 28 362 100 302 142 L 132 252 C 90 280 120 326 172 304 L 440 190',
  },
} as const

/** Thick looping ribbon, the signature decorative stroke of the layout. */
export function Ribbon({
  variant = 'serpentine',
  color,
  width = 300,
  stroke,
  className = '',
  style,
}: {
  variant?: keyof typeof RIBBONS
  color: string
  width?: number
  stroke?: number
  className?: string
  style?: CSSProperties
}) {
  const v = RIBBONS[variant]
  return (
    <svg viewBox={v.box} width={width} height={width * v.ratio} className={`pointer-events-none absolute overflow-visible ${className}`} style={style} aria-hidden>
      <path d={v.d} fill="none" stroke={color} strokeWidth={stroke ?? v.sw} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Circle({ color, size, className = '' }: { color: string; size: number | string; className?: string }) {
  return <span aria-hidden className={`pointer-events-none absolute block rounded-full ${className}`} style={{ width: size, height: size, background: color }} />
}

/** Hand-drawn ellipse around a word. */
export function Mark({ children, color = '#fff' }: { children: ReactNode; color?: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute overflow-visible"
        style={{ left: '-9%', top: '-6%', width: '118%', height: '118%' }}
        aria-hidden
      >
        <path d="M 22 36 C 14 10 182 0 195 26 C 206 50 42 64 12 44 C -2 34 20 14 74 8" fill="none" stroke={color} strokeWidth="2.6" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
      </svg>
    </span>
  )
}

/** Spiral-binding rings joining two side-by-side blocks. */
export function Binder({ rings = 7, className = '', style }: { rings?: number; className?: string; style?: CSSProperties }) {
  return (
    <div className={`pointer-events-none absolute z-20 flex flex-col justify-center gap-[10px] ${className}`} style={style} aria-hidden>
      {Array.from({ length: rings }, (_, i) => (
        <span key={i} className="block h-[10px] w-[40px] rounded-full bg-white shadow-[0_2px_5px_rgb(12_16_32/0.22)]" />
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ page */

/** One A4 sheet with running header and footer. Content box is 182mm × 265mm. */
export function Page({
  n,
  label,
  accent,
  children,
  deco,
}: {
  n: number
  label: string
  accent: Accent
  children: ReactNode
  deco?: ReactNode
}) {
  const a = A[accent]
  return (
    <section className="page">
      {deco}
      <header className="absolute left-[14mm] right-[14mm] top-[7.5mm] flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.2em] text-ink/50">
        <span className="flex items-center gap-2 text-ink">
          <Logo size={10} />
          Ponte Plus Bénin
        </span>
        <span className="flex items-center gap-2 rounded-full bg-white/90 py-0.5 pl-1">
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
        <span className={`tnum grid h-[6mm] min-w-[6mm] place-items-center rounded-[6px] px-1.5 text-[8.5px] font-bold text-white ${a.bg}`}>
          {String(n).padStart(2, '0')}
        </span>
      </footer>
    </section>
  )
}

/** Full-bleed colour band inside the content column. */
export function Band({ accent, children, className = '' }: { accent: Accent; children: ReactNode; className?: string }) {
  return <div className={`relative -mx-[14mm] px-[14mm] ${A[accent].bg} ${className}`}>{children}</div>
}

/* -------------------------------------------------------------- headings */

export function NumBadge({ n, accent, size = 30, className = '' }: { n: string; accent: Accent; size?: number; className?: string }) {
  return (
    <span
      className={`tnum grid shrink-0 place-items-center rounded-[9px] font-display font-extrabold text-white ${A[accent].bg} ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {n}
    </span>
  )
}

export function Kicker({ n, accent, children, light = false }: { n: string; accent: Accent; children: ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <NumBadge n={n} accent={accent} size={28} />
      <span className={`text-[9px] font-bold uppercase tracking-[0.24em] ${light ? 'text-white/85' : A[accent].text}`}>{children}</span>
    </div>
  )
}

export function SectionHead({
  num,
  title,
  kicker,
  accent,
  compact = false,
  aside,
  className = '',
}: {
  num: string
  title: ReactNode
  kicker: string
  accent: Accent
  compact?: boolean
  aside?: ReactNode
  className?: string
}) {
  return (
    <div className={`flex shrink-0 items-end justify-between gap-6 ${compact ? 'mb-4' : 'mb-5'} ${className}`}>
      <div>
        <Kicker n={num} accent={accent}>
          {kicker}
        </Kicker>
        <h2 className={`mt-3 font-display font-extrabold leading-[0.98] tracking-[-0.035em] text-ink ${compact ? 'text-[30px]' : 'text-[38px]'}`}>{title}</h2>
      </div>
      {aside}
    </div>
  )
}

export function ContHead({ num, kicker, title, accent }: { num: string; kicker: string; title: ReactNode; accent: Accent }) {
  return (
    <div className="mb-4 shrink-0">
      <Kicker n={num} accent={accent}>
        {kicker}
      </Kicker>
      <h2 className="mt-2.5 font-display text-[27px] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">{title}</h2>
    </div>
  )
}

/** Secondary heading used inside a section. */
export function H3({ children, accent, className = '' }: { children: ReactNode; accent: Accent; className?: string }) {
  return (
    <h3 className={`flex items-center gap-2 font-display text-[15.5px] font-extrabold tracking-[-0.015em] text-ink ${className}`}>
      <span className={`size-[10px] rounded-[3px] ${A[accent].bg}`} />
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

/** Keeps a figure and its unit on one line inside running text. */
export function N({ children, accent }: { children: ReactNode; accent?: Accent }) {
  return <span className={`whitespace-nowrap font-semibold ${accent ? A[accent].text : 'text-ink'}`}>{children}</span>
}

/* ---------------------------------------------------------------- photos */

export function Photo({
  name,
  className = '',
  pos = 'center',
  caption,
  accent = 'ink',
  rounded = 'rounded-[16px]',
  children,
}: {
  name: string
  className?: string
  pos?: string
  caption?: string
  accent?: Accent
  rounded?: string
  children?: ReactNode
}) {
  return (
    <figure className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden bg-paper ${rounded} ${className}`}>
      <img src={img(name)} alt={caption ?? ''} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos }} />
      {caption && (
        <figcaption className="absolute bottom-2.5 left-2.5 flex max-w-[92%] items-center gap-1.5 rounded-full bg-white px-2.5 py-[3px] text-[8px] font-semibold text-ink shadow-[0_2px_8px_rgb(0_0_0/0.18)]">
          <span className={`size-1.5 shrink-0 rounded-full ${A[accent].bg}`} />
          {caption}
        </figcaption>
      )}
      {children}
    </figure>
  )
}

/** Photo with a coloured label block overlapping its lower edge. */
export function PhotoTile({
  name,
  accent,
  title,
  sub,
  top,
  pos = 'center',
  className = '',
  arrow = true,
  children,
}: {
  name: string
  accent: Accent
  title: ReactNode
  sub?: ReactNode
  top?: ReactNode
  pos?: string
  className?: string
  arrow?: boolean
  children?: ReactNode
}) {
  return (
    <figure className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden rounded-[16px] bg-paper ${className}`}>
      <img src={img(name)} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos }} />
      {children}
      <figcaption
        className={`absolute bottom-0 left-0 w-[86%] px-3.5 pb-3 pt-3.5 text-white ${A[accent].bg}`}
        style={{ clipPath: 'polygon(0 0, 82% 0, 100% 22%, 100% 100%, 0 100%)', borderTopRightRadius: 0 }}
      >
        {top}
        <div className="font-display text-[13px] font-extrabold leading-[1.1] tracking-[-0.01em]">{title}</div>
        {sub && <div className="mt-1 text-[8.6px] font-medium leading-[1.35] text-white/85">{sub}</div>}
        {arrow && <ArrowRight size={14} strokeWidth={2.6} className="mt-2" />}
      </figcaption>
    </figure>
  )
}

/** Tilted pill laid over photos. */
export function RotTag({ children, accent, rotate = -6, className = '' }: { children: ReactNode; accent: Accent; rotate?: number; className?: string }) {
  return (
    <span
      className={`absolute z-20 inline-flex items-center whitespace-nowrap rounded-full px-3.5 py-[5px] font-display text-[11.5px] font-bold text-white shadow-[0_6px_16px_rgb(12_16_32/0.25)] ${A[accent].bg} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  )
}

/* ----------------------------------------------------------------- cards */

export function ArrowDot({ accent, light = false, className = '' }: { accent: Accent; light?: boolean; className?: string }) {
  return (
    <span className={`grid size-[24px] shrink-0 place-items-center rounded-full ${light ? `bg-white ${A[accent].text}` : `${A[accent].bg} text-white`} ${className}`}>
      <ArrowRight size={13} strokeWidth={2.6} />
    </span>
  )
}

export function IconChip({ icon: Icon, accent, size = 30, soft = false }: { icon: LucideIcon; accent: Accent; size?: number; soft?: boolean }) {
  const a = A[accent]
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-[10px] ${soft ? `${a.soft} ${a.text}` : `${a.bg} text-white`}`}
      style={{ width: size, height: size }}
    >
      <Icon size={size * 0.5} strokeWidth={2.2} />
    </span>
  )
}

/** Solid colour card with an icon badge breaking out of its edge. */
export function SolidCard({
  accent,
  badge,
  icon: Icon,
  title,
  value,
  unit,
  children,
  side = 'left',
  className = '',
}: {
  accent: Accent | 'mist'
  badge?: Accent
  icon?: LucideIcon
  title?: ReactNode
  value?: ReactNode
  unit?: ReactNode
  children?: ReactNode
  side?: 'left' | 'right'
  className?: string
}) {
  const light = accent === 'mist'
  const box = light ? 'bg-mist text-ink' : `${A[accent].bg} text-white`
  return (
    <div className={`relative rounded-[16px] py-3.5 ${side === 'left' ? 'pl-6 pr-4' : 'pl-4 pr-6'} ${box} ${className}`}>
      {Icon && badge && (
        <span
          className={`absolute top-3.5 grid size-[30px] place-items-center rounded-[9px] text-white ring-[3px] ring-white ${A[badge].bg} ${
            side === 'left' ? '-left-[15px]' : '-right-[15px]'
          }`}
        >
          <Icon size={15} strokeWidth={2.3} />
        </span>
      )}
      {title && <div className={`font-display text-[13px] font-extrabold leading-[1.15] ${light ? 'text-ink' : ''}`}>{title}</div>}
      {value !== undefined && (
        <div className={`tnum whitespace-nowrap font-display text-[24px] font-extrabold leading-none tracking-[-0.035em] ${title ? 'mt-1.5' : ''} ${light ? 'text-bleu' : ''}`}>
          {value}
          {unit && <span className="ml-1 text-[10.5px] font-bold tracking-normal opacity-85">{unit}</span>}
        </div>
      )}
      {children && <div className={`mt-1.5 text-[9.3px] leading-[1.45] ${light ? 'text-ink/70' : 'text-white/90'}`}>{children}</div>}
    </div>
  )
}

/** Light row card with a solid icon square (feature list). */
export function TintRow({
  icon: Icon,
  accent,
  title,
  children,
  aside,
  className = '',
  size = 42,
}: {
  icon: LucideIcon
  accent: Accent
  title: ReactNode
  children?: ReactNode
  aside?: ReactNode
  className?: string
  size?: number
}) {
  return (
    <div className={`flex items-center gap-3.5 rounded-[16px] bg-mist px-3.5 py-3 ${className}`}>
      <span className={`grid shrink-0 place-items-center rounded-[12px] text-white ${A[accent].bg}`} style={{ width: size, height: size }}>
        <Icon size={size * 0.46} strokeWidth={2.2} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="font-display text-[12.5px] font-extrabold leading-tight text-ink">{title}</div>
        {children && <div className="mt-0.5 text-[9.2px] leading-[1.45] text-ink/70">{children}</div>}
      </div>
      {aside}
    </div>
  )
}

/** Grid card with a status dot in the top-right corner. */
export function CheckCard({
  title,
  children,
  accent,
  solid = false,
  mark,
  className = '',
}: {
  title: ReactNode
  children?: ReactNode
  accent: Accent
  solid?: boolean
  mark?: ReactNode
  className?: string
}) {
  const a = A[accent]
  return (
    <div className={`relative rounded-[14px] p-3 ${solid ? `${a.bg} text-white` : 'bg-mist text-ink'} ${className}`}>
      <span
        className={`absolute right-2.5 top-2.5 grid size-[19px] place-items-center rounded-full text-[8.5px] font-extrabold ${
          solid ? `bg-white ${a.text}` : `${a.bg} text-white`
        }`}
      >
        {mark ?? <Check size={11} strokeWidth={3.2} />}
      </span>
      <div className={`pr-6 font-display text-[11.8px] font-extrabold leading-[1.15] ${solid ? '' : 'text-ink'}`}>{title}</div>
      {children && <div className={`mt-1 text-[8.9px] leading-[1.42] ${solid ? 'text-white/90' : 'text-ink/70'}`}>{children}</div>}
    </div>
  )
}

/** White card floating over a photo. */
export function FloatCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`absolute z-20 rounded-[16px] bg-white p-3.5 shadow-[0_12px_32px_rgb(12_16_32/0.18)] ${className}`}>{children}</div>
}

/** Big figure inside a coloured container block. */
export function StatBox({
  accent,
  label,
  value,
  unit,
  size = 26,
  className = '',
}: {
  accent: Accent
  label: ReactNode
  value: ReactNode
  unit?: ReactNode
  size?: number
  className?: string
}) {
  return (
    <div className={`rounded-[14px] px-3.5 py-3 text-white ${A[accent].bg} ${className}`}>
      <div className="text-[8.6px] font-semibold leading-tight text-white/85">{label}</div>
      <div className="tnum mt-1.5 whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.035em]" style={{ fontSize: size }}>
        {value}
        {unit && <span className="ml-1 text-[11px] font-bold tracking-normal">{unit}</span>}
      </div>
    </div>
  )
}

/** Vertical numbered list joined by a dotted line. */
export function Steps({
  items,
  gap = 14,
  size = 28,
}: {
  items: { t: ReactNode; d?: ReactNode; a: Accent; n?: string }[]
  gap?: number
  size?: number
}) {
  return (
    <div className="flex flex-col">
      {items.map((it, i) => (
        <div key={i} className="relative flex gap-3.5" style={{ paddingBottom: i < items.length - 1 ? gap : 0 }}>
          {i < items.length - 1 && (
            <span className="absolute border-l-[2px] border-dotted border-ink/25" style={{ left: size / 2 - 1, top: size + 3, bottom: 3 }} />
          )}
          <NumBadge n={it.n ?? String(i + 1).padStart(2, '0')} accent={it.a} size={size} />
          <div className="min-w-0 flex-1 pt-[3px]">
            <div className="font-display text-[13px] font-extrabold leading-tight text-ink">{it.t}</div>
            {it.d && <div className="mt-0.5 text-[9.4px] leading-[1.45] text-ink/70">{it.d}</div>}
          </div>
        </div>
      ))}
    </div>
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
  const box = variant === 'solid' ? `${a.bg} text-white` : variant === 'soft' ? 'bg-mist text-ink' : `border-[1.5px] ${a.border} bg-white text-ink`
  return (
    <div className={`rounded-[16px] px-3.5 py-3 ${box} ${className}`}>
      <div className={`tnum whitespace-nowrap font-display text-[23px] font-extrabold leading-none tracking-[-0.035em] ${variant === 'solid' ? '' : a.text}`}>
        {value}
        {unit && <span className="ml-1 text-[10.5px] font-bold tracking-normal opacity-85">{unit}</span>}
      </div>
      <div className={`mt-1.5 text-[9px] font-medium leading-[1.35] ${variant === 'solid' ? 'text-white/85' : 'text-ink/65'}`}>{label}</div>
    </div>
  )
}

/* ---------------------------------------------------------------- tables */

type Col = { label: ReactNode; align?: 'left' | 'right' | 'center'; className?: string }

/** Table whose rows read as separate rounded cards. */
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
    <table className={`tnum w-full border-separate border-spacing-x-0 border-spacing-y-[3px] text-[9.6px] leading-[1.4] ${className}`}>
      <thead>
        <tr>
          {cols.map((c, i) => (
            <th
              key={i}
              className={`${a.bg} ${pad} ${al(c)} align-bottom text-[8.4px] font-bold uppercase tracking-[0.07em] text-white ${
                i === 0 ? 'rounded-l-[10px]' : ''
              } ${i === cols.length - 1 ? 'rounded-r-[10px]' : ''} ${c.className ?? ''}`}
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
                className={`${pad} ${al(cols[ci])} align-top ${ci === 0 ? 'rounded-l-[10px] font-semibold text-ink' : 'text-ink/80'} ${
                  ci === r.length - 1 ? 'rounded-r-[10px]' : ''
                } ${cols[ci].align === 'right' ? 'whitespace-nowrap' : ''}`}
                style={{ background: ri % 2 ? HEX.mist : HEX.paper }}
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
                className={`${pad} ${al(cols[ci])} whitespace-nowrap bg-ink font-bold text-white ${ci === 0 ? 'rounded-l-[10px]' : ''} ${
                  ci === foot.length - 1 ? 'rounded-r-[10px]' : ''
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
    <span className={`inline-flex items-center rounded-full px-2.5 py-[3px] text-[8.5px] font-bold ${solid ? `${a.bg} text-white` : `${a.soft} ${a.text}`}`}>
      {children}
    </span>
  )
}

/** French thousands grouping with non-breaking spaces so figures never wrap. */
export const fcfa = (n: number) => n.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0')
