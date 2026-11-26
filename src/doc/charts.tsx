import type { ReactNode } from 'react'
import { HEX, fcfa } from './ui'

type Slice = { label: string; value: number; color: string }

export function Donut({
  data,
  size = 170,
  stroke = 26,
  children,
}: {
  data: Slice[]
  size?: number
  stroke?: number
  children?: ReactNode
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const total = data.reduce((s, d) => s + d.value, 0)
  const gap = data.length > 1 ? 2.5 : 0
  let acc = 0
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E7E9F2" strokeWidth={stroke} />
          {data.map((d) => {
            const len = (d.value / total) * c
            const el = (
              <circle
                key={d.label}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={stroke}
                strokeDasharray={`${Math.max(len - gap, 0)} ${c}`}
                strokeDashoffset={-acc}
              />
            )
            acc += len
            return el
          })}
        </g>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  )
}

/** Half-ring gauge, value and marker in percent. */
export function Gauge({
  value,
  marker,
  size = 230,
  stroke = 24,
  color = '#fff',
  track = 'rgba(255,255,255,0.22)',
  markerColor = '#fff',
}: {
  value: number
  marker?: number
  size?: number
  stroke?: number
  color?: string
  track?: string
  markerColor?: string
}) {
  const r = (size - stroke) / 2
  const cx = size / 2
  const cy = r + stroke / 2
  const arc = `M ${stroke / 2} ${cy} A ${r} ${r} 0 0 1 ${size - stroke / 2} ${cy}`
  const pt = (p: number, rr: number) => {
    const t = Math.PI * (1 - p / 100)
    return [cx + rr * Math.cos(t), cy - rr * Math.sin(t)]
  }
  const [m1x, m1y] = pt(marker ?? 0, r - stroke / 2 - 4)
  const [m2x, m2y] = pt(marker ?? 0, r + stroke / 2 + 4)
  return (
    <svg width={size} height={cy + 4} viewBox={`0 0 ${size} ${cy + 4}`}>
      <path d={arc} fill="none" stroke={track} strokeWidth={stroke} strokeLinecap="round" />
      <path d={arc} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" pathLength={100} strokeDasharray={`${value} 100`} />
      {marker !== undefined && <line x1={m1x} y1={m1y} x2={m2x} y2={m2y} stroke={markerColor} strokeWidth={3} strokeLinecap="round" />}
    </svg>
  )
}

/** Vertical columns with value labels. */
export function Columns({
  data,
  height = 130,
  max,
  barWidth = 'w-[58%]',
}: {
  data: { label: ReactNode; value: number; color: string; display?: ReactNode }[]
  height?: number
  max?: number
  barWidth?: string
}) {
  const m = max ?? Math.max(...data.map((d) => d.value))
  return (
    <div className="flex items-end gap-2" style={{ height: height + 34 }}>
      {data.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center">
          <div className="tnum mb-1 whitespace-nowrap text-[9px] font-bold text-ink">{d.display ?? fcfa(d.value)}</div>
          <div className={`${barWidth} rounded-t-[6px]`} style={{ height: (d.value / m) * height, background: d.color }} />
          <div className="mt-1.5 h-[22px] text-center text-[8.4px] font-medium leading-[1.2] text-ink/65">{d.label}</div>
        </div>
      ))}
    </div>
  )
}

