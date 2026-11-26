import { HEX } from './ui'

const INK = HEX.ink

/** Top-down plan of the 5 m × 7 m henhouse, long axis east–west. */
export function FloorPlan({ width = 340 }: { width?: number }) {
  const W = 360
  const H = 300
  const m = 36 // px per metre
  const x0 = 54
  const y0 = 74
  const bw = 7 * m
  const bh = 5 * m
  return (
    <svg width={width} height={(width / W) * H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <pattern id="litter" width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill="#FBF6EA" />
          <circle cx="2" cy="3" r="0.9" fill="#E3D3A8" />
          <circle cx="6.5" cy="7" r="0.8" fill="#E8DAB4" />
        </pattern>
      </defs>

      {/* sun path, east → west, along the long axis */}
      <path d={`M ${x0 + bw + 22} ${y0 - 10} Q ${x0 + bw / 2} ${y0 - 64} ${x0 - 22} ${y0 - 10}`} fill="none" stroke="#F5A300" strokeWidth={1.6} strokeDasharray="4 4" />
      <circle cx={x0 + bw + 22} cy={y0 - 10} r={8} fill="#FFC21A" />
      <circle cx={x0 + bw / 2} cy={y0 - 37} r={11} fill="#FFB000" />
      <circle cx={x0 - 22} cy={y0 - 10} r={8} fill="#FFC21A" opacity={0.7} />
      <text x={x0 + bw / 2} y={y0 - 54} textAnchor="middle" fontSize="8.5" fontWeight={700} fill="#B37400">
        Trajet du soleil : il chauffe le toit, pas les côtés
      </text>

      {/* trees */}
      {[
        [x0 - 26, y0 + 22],
        [x0 - 24, y0 + bh - 16],
        [x0 + bw + 26, y0 + 30],
        [x0 + bw + 24, y0 + bh - 20],
        [x0 + 70, y0 + bh + 34],
        [x0 + 196, y0 + bh + 34],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={15} fill={HEX.vert} opacity={0.22} />
          <circle cx={cx} cy={cy} r={9} fill={HEX.vert} opacity={0.75} />
        </g>
      ))}

      {/* drainage channel */}
      <line x1={x0 - 6} x2={x0 + bw + 6} y1={y0 + bh + 12} y2={y0 + bh + 12} stroke={HEX.bleu} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
      <text x={x0 + bw / 2} y={y0 + bh + 26} textAnchor="middle" fontSize="8" fontWeight={600} fill={HEX.bleu}>
        caniveau d'évacuation
      </text>

      {/* building */}
      <rect x={x0} y={y0} width={bw} height={bh} fill="url(#litter)" stroke={INK} strokeWidth={4} rx={2} />
      <rect x={x0 + 4} y={y0 + 4} width={bw - 8} height={bh - 8} fill="none" stroke={INK} strokeOpacity={0.25} strokeDasharray="2 3" />

      {/* nest boxes along north wall */}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={x0 + 18 + i * 27} y={y0 + 8} width={22} height={18} rx={3} fill={HEX.rouge} />
      ))}
      {/* perches along east wall */}
      {Array.from({ length: 4 }, (_, i) => (
        <line key={i} x1={x0 + bw - 46 + i * 11} x2={x0 + bw - 46 + i * 11} y1={y0 + 44} y2={y0 + bh - 14} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      ))}
      {/* feeders + drinkers */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={x0 + 52 + i * 52} cy={y0 + 62} r={11} fill={HEX.vert} />
          <circle cx={x0 + 52 + i * 52} cy={y0 + 62} r={4} fill="#fff" />
          <circle cx={x0 + 78 + i * 52} cy={y0 + 100} r={10} fill={HEX.bleu} />
          <circle cx={x0 + 78 + i * 52} cy={y0 + 100} r={4} fill="#fff" />
        </g>
      ))}

      {/* door on west wall */}
      <rect x={x0 - 3} y={y0 + bh / 2 - 18} width={7} height={36} fill="#fff" />
      <path d={`M ${x0} ${y0 + bh / 2 - 18} A 36 36 0 0 1 ${x0 + 34} ${y0 + bh / 2 + 6}`} fill="none" stroke={INK} strokeOpacity={0.45} strokeDasharray="2 2" />
      <rect x={x0 - 26} y={y0 + bh / 2 - 7} width={14} height={14} rx={3} fill={INK} />

      {/* water tank outside */}
      <circle cx={x0 + bw + 26} cy={y0 + bh / 2 + 4} r={13} fill={HEX.bleu} />
      <text x={x0 + bw + 26} y={y0 + bh / 2 + 7} textAnchor="middle" fontSize="7" fontWeight={800} fill="#fff">
        500 L
      </text>

      {/* dimensions */}
      <line x1={x0} x2={x0 + bw} y1={y0 - 12} y2={y0 - 12} stroke={INK} strokeWidth={1} />
      <line x1={x0} x2={x0} y1={y0 - 16} y2={y0 - 8} stroke={INK} />
      <line x1={x0 + bw} x2={x0 + bw} y1={y0 - 16} y2={y0 - 8} stroke={INK} />
      <rect x={x0 + bw / 2 - 16} y={y0 - 19} width={32} height={14} rx={7} fill={INK} />
      <text x={x0 + bw / 2} y={y0 - 9} textAnchor="middle" fontSize="8.5" fontWeight={800} fill="#fff">
        7 m
      </text>
      <line x1={x0 - 42} x2={x0 - 42} y1={y0} y2={y0 + bh} stroke={INK} strokeWidth={1} />
      <rect x={x0 - 58} y={y0 + 30} width={32} height={14} rx={7} fill={INK} />
      <text x={x0 - 42} y={y0 + 40} textAnchor="middle" fontSize="8.5" fontWeight={800} fill="#fff">
        5 m
      </text>

      {/* compass */}
      <text x={x0 - 30} y={y0 + bh + 50} fontSize="9" fontWeight={800} fill={INK}>
        O
      </text>
      <text x={x0 + bw + 22} y={y0 + bh + 50} fontSize="9" fontWeight={800} fill={INK}>
        E
      </text>
      <text x={x0 + 104} y={y0 + bh - 32} textAnchor="middle" fontSize="11" fontWeight={800} fill={INK} fillOpacity={0.85}>
        35 m² · 150 poules
      </text>
      <text x={x0 + 104} y={y0 + bh - 18} textAnchor="middle" fontSize="8.5" fontWeight={600} fill={INK} fillOpacity={0.6}>
        ≈ 0,23 m² par poule
      </text>
    </svg>
  )
}