/** Horizontal labelled bars. */
export function HBars({
  data,
  max,
  labelWidth = 150,
  barHeight = 14,
  gap = 8,
}: {
  data: { label: ReactNode; value: number; color: string; display?: ReactNode }[]
  max?: number
  labelWidth?: number
  barHeight?: number
  gap?: number
}) {
  const m = max ?? Math.max(...data.map((d) => d.value))
  return (
    <div className="flex flex-col" style={{ gap }}>
      {data.map((d, i) => (
        <div key={i} className="flex items-center gap-2.5">
          <div className="shrink-0 text-[9.2px] font-medium leading-[1.25] text-ink/80" style={{ width: labelWidth }}>
            {d.label}
          </div>
          <div className="relative flex-1 rounded-full bg-[#E7E9F2]" style={{ height: barHeight }}>
            <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(d.value / m) * 100}%`, background: d.color }} />
          </div>
          <div className="tnum w-[54px] shrink-0 text-right text-[9.4px] font-bold text-ink">{d.display ?? d.value}</div>
        </div>
      ))}
    </div>
  )
}

/** Revenue vs. fixed monthly charges, with the break-even point. */
export function BreakEvenChart({ width = 690, height = 270 }: { width?: number; height?: number }) {
  const L = 58
  const R = 16
  const T = 16
  const Bm = 34
  const xMax = 150
  const yMax = 340000
  const x = (v: number) => L + (v / xMax) * (width - L - R)
  const y = (v: number) => T + (1 - v / yMax) * (height - T - Bm)
  const be = 200000 / 2200
  const yTicks = [0, 50000, 100000, 150000, 200000, 250000, 300000]
  const xTicks = [0, 30, 60, 90, 120, 150]
  // angle of the revenue line on screen, so its label follows the slope
  const slope = (Math.atan2(y(0) - y(330000), x(150) - x(0)) * 180) / Math.PI
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="tnum">
      {yTicks.map((t) => (
        <g key={t}>
          <line x1={L} x2={width - R} y1={y(t)} y2={y(t)} stroke="#0C1020" strokeOpacity={t === 0 ? 0.35 : 0.08} />
          <text x={L - 8} y={y(t) + 3} textAnchor="end" fontSize="8.5" fill="#0C1020" fillOpacity={0.55}>
            {t === 0 ? '0' : `${t / 1000} k`}
          </text>
        </g>
      ))}
      {xTicks.map((t) => (
        <text key={t} x={x(t)} y={height - Bm + 15} textAnchor="middle" fontSize="8.5" fill="#0C1020" fillOpacity={0.55}>
          {t}
        </text>
      ))}
      <text x={(L + width - R) / 2} y={height - 4} textAnchor="middle" fontSize="8.5" fontWeight={600} fill="#0C1020" fillOpacity={0.7}>
        Plateaux vendus par mois
      </text>
      <text x={12} y={(T + height - Bm) / 2} textAnchor="middle" fontSize="8.5" fontWeight={600} fill="#0C1020" fillOpacity={0.7} transform={`rotate(-90 12 ${(T + height - Bm) / 2})`}>
        FCFA par mois
      </text>

      {/* loss + profit zones */}
      <polygon points={`${x(0)},${y(0)} ${x(be)},${y(200000)} ${x(0)},${y(200000)}`} fill={HEX.rouge} fillOpacity={0.12} />
      <polygon points={`${x(be)},${y(200000)} ${x(150)},${y(330000)} ${x(150)},${y(200000)}`} fill={HEX.vert} fillOpacity={0.16} />

      {/* charges */}
      <line x1={x(0)} x2={x(150)} y1={y(200000)} y2={y(200000)} stroke={HEX.rouge} strokeWidth={3} />
      {/* revenue */}
      <line x1={x(0)} x2={x(150)} y1={y(0)} y2={y(330000)} stroke={HEX.bleu} strokeWidth={3} />

      {/* break-even */}
      <line x1={x(be)} x2={x(be)} y1={y(200000)} y2={y(0)} stroke="#0C1020" strokeDasharray="3 3" strokeOpacity={0.6} />
      <circle cx={x(be)} cy={y(200000)} r={6} fill="#fff" stroke="#0C1020" strokeWidth={2.5} />
      <rect x={x(be) - 54} y={y(200000) + 14} width={108} height={34} rx={8} fill="#0C1020" />
      <text x={x(be)} y={y(200000) + 28} textAnchor="middle" fontSize="8" fill="#fff" fillOpacity={0.75}>
        Seuil de rentabilité
      </text>
      <text x={x(be)} y={y(200000) + 41} textAnchor="middle" fontSize="10" fontWeight={800} fill="#fff">
        91 plateaux · 61 %
      </text>

      {/* objective */}
      <line x1={x(127.5)} x2={x(127.5)} y1={y(280500)} y2={y(0)} stroke={HEX.vert} strokeDasharray="3 3" strokeWidth={1.5} />
      <line x1={x(127.5)} x2={x(127.5)} y1={y(280500)} y2={y(200000)} stroke={HEX.vert} strokeWidth={5} />
      <circle cx={x(127.5)} cy={y(280500)} r={6} fill={HEX.vert} stroke="#fff" strokeWidth={2} />
      <rect x={x(127.5) - 128} y={y(280500) - 44} width={118} height={34} rx={8} fill={HEX.vert} />
      <text x={x(127.5) - 69} y={y(280500) - 30} textAnchor="middle" fontSize="8" fill="#fff" fillOpacity={0.85}>
        Objectif : 127,5 plateaux
      </text>
      <text x={x(127.5) - 69} y={y(280500) - 17} textAnchor="middle" fontSize="10" fontWeight={800} fill="#fff">
        + 80 500 FCFA / mois
      </text>

      <text x={x(4)} y={y(200000) - 8} fontSize="9" fontWeight={700} fill={HEX.rouge}>
        Charges : 200 000 FCFA
      </text>
      <text x={x(14)} y={y(14 * 2200) - 7} fontSize="9" fontWeight={700} fill={HEX.bleu} transform={`rotate(${-slope} ${x(14)} ${y(14 * 2200) - 7})`}>
        Recettes : 2 200 FCFA × plateaux
      </text>
      <text x={x(30)} y={y(168000)} textAnchor="middle" fontSize="8.5" fontWeight={700} fill={HEX.rouge} fillOpacity={0.8}>
        PERTE
      </text>
      <text x={x(142)} y={y(212000)} textAnchor="middle" fontSize="8.5" fontWeight={700} fill={HEX.vert}>
        BÉNÉFICE
      </text>
    </svg>
  )
}

const CASH = [
  { m: 'Mois 1', res: -150500, cum: -150500 },
  { m: 'Mois 2', res: -2000, cum: -152500 },
  { m: 'Mois 3', res: 64000, cum: -88500 },
  { m: 'Mois 4', res: 80500, cum: -8000 },
  { m: 'Mois 5', res: 80500, cum: 72500 },
  { m: 'Mois 6', res: 80500, cum: 153000 },
]

/** Monthly result (bars) and running cash position (line). */
export function CashFlowChart({ width = 690, height = 260 }: { width?: number; height?: number }) {
  const L = 58
  const R = 16
  const T = 22
  const Bm = 30
  const min = -200000
  const max = 200000
  const slot = (width - L - R) / CASH.length
  const cx = (i: number) => L + slot * i + slot / 2
  const y = (v: number) => T + ((max - v) / (max - min)) * (height - T - Bm)
  const ticks = [-200000, -100000, 0, 100000, 200000]
  const line = CASH.map((d, i) => `${i ? 'L' : 'M'} ${cx(i)} ${y(d.cum)}`).join(' ')
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="tnum">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={width - R} y1={y(t)} y2={y(t)} stroke="#0C1020" strokeOpacity={t === 0 ? 0.45 : 0.08} />
          <text x={L - 8} y={y(t) + 3} textAnchor="end" fontSize="8.5" fill="#0C1020" fillOpacity={0.55}>
            {t === 0 ? '0' : `${t > 0 ? '+' : '−'}${Math.abs(t) / 1000} k`}
          </text>
        </g>
      ))}
      {CASH.map((d, i) => {
        const top = y(Math.max(d.res, 0))
        const h = Math.abs(y(d.res) - y(0))
        const col = d.res < 0 ? HEX.rouge : HEX.vert
        const inside = h > 22
        const label = `${d.res > 0 ? '+' : '−'} ${fcfa(Math.abs(d.res))}`
        return (
          <g key={d.m}>
            <rect x={cx(i) - slot * 0.26} y={top} width={slot * 0.52} height={Math.max(h, 2)} rx={5} fill={col} />
            <text
              x={cx(i)}
              y={inside ? top + h / 2 + 3 : y(0) - 6}
              textAnchor="middle"
              fontSize="8.2"
              fontWeight={800}
              fill={inside ? '#fff' : col}
            >
              {label}
            </text>
            <text x={cx(i)} y={height - 10} textAnchor="middle" fontSize="9" fontWeight={600} fill="#0C1020" fillOpacity={0.7}>
              {d.m}
            </text>
          </g>
        )
      })}
      <path d={line} fill="none" stroke={HEX.bleu} strokeWidth={3} strokeLinejoin="round" />
      {CASH.map((d, i) => (
        <g key={`c${i}`}>
          <circle cx={cx(i)} cy={y(d.cum)} r={5.5} fill="#fff" stroke={HEX.bleu} strokeWidth={3} />
          <rect x={cx(i) - 30} y={d.cum < 0 ? y(d.cum) + 10 : y(d.cum) - 27} width={60} height={17} rx={8.5} fill={HEX.bleu} />
          <text x={cx(i)} y={d.cum < 0 ? y(d.cum) + 21.5 : y(d.cum) - 15.5} textAnchor="middle" fontSize="8" fontWeight={700} fill="#fff">
            {d.cum > 0 ? '+' : '−'} {fcfa(Math.abs(d.cum))}
          </text>
        </g>
      ))}
    </svg>
  )
}

/** Laying-rate ramp-up over the first six months. */
export function RampChart({ width = 330, height = 170 }: { width?: number; height?: number }) {
  const data = [15, 60, 80, 85, 85, 85]
  const L = 30
  const R = 12
  const T = 16
  const Bm = 24
  const x = (i: number) => L + (i / (data.length - 1)) * (width - L - R)
  const y = (v: number) => T + (1 - v / 100) * (height - T - Bm)
  const pts = data.map((v, i) => `${x(i)},${y(v)}`).join(' ')
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="tnum">
      <defs>
        <linearGradient id="ramp" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={HEX.bleu} stopOpacity={0.35} />
          <stop offset="1" stopColor={HEX.bleu} stopOpacity={0.02} />
        </linearGradient>
      </defs>
      {[0, 25, 50, 75, 100].map((t) => (
        <g key={t}>
          <line x1={L} x2={width - R} y1={y(t)} y2={y(t)} stroke="#0C1020" strokeOpacity={t === 0 ? 0.3 : 0.07} />
          <text x={L - 6} y={y(t) + 3} textAnchor="end" fontSize="8" fill="#0C1020" fillOpacity={0.5}>
            {t}%
          </text>
        </g>
      ))}
      <line x1={L} x2={width - R} y1={y(61)} y2={y(61)} stroke={HEX.rouge} strokeDasharray="4 3" strokeWidth={1.5} />
      <text x={width - R} y={y(61) + 11} textAnchor="end" fontSize="8" fontWeight={700} fill={HEX.rouge}>
        seuil 61 %
      </text>
      <polygon points={`${x(0)},${y(0)} ${pts} ${x(data.length - 1)},${y(0)}`} fill="url(#ramp)" />
      <polyline points={pts} fill="none" stroke={HEX.bleu} strokeWidth={3} strokeLinejoin="round" />
      {data.map((v, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(v)} r={4.5} fill="#fff" stroke={HEX.bleu} strokeWidth={2.5} />
          <text x={x(i)} y={y(v) - 9} textAnchor="middle" fontSize="8.5" fontWeight={800} fill={v >= 85 ? HEX.vert : '#0C1020'}>
            {v}%
          </text>
          <text x={x(i)} y={height - 8} textAnchor="middle" fontSize="8" fill="#0C1020" fillOpacity={0.6}>
            M{i + 1}
          </text>
        </g>
      ))}
    </svg>
  )
}

/** 10×10 dot grid: share of hens laying each day. */
export function DotMatrix({
  value = 85,
  color = HEX.bleu,
  empty = '#DDE0EC',
  size = 12,
  gap = 4,
}: {
  value?: number
  color?: string
  empty?: string
  size?: number
  gap?: number
}) {
  return (
    <div className="grid w-max grid-cols-10" style={{ gap }}>
      {Array.from({ length: 100 }, (_, i) => (
        <span
          key={i}
          className="block rounded-[45%_45%_48%_48%/58%_58%_42%_42%]"
          style={{ width: size, height: size * 1.22, background: i < value ? color : empty }}
        />
      ))}
    </div>
  )
}

/** Proportional strip of segments (100 %). */
export function StackBar({
  data,
  height = 26,
  showLabels = true,
}: {
  data: { label: string; value: number; color: string }[]
  height?: number
  showLabels?: boolean
}) {
  const total = data.reduce((s, d) => s + d.value, 0)
  return (
    <div className="flex w-full gap-[2px] overflow-hidden rounded-[8px]" style={{ height }}>
      {data.map((d) => (
        <div
          key={d.label}
          className="grid place-items-center overflow-hidden text-[8.5px] font-bold text-white"
          style={{ width: `${(d.value / total) * 100}%`, background: d.color }}
        >
          {showLabels && (d.value / total) * 100 >= 6 ? `${((d.value / total) * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %` : ''}
        </div>
      ))}
    </div>
  )
}