/** Parakou at the crossroads between southern Benin, Niger and Nigeria. */
export function Crossroads({ width = 300 }: { width?: number }) {
  const W = 300
  const H = 300
  const c = { x: 140, y: 150 }
  const routes = [
    { x: 140, y: 26, label: 'Niger', sub: 'au nord', color: HEX.vert },
    { x: 282, y: 168, label: 'Nigéria', sub: "à l'est", color: HEX.bleu },
    { x: 140, y: 280, label: 'Sud du Bénin', sub: 'Cotonou, Porto-Novo', color: HEX.rouge },
  ]
  return (
    <svg width={width} height={(width / W) * H} viewBox={`0 0 ${W} ${H}`}>
      {[96, 66, 38].map((r, i) => (
        <circle key={r} cx={c.x} cy={c.y} r={r} fill={HEX.rouge} fillOpacity={0.05 + i * 0.04} />
      ))}
      {routes.map((r) => (
        <g key={r.label}>
          <line x1={c.x} y1={c.y} x2={r.x} y2={r.y} stroke={r.color} strokeWidth={5} strokeLinecap="round" />
          <line x1={c.x} y1={c.y} x2={r.x} y2={r.y} stroke="#fff" strokeWidth={1.4} strokeDasharray="5 6" />
        </g>
      ))}
      {/* client markers */}
      {[
        [92, 112, HEX.bleu],
        [190, 118, HEX.vert],
        [96, 196, HEX.vert],
        [186, 200, HEX.bleu],
        [118, 92, HEX.rouge],
        [72, 150, HEX.rouge],
      ].map(([x, y, col], i) => (
        <circle key={i} cx={x as number} cy={y as number} r={5} fill={col as string} stroke="#fff" strokeWidth={2} />
      ))}
      <circle cx={c.x} cy={c.y} r={22} fill={INK} />
      <circle cx={c.x} cy={c.y} r={8} fill={HEX.rouge} />
      <rect x={c.x - 38} y={c.y + 28} width={76} height={20} rx={10} fill={INK} />
      <text x={c.x} y={c.y + 42} textAnchor="middle" fontSize="10" fontWeight={800} fill="#fff">
        PARAKOU
      </text>
      {routes.map((r, i) => {
        const lx = i === 1 ? r.x + 6 : r.x + 14
        const ly = i === 1 ? r.y + 22 : r.y + 4
        const anchor = i === 1 ? 'end' : 'start'
        return (
          <g key={`l${r.label}`}>
            <circle cx={r.x} cy={r.y} r={7} fill={r.color} stroke="#fff" strokeWidth={2.5} />
            <text x={lx} y={ly} textAnchor={anchor} fontSize="10.5" fontWeight={800} fill={r.color}>
              {r.label}
            </text>
            <text x={lx} y={ly + 11} textAnchor={anchor} fontSize="8" fill={INK} fillOpacity={0.6}>
              {r.sub}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/** 500-litre tank and how many days of drinking water it holds. */
export function Tank({ width = 120 }: { width?: number }) {
  const W = 120
  const H = 170
  return (
    <svg width={width} height={(width / W) * H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <clipPath id="tank">
          <rect x={18} y={20} width={84} height={104} rx={14} />
        </clipPath>
      </defs>
      <rect x={34} y={124} width={8} height={40} fill={INK} />
      <rect x={78} y={124} width={8} height={40} fill={INK} />
      <rect x={28} y={146} width={64} height={5} fill={INK} />
      <rect x={18} y={20} width={84} height={104} rx={14} fill={HEX.bleuSoft} stroke={INK} strokeWidth={3} />
      <g clipPath="url(#tank)">
        <rect x={18} y={38} width={84} height={90} fill={HEX.bleu} />
        <path d="M18 40 Q 39 32 60 40 T 102 40 V 48 H 18 Z" fill="#5C73FF" />
      </g>
      <rect x={18} y={20} width={84} height={104} rx={14} fill="none" stroke={INK} strokeWidth={3} />
      <rect x={44} y={12} width={32} height={10} rx={3} fill={INK} />
      <text x={60} y={86} textAnchor="middle" fontSize="20" fontWeight={800} fill="#fff">
        500 L
      </text>
      <text x={60} y={101} textAnchor="middle" fontSize="8" fontWeight={600} fill="#fff" fillOpacity={0.85}>
        à l'ombre, surélevé
      </text>
    </svg>
  )
}

/** Day arc from sunrise to sunset with the six daily tasks. */
export function DayArc({ width = 690 }: { width?: number }) {
  const W = 690
  const H = 150
  const steps = [
    { t: 6.5, label: '6 h 30', c: HEX.rouge },
    { t: 8, label: '8 h 00', c: HEX.vert },
    { t: 12, label: '12 h 00', c: HEX.bleu },
    { t: 15.5, label: '15 h 30', c: HEX.vert },
    { t: 16.5, label: '16 h 30', c: HEX.rouge },
    { t: 17.5, label: '17 h 30', c: HEX.bleu },
  ]
  const x0 = 40
  const x1 = W - 40
  const base = 128
  const peak = 26
  const px = (t: number) => x0 + ((t - 6) / 12) * (x1 - x0)
  // parabola through (x0, base), (mid, peak), (x1, base)
  const py = (x: number) => {
    const u = (x - x0) / (x1 - x0)
    return base - 4 * (base - peak) * u * (1 - u)
  }
  const path = Array.from({ length: 61 }, (_, i) => {
    const x = x0 + (i / 60) * (x1 - x0)
    return `${i ? 'L' : 'M'} ${x.toFixed(1)} ${py(x).toFixed(1)}`
  }).join(' ')
  return (
    <svg width={width} height={(width / W) * H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <linearGradient id="sky" x1="0" x2="1">
          <stop offset="0" stopColor="#FFE3B3" />
          <stop offset="0.5" stopColor="#FFF6DF" />
          <stop offset="1" stopColor="#FFD3C2" />
        </linearGradient>
      </defs>
      <path d={`${path} L ${x1} ${base} L ${x0} ${base} Z`} fill="url(#sky)" />
      <path d={path} fill="none" stroke="#F5A300" strokeWidth={2} strokeDasharray="5 5" />
      <line x1={x0 - 20} x2={x1 + 20} y1={base} y2={base} stroke={INK} strokeWidth={2} />
      <text x={x0 - 4} y={base + 16} fontSize="8.5" fontWeight={700} fill={INK} fillOpacity={0.6} textAnchor="middle">
        lever
      </text>
      <text x={x1 + 4} y={base + 16} fontSize="8.5" fontWeight={700} fill={INK} fillOpacity={0.6} textAnchor="middle">
        coucher
      </text>
      {steps.map((s, i) => {
        const x = px(s.t)
        const y = py(x)
        return (
          <g key={s.label}>
            <line x1={x} x2={x} y1={y} y2={base} stroke={s.c} strokeOpacity={0.5} strokeDasharray="2 3" />
            <circle cx={x} cy={y} r={13} fill={s.c} stroke="#fff" strokeWidth={3} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight={800} fill="#fff">
              {i + 1}
            </text>
            <text x={x} y={y - 19} textAnchor="middle" fontSize="9" fontWeight={800} fill={INK}>
              {s.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/** Phase 1 (35 m²) vs Phase 2 (≈117 m²) drawn to scale. */
export function SurfaceCompare({ width = 236 }: { width?: number }) {
  const s = 16
  const W = 228
  const H = 186
  const p2w = 13 * s
  const p2h = 9 * s
  const ox = 10
  const oy = 34
  return (
    <svg width={width} height={(width / W) * H} viewBox={`0 0 ${W} ${H}`}>
      <rect x={ox} y={oy} width={p2w} height={p2h} rx={6} fill={HEX.vertSoft} stroke={HEX.vert} strokeWidth={2.5} strokeDasharray="6 4" />
      <rect x={ox} y={oy} width={7 * s} height={5 * s} rx={6} fill={HEX.bleu} />
      <text x={ox + (7 * s) / 2} y={oy + (5 * s) / 2 - 1} textAnchor="middle" fontSize="17" fontWeight={800} fill="#fff">
        35 m²
      </text>
      <text x={ox + (7 * s) / 2} y={oy + (5 * s) / 2 + 14} textAnchor="middle" fontSize="9.5" fontWeight={600} fill="#fff" fillOpacity={0.9}>
        Phase 1 · 150 poules
      </text>
      <text x={ox + p2w - 12} y={oy + p2h - 28} textAnchor="end" fontSize="19" fontWeight={800} fill={HEX.vert}>
        + 82 m²
      </text>
      <text x={ox + p2w - 12} y={oy + p2h - 13} textAnchor="end" fontSize="9.5" fontWeight={600} fill={INK} fillOpacity={0.65}>
        d'extension
      </text>
      <text x={ox} y={oy - 20} fontSize="8" fontWeight={700} fill={HEX.vert} letterSpacing="1.5">
        SURFACES À L'ÉCHELLE
      </text>
      <text x={ox} y={oy - 7} fontSize="11" fontWeight={800} fill={INK}>
        Phase 2 : ≈ 117 m² · 500 poules
      </text>
    </svg>
  )
}
