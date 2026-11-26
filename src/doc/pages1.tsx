import {
  ArrowRight,
  Banknote,
  Bird,
  CalendarDays,
  Columns3,
  DoorClosed,
  Egg,
  Fence,
  Gauge as GaugeIcon,
  Grid3x3,
  HandCoins,
  Handshake,
  House,
  Layers,
  NotebookPen,
  PiggyBank,
  Plus,
  Ruler,
  Scale,
  Sprout,
  Store,
  Target,
  TrendingUp,
  UtensilsCrossed,
  Wallet,
  Waves,
} from 'lucide-react'
import { img } from './assets'
import { Donut, Gauge } from './charts'
import { Crossroads, FloorPlan } from './illustrations'
import {
  A,
  ArrowDot,
  B,
  Band,
  Binder,
  CheckCard,
  Circle,
  ContHead,
  FloatCard,
  H3,
  HEX,
  IconChip,
  Kicker,
  Logo,
  Mark,
  N,
  NumBadge,
  P,
  Page,
  Photo,
  PhotoTile,
  Pill,
  Ribbon,
  RotTag,
  SectionHead,
  SolidCard,
  StatBox,
  Steps,
  Table,
  TintRow,
  type Accent,
} from './ui'

export function Cover() {
  return (
    <section className="page bg-bleu text-white">
      <Circle color={HEX.rouge} size="72mm" className="-right-[20mm] -top-[22mm]" />
      <Ribbon variant="serpentine" color={HEX.vert} width={580} className="-right-[68mm] top-[66mm]" />
      <Circle color={HEX.vert} size="13mm" className="bottom-[60mm] left-[9mm]" />
      <Circle color="#fff" size="6mm" className="left-[118mm] top-[40mm] opacity-90" />

      <div className="absolute left-[14mm] right-[14mm] top-[13mm] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo size={20} light />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Ponte Plus Bénin</span>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-[8.5px] font-bold uppercase tracking-[0.2em] text-bleu">Plan d'affaires · Novembre 2026</span>
      </div>

      <div className="absolute left-[14mm] top-[34mm] w-[120mm]">
        <h1 className="font-display text-[102px] font-extrabold leading-[0.88] tracking-[-0.05em]">
          Ponte
          <br />
          <Mark color={HEX.lime}>Plus</Mark>
          <br />
          Bénin
        </h1>
        <p className="mt-6 max-w-[92mm] font-display text-[25px] font-bold leading-[1.12] tracking-[-0.015em]">
          Produire plus d'œufs,
          <br />
          créer plus de valeur.
        </p>
        <p className="mt-2 max-w-[92mm] text-[10.5px] leading-snug text-white/80">Plan d'affaires de la ferme avicole de Parakou (Bénin) · Novembre 2026</p>
        <div className="mt-6 flex items-center gap-2">
          <span className="rounded-[9px] bg-white px-4 py-2.5 text-[10px] font-semibold text-ink/60">Ferme avicole · Parakou, Nord-Bénin</span>
          <span className="grid size-[36px] place-items-center rounded-[9px] bg-vert">
            <ArrowRight size={17} strokeWidth={2.6} />
          </span>
        </div>
      </div>

      <div className="absolute bottom-[46mm] left-[72mm] right-0 top-[150mm] overflow-hidden rounded-l-[26px]">
        <img src={img('cover')} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '55% center' }} />
      </div>
      <FloatCard className="left-[42mm] top-[160mm] w-[58mm] text-ink">
        <span className="absolute -right-2.5 -top-2.5 grid size-[24px] place-items-center rounded-[8px] bg-vert text-white ring-[3px] ring-white">
          <Plus size={14} strokeWidth={3} />
        </span>
        <div className="font-display text-[12.5px] font-extrabold">Œufs frais de consommation</div>
        <div className="mt-1 text-[8.8px] leading-[1.4] text-ink/65">Livrés chaque semaine aux ménages, boutiques, restaurants et boulangeries.</div>
      </FloatCard>
      <FloatCard className="bottom-[52mm] right-[10mm] flex w-[64mm] items-center gap-3 text-ink">
        <IconChip icon={Egg} accent="rouge" size={36} />
        <div>
          <div className="tnum font-display text-[19px] font-extrabold leading-none">3 825 œufs</div>
          <div className="mt-1 text-[8.8px] text-ink/65">produits chaque mois par 150 poules</div>
        </div>
      </FloatCard>

      <div className="absolute bottom-[14mm] left-[14mm] right-[14mm] grid grid-cols-3 gap-3">
        {[
          { v: '150', l: 'poules pondeuses · poulailler de 35 m²', c: 'bg-rouge text-white' },
          { v: '2 500 000', l: "FCFA d'investissement de départ", c: 'bg-vert text-white' },
          { v: '80 500', l: 'FCFA de bénéfice mensuel', c: 'bg-white text-bleu' },
        ].map((s) => (
          <div key={s.v} className={`rounded-[16px] px-4 py-3.5 ${s.c}`}>
            <div className="tnum whitespace-nowrap font-display text-[28px] font-extrabold leading-none tracking-[-0.03em]">{s.v}</div>
            <div className="mt-1.5 text-[9px] font-semibold leading-snug opacity-85">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

const TOC: { n: string; t: string; p: number; a: Accent }[] = [
  { n: '01', t: 'Résumé du projet', p: 3, a: 'bleu' },
  { n: '02', t: 'Présentation de la ferme et de sa mission', p: 5, a: 'vert' },
  { n: '03', t: 'Le marché et les clients', p: 7, a: 'rouge' },
  { n: '04', t: 'Le site et le poulailler', p: 9, a: 'bleu' },
  { n: '05', t: "Les poules, l'aliment et l'eau", p: 11, a: 'vert' },
  { n: '06', t: "La santé des poules et l'hygiène", p: 13, a: 'rouge' },
  { n: '07', t: 'La production', p: 14, a: 'bleu' },
  { n: '08', t: "Du poulailler au client : la logistique d'une journée", p: 15, a: 'vert' },
  { n: '09', t: "L'organisation et le calendrier", p: 16, a: 'rouge' },
  { n: '10', t: "L'investissement de départ", p: 17, a: 'bleu' },
  { n: '11', t: 'Les charges mensuelles', p: 19, a: 'rouge' },
  { n: '12', t: 'Les résultats et la rentabilité', p: 20, a: 'vert' },
  { n: '13', t: 'Le plan de trésorerie des six premiers mois', p: 22, a: 'bleu' },
  { n: '14', t: 'Les risques et les solutions', p: 23, a: 'rouge' },
  { n: '15', t: 'Le développement de la ferme', p: 24, a: 'vert' },
  { n: '16', t: "L'impact de la ferme", p: 25, a: 'bleu' },
  { n: '17', t: 'Conclusion', p: 26, a: 'rouge' },
  { n: 'A1', t: 'Annexe 1 – Petit lexique', p: 27, a: 'vert' },
  { n: 'A2', t: 'Annexe 2 – Registre journalier de production', p: 28, a: 'bleu' },
]

export function Contents() {
  return (
    <Page n={2} label="Sommaire" accent="rouge" deco={<Ribbon variant="coil" color={HEX.bleu} width={400} className="-left-[34mm] bottom-[10mm]" />}>
      <div className="flex min-h-0 flex-1 gap-8">
        <div className="flex w-[64mm] shrink-0 flex-col">
          <Kicker n="00" accent="rouge">
            Plan d'affaires
          </Kicker>
          <h2 className="mt-3 font-display text-[46px] font-extrabold leading-[0.92] tracking-[-0.045em]">Sommaire</h2>
          <P className="mt-3">17 chapitres et 2 annexes pour découvrir la ferme, du premier sac d'aliment jusqu'à la livraison.</P>
          <div className="relative mt-6 h-[560px]">
            <Circle color={HEX.vert} size={130} className="-right-[12px] -top-[12px]" />
            <Photo name="hands-eggs" className="absolute bottom-[86px] left-0 right-[20px] top-[10px]" />
            <div className="absolute bottom-0 right-0 w-[205px] rounded-[18px] bg-bleu p-4 text-white shadow-[0_12px_30px_rgb(12_16_32/0.25)]">
              <div className="font-display text-[34px] font-extrabold leading-[0.5] text-[#7CF5B4]">“</div>
              <p className="mt-1 font-display text-[13px] font-bold leading-[1.28]">L'œuf est l'aliment protéiné le plus accessible pour les familles du Nord-Bénin.</p>
            </div>
          </div>
        </div>
        <div className="relative flex min-w-0 flex-1 flex-col justify-between py-0.5">
          <span className="absolute bottom-3 left-[12px] top-3 border-l-[2px] border-dotted border-ink/25" />
          {TOC.map((e) => (
            <div key={e.n} className="relative flex items-center gap-3.5">
              <NumBadge n={e.n} accent={e.a} size={26} />
              <span className="flex-1 font-display text-[12.2px] font-bold leading-tight text-ink">{e.t}</span>
              <span className={`tnum rounded-full px-2 py-0.5 text-[9.5px] font-extrabold ${A[e.a].soft} ${A[e.a].text}`}>p. {String(e.p).padStart(2, '0')}</span>
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}

export function Summary() {
  return (
    <Page n={3} label="01 · Résumé du projet" accent="bleu">
      <div className="flex shrink-0 gap-6">
        <div className="flex w-[262px] shrink-0 flex-col">
          <SectionHead num="01" kicker="Synthèse" title={<>Résumé<br />du projet</>} accent="bleu" />
          <p className="font-display text-[15px] font-bold leading-[1.35] tracking-[-0.01em] text-ink">
            <span className="text-bleu">PONTE PLUS BÉNIN</span> est une ferme moderne de poules pondeuses, installée à Parakou, au cœur du Nord-Bénin.
          </p>
          <P className="mt-3">
            La ferme démarre avec un premier lot de <N>150 poules</N> logées dans un poulailler de <N>35 m²</N>, sur un terrain déjà disponible. Elle
            produit des œufs frais de consommation et les livre chaque semaine aux ménages, aux boutiques, aux restaurants et aux boulangeries de la
            ville.
          </P>
        </div>
        <div className="relative h-[420px] flex-1">
          <Circle color={HEX.vert} size={150} className="-right-[12px] -top-[12px]" />
          <Photo name="aerial" className="absolute bottom-0 left-[34px] right-0 top-[16px]" rounded="rounded-[20px]" />
          <RotTag accent="rouge" rotate={-6} className="right-[20px] top-[40px]">
            Parakou · Nord-Bénin
          </RotTag>
          <FloatCard className="bottom-[24px] left-0 w-[200px]">
            <div className="font-display text-[12.5px] font-extrabold leading-tight">Ce que finance l'investissement</div>
            <ul className="mt-2 space-y-[5px] text-[9.2px] font-medium text-ink/80">
              {['La construction du poulailler', "L'achat des poules", 'Le matériel', "Les premiers sacs d'aliment", 'Les vaccins', "Une réserve d'argent"].map((t, i) => (
                <li key={t} className="flex items-center gap-2">
                  <span className={`size-[7px] rounded-[2px] ${[A.bleu, A.vert, A.rouge][i % 3].bg}`} />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-2 flex justify-end">
              <ArrowDot accent="bleu" />
            </div>
          </FloatCard>
        </div>
      </div>
      <P className="mt-5 shrink-0">
        L'investissement de départ est de <N accent="bleu">2 500 000 FCFA</N>. Il finance la construction du poulailler, l'achat des poules, le
        matériel, les premiers sacs d'aliment, les vaccins, et il garde une réserve d'argent qui sécurise les premiers mois. Une fois la ponte installée,
        la ferme produit <N>3 825 œufs par mois</N>, soit <N>127,5 plateaux</N> de 30 œufs, et encaisse <N accent="vert">280 500 FCFA</N> de recettes
        mensuelles.
      </P>
      <div className="mt-5 flex min-h-0 flex-1 gap-6">
        <PhotoTile name="farmer" className="w-[225px] shrink-0" accent="rouge" title="Le promoteur" sub="Dirige la ferme au quotidien, les achats et les ventes" pos="center 22%" />
        <div className="grid flex-1 grid-cols-2 content-center gap-x-7 gap-y-5 pl-4 pr-3">
          <SolidCard accent="bleu" badge="vert" icon={PiggyBank} title="Investissement total" value="2 500 000" unit="FCFA">
            Terrain déjà disponible
          </SolidCard>
          <SolidCard accent="vert" badge="rouge" icon={TrendingUp} title="Recettes mensuelles" value="280 500" unit="FCFA" side="right">
            127,5 plateaux × 2 200 FCFA
          </SolidCard>
          <SolidCard accent="rouge" badge="bleu" icon={Egg} title="Production mensuelle" value="3 825" unit="œufs">
            soit 127,5 plateaux de 30 œufs
          </SolidCard>
          <SolidCard accent="mist" badge="rouge" icon={Target} title="Seuil de rentabilité" value="91" unit="plateaux / mois" side="right">
            largement dépassé avec 85 % de ponte
          </SolidCard>
        </div>
      </div>
    </Page>
  )
}

const KEYS: { l: string; v: string; u?: string; s?: string; icon: typeof Bird; a: Accent; solid?: boolean }[] = [
  { l: 'Nombre de poules pondeuses', v: '150', icon: Bird, a: 'rouge' },
  { l: 'Surface du poulailler', v: '35', u: 'm²', s: '5 m × 7 m', icon: Ruler, a: 'vert' },
  { l: 'Investissement total', v: '2 500 000', u: 'FCFA', icon: PiggyBank, a: 'bleu', solid: true },
  { l: 'Taux de ponte moyen', v: '85', u: '%', s: '85 poules sur 100 pondent chaque jour', icon: GaugeIcon, a: 'rouge', solid: true },
  { l: 'Œufs par jour', v: '127,5', s: 'soit 128 œufs', icon: Egg, a: 'vert' },
  { l: 'Œufs par mois', v: '3 825', icon: CalendarDays, a: 'bleu' },
  { l: 'Plateaux de 30 œufs par mois', v: '127,5', icon: Grid3x3, a: 'rouge' },
  { l: 'Prix moyen du plateau', v: '2 200', u: 'FCFA', icon: Banknote, a: 'vert' },
  { l: 'Recette mensuelle', v: '280 500', u: 'FCFA', icon: TrendingUp, a: 'bleu' },
  { l: 'Charges mensuelles', v: '200 000', u: 'FCFA', icon: Wallet, a: 'rouge' },
  { l: 'Bénéfice mensuel', v: '80 500', u: 'FCFA', icon: HandCoins, a: 'vert', solid: true },
  { l: 'Seuil de rentabilité', v: '91', u: 'plateaux / mois', icon: Target, a: 'bleu' },
]

export function KeyFigures() {
  return (
    <Page n={4} label="01 · Chiffres clés" accent="bleu" deco={<Ribbon variant="swoosh" color={HEX.vert} width={440} className="-right-[36mm] top-[16mm]" />}>
      <ContHead num="01" kicker="Tableau de bord" title="Les chiffres clés de la ferme" accent="bleu" />
      <div className="relative flex h-[300px] shrink-0 gap-7">
        <div className="flex w-[57%] flex-col rounded-[22px] bg-rouge p-5 text-white">
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/80">Un mois de pleine production</div>
          <div className="mt-2 font-display text-[31px] font-extrabold leading-[1.0] tracking-[-0.035em]">
            Une ferme rentable
            <br />
            dès le quatrième mois
          </div>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <StatBox accent="vert" label="Recette mensuelle" value="280 500" unit="FCFA" />
            <StatBox accent="bleu" label="Bénéfice mensuel" value="80 500" unit="FCFA" />
          </div>
        </div>
        <Binder rings={9} style={{ left: 'calc(57% + 14px)', top: 0, bottom: 0, transform: 'translateX(-50%)' }} />
        <div className="relative flex flex-1 flex-col overflow-hidden rounded-[22px] bg-bleu p-5 text-white">
          <div className="pl-3 text-[9px] font-bold uppercase tracking-[0.22em] text-white/80">Taux de ponte moyen</div>
          <div className="relative mt-4 flex justify-center">
            <Gauge value={85} marker={61} size={224} stroke={24} color="#fff" track="rgba(255,255,255,0.22)" markerColor={HEX.lime} />
            <div className="tnum absolute inset-x-0 bottom-0 text-center font-display text-[52px] font-extrabold leading-none tracking-[-0.04em]">85 %</div>
          </div>
          <div className="mt-auto pl-3 text-[9.4px] leading-snug text-white/85">
            85 poules sur 100 pondent chaque jour.
            <br />
            <span className="font-bold text-[#7CF5B4]">Seuil de rentabilité : 61 %</span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid min-h-0 flex-1 grid-cols-4 grid-rows-3 gap-3">
        {KEYS.map((k) => {
          const a = A[k.a]
          return (
            <div key={k.l} className={`relative flex flex-col rounded-[18px] p-3.5 ${k.solid ? `${a.bg} text-white` : 'bg-mist text-ink'}`}>
              <span className={`absolute right-3 top-3 grid size-[26px] place-items-center rounded-full ${k.solid ? `bg-white ${a.text}` : `${a.bg} text-white`}`}>
                <k.icon size={13} strokeWidth={2.4} />
              </span>
              <div className="pr-9 text-[9.2px] font-bold leading-tight">{k.l}</div>
              <div className="mt-auto">
                <div className={`tnum whitespace-nowrap font-display text-[25px] font-extrabold leading-none tracking-[-0.035em] ${k.solid ? '' : a.text}`}>
                  {k.v}
                  {k.u && <span className="ml-1 text-[9.5px] font-bold tracking-normal">{k.u}</span>}
                </div>
                {k.s && <div className={`mt-1 text-[8.2px] leading-tight ${k.solid ? 'text-white/80' : 'text-ink/60'}`}>{k.s}</div>}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex shrink-0 items-center gap-2 rounded-[18px] bg-ink px-4 py-3.5 text-white">
        {[
          ['3 825', 'œufs / mois'],
          ['÷ 30', 'œufs par plateau'],
          ['127,5', 'plateaux'],
          ['× 2 200', 'FCFA le plateau'],
          ['280 500', 'FCFA de recettes'],
        ].map(([v, l], i) => (
          <div key={l} className="flex flex-1 items-center gap-2">
            <div className="flex-1 text-center">
              <div className={`tnum font-display text-[18px] font-extrabold leading-none ${i === 4 ? 'text-[#7CF5B4]' : ''}`}>{v}</div>
              <div className="mt-1 text-[8.2px] text-white/65">{l}</div>
            </div>
            {i < 4 && <ArrowRight size={14} className="text-white/35" />}
          </div>
        ))}
      </div>
    </Page>
  )
}

export function Presentation() {
  return (
    <Page n={5} label="02 · Présentation" accent="vert">
      <div className="relative h-[430px] shrink-0">
        <Photo name="parakou" className="absolute bottom-0 left-[175px] right-0 top-0" pos="center 60%" rounded="rounded-[22px]" />
        <div className="absolute left-0 top-[14px] flex h-[330px] w-[330px] flex-col rounded-[22px] bg-vert p-6 text-white shadow-[0_14px_34px_rgb(12_16_32/0.22)]">
          <Kicker n="02" accent="bleu" light>
            La ferme
          </Kicker>
          <h2 className="mt-4 font-display text-[37px] font-extrabold leading-[0.98] tracking-[-0.035em]">Présentation de la ferme et de sa mission</h2>
          <ArrowDot accent="rouge" className="mt-auto" />
        </div>
        <Ribbon variant="coil" color={HEX.bleu} width={360} className="left-[150px] top-[268px] z-10" />
        <RotTag accent="rouge" rotate={-7} className="right-[200px] top-[40px]">
          Ménages
        </RotTag>
        <RotTag accent="bleu" rotate={6} className="right-[24px] top-[96px]">
          Commerces
        </RotTag>
        <RotTag accent="vert" rotate={-4} className="bottom-[26px] right-[30px]">
          Restaurants
        </RotTag>
      </div>

      <Band accent="bleu" className="mt-6 shrink-0 py-6 text-white">
        <div className="grid grid-cols-3">
          {[
            {
              t: 'Une ville carrefour',
              c: 'text-[#7CF5B4]',
              d: "Parakou, grande ville de carrefour entre le Sud du pays, le Niger et le Nigéria, concentre des milliers de ménages, de commerces et de restaurants qui achètent des œufs toute l'année.",
            },
            {
              t: 'Au plus près des clients',
              c: 'text-[#FF9AA7]',
              d: "PONTE PLUS BÉNIN s'installe au plus près de ces clients pour leur offrir des œufs frais, propres et disponibles à la même adresse tout au long de la semaine.",
            },
            { t: 'La protéine accessible', c: 'text-white', d: "L'œuf est l'aliment protéiné le plus accessible pour les familles du Nord-Bénin." },
          ].map((c, i) => (
            <div key={c.t} className={`${i ? 'border-l border-white/20 pl-5' : ''} ${i < 2 ? 'pr-5' : ''}`}>
              <div className={`font-display text-[14.5px] font-extrabold ${c.c}`}>{c.t}</div>
              <p className="mt-2 text-[9.6px] leading-[1.55] text-white/85">{c.d}</p>
            </div>
          ))}
        </div>
      </Band>

      <div className="mt-6 flex min-h-0 flex-1 gap-5">
        <div className="flex w-[52%] flex-col items-center justify-center rounded-[22px] bg-mist p-3">
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-vert">Une ville carrefour</div>
          <Crossroads width={250} />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-2.5">
          <TintRow icon={House} accent="rouge" title="Ménages">
            Des œufs frais pour les familles, toute la semaine
          </TintRow>
          <TintRow icon={Store} accent="vert" title="Commerces">
            Boutiques, supérettes, boulangeries et pâtisseries
          </TintRow>
          <TintRow icon={UtensilsCrossed} accent="bleu" title="Restaurants">
            Maquis, restaurants et hôtels de la ville
          </TintRow>
          <div className="rounded-[16px] bg-ink px-4 py-3 text-[9.6px] font-medium leading-snug text-white">
            Des clients qui achètent des œufs <span className="font-bold text-[#7CF5B4]">toute l'année</span>.
          </div>
        </div>
      </div>
    </Page>
  )
}

const OBJECTIVES: { v: string; u: string; t: string; a: Accent }[] = [
  { v: '150', u: 'poules', t: 'Installer un premier lot de 150 poules pondeuses dans un poulailler adapté au climat chaud de Parakou.', a: 'rouge' },
  { v: '85 %', u: 'de ponte', t: 'Atteindre un taux de ponte moyen de 85 % et produire 128 œufs chaque jour.', a: 'vert' },
  { v: '30', u: 'plateaux par semaine', t: 'Vendre 30 plateaux par semaine à des clients réguliers.', a: 'bleu' },
  { v: '80 500', u: 'FCFA par mois', t: "Dégager un bénéfice mensuel de 80 500 FCFA dès le quatrième mois après l'arrivée des poules.", a: 'rouge' },
  { v: '500', u: 'poules', t: "Financer, avec les premiers bénéfices, l'agrandissement du poulailler pour atteindre 500 poules.", a: 'vert' },
]

export function Mission() {
  return (
    <Page n={6} label="02 · Mission et objectifs" accent="vert" deco={<Ribbon variant="coil" color={HEX.vert} width={300} className="-left-[18mm] bottom-[16mm]" />}>
      <ContHead num="02" kicker="Mission" title="Une mission simple, des objectifs chiffrés" accent="vert" />
      <div className="flex h-[370px] shrink-0 gap-7">
        <div className="relative w-[56%]">
          <Circle color={HEX.rouge} size={110} className="-left-[12px] -top-[6px]" />
          <Photo name="breakfast" className="absolute bottom-[60px] left-[14px] right-[34px] top-[10px]" rounded="rounded-[20px]" />
          <div className="absolute bottom-0 right-0 w-[270px] rounded-[18px] bg-bleu p-4 text-white shadow-[0_12px_30px_rgb(12_16_32/0.25)]">
            <div className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-white/75">Notre mission</div>
            <p className="mt-1.5 font-display text-[14px] font-bold leading-[1.25]">
              Produire régulièrement des œufs de qualité, vendre à un prix juste et construire, étape par étape, une exploitation durable qui crée des
              emplois locaux.
            </p>
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-between py-1 pl-3">
          <SolidCard accent="rouge" badge="vert" icon={Egg} title="Qualité">
            Des œufs frais, propres et produits régulièrement
          </SolidCard>
          <SolidCard accent="vert" badge="bleu" icon={Scale} title="Prix juste">
            Vente en direct, sans marge d'intermédiaire
          </SolidCard>
          <SolidCard accent="bleu" badge="rouge" icon={Sprout} title="Durabilité">
            Une exploitation qui grandit étape par étape et crée des emplois locaux
          </SolidCard>
        </div>
      </div>
      <P className="mt-5 shrink-0">
        Le promoteur dirige la ferme au quotidien, s'occupe des achats et des ventes, et s'appuie sur un <B accent="vert">aide d'élevage</B> et sur un{' '}
        <B accent="bleu">vétérinaire</B> pour le suivi des animaux.
      </P>
      <div className="mt-6 flex min-h-0 flex-1 gap-8">
        <div className="w-[190px] shrink-0">
          <h3 className="font-display text-[32px] font-extrabold leading-[0.98] tracking-[-0.035em]">
            Objectifs
            <br />
            du projet
          </h3>
          <P className="mt-3">Cinq étapes chiffrées, du premier lot de poules jusqu'à l'agrandissement.</P>
        </div>
        <div className="flex-1">
          <Steps
            gap={13}
            items={OBJECTIVES.map((o) => ({
              a: o.a,
              t: (
                <>
                  <span className={A[o.a].text}>{o.v}</span> {o.u}
                </>
              ),
              d: o.t,
            }))}
          />
        </div>
      </div>
    </Page>
  )
}

const SEGMENTS = [
  { name: 'shop', cat: 'Boutiques et supérettes', n: 10, share: '33 %', mode: 'Livraison deux fois par semaine', a: 'rouge' as Accent, pos: 'center 35%' },
  { name: 'maquis', cat: 'Restaurants, maquis et hôtels', n: 8, share: '27 %', mode: 'Livraison selon commande', a: 'bleu' as Accent, pos: '42% center' },
  { name: 'bakery', cat: 'Boulangeries et pâtisseries', n: 6, share: '20 %', mode: 'Livraison hebdomadaire', a: 'vert' as Accent, pos: 'center 35%' },
  { name: 'reseller', cat: 'Ménages et revendeuses', n: 6, share: '20 %', mode: 'Vente directe à la ferme', a: 'ink' as Accent, pos: 'center 25%' },
]

export function Market() {
  return (
    <Page n={7} label="03 · Marché" accent="rouge">
      <div className="flex h-[310px] shrink-0 gap-6">
        <div className="relative flex w-[315px] shrink-0 flex-col overflow-hidden rounded-[22px] bg-bleu p-6 text-white">
          <Circle color={HEX.rouge} size={110} className="-bottom-[44px] -right-[34px]" />
          <Kicker n="03" accent="rouge" light>
            Débouchés
          </Kicker>
          <h2 className="mt-3 font-display text-[35px] font-extrabold leading-[0.98] tracking-[-0.035em]">
            Le marché
            <br />
            et les clients
          </h2>
          <p className="mt-3 text-[9.8px] leading-[1.55] text-white/85">
            Les œufs se vendent partout, tous les jours, et la demande reste stable parce que les familles, les commerces et les restaurants en achètent
            en permanence.
          </p>
          <ArrowDot accent="vert" className="relative mt-auto" />
        </div>
        <div className="flex flex-1 flex-col">
          <P>
            La ferme choisit de <B accent="rouge">vendre en direct</B>, ce qui lui permet de proposer des œufs plus frais que ceux qui arrivent de loin et
            de garder elle-même la marge normalement perçue par les intermédiaires.
          </P>
          <P className="mt-3">
            La production de <N accent="rouge">30 plateaux par semaine</N> est répartie entre <B>quatre catégories de clients</B>. Cette répartition évite
            de dépendre d'un seul acheteur et assure des ventes chaque jour de la semaine.
          </P>
          <div className="mt-auto grid grid-cols-2 gap-x-7 pl-4 pr-3">
            <SolidCard accent="rouge" badge="vert" icon={Grid3x3} value="30" unit="plateaux">
              vendus chaque semaine
            </SolidCard>
            <SolidCard accent="mist" badge="bleu" icon={Store} value="4" unit="catégories" side="right">
              de clients, des ventes chaque jour
            </SolidCard>
          </div>
        </div>
      </div>
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-4 gap-3">
        {SEGMENTS.map((s) => (
          <PhotoTile
            key={s.name}
            name={s.name}
            pos={s.pos}
            accent={s.a}
            title={s.cat}
            sub={s.mode}
            top={
              <div className="mb-2">
                <span className="tnum font-display text-[30px] font-extrabold leading-none">{s.n}</span>
                <span className="ml-1 text-[8.5px] font-semibold text-white/85">plateaux / sem.</span>
              </div>
            }
          >
            <span className="absolute right-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 font-display text-[12px] font-extrabold" style={{ color: A[s.a].hex }}>
              {s.share}
            </span>
          </PhotoTile>
        ))}
      </div>
    </Page>
  )
}

export function MarketSplit() {
  const donut = SEGMENTS.map((s) => ({ label: s.cat, value: s.n, color: A[s.a].hex }))
  return (
    <Page n={8} label="03 · Marché" accent="rouge" deco={<Ribbon variant="arch" color={HEX.rouge} width={200} className="-right-[6mm] top-[2mm]" />}>
      <ContHead num="03" kicker="Ventes" title={<>Répartition des ventes<br />et recherche de clients</>} accent="rouge" />
      <div className="flex shrink-0 items-center gap-6 rounded-[22px] bg-mist p-5">
        <Donut data={donut} size={180} stroke={32}>
          <div>
            <div className="tnum font-display text-[36px] font-extrabold leading-none tracking-[-0.04em]">30</div>
            <div className="text-[9px] font-semibold leading-tight text-ink/60">
              plateaux
              <br />
              par semaine
            </div>
          </div>
        </Donut>
        <div className="grid flex-1 grid-cols-2 gap-2.5">
          {SEGMENTS.map((s, i) => (
            <CheckCard key={s.cat} accent={s.a} solid={i === 0} title={s.cat} className={i === 0 ? '' : 'bg-white'}>
              <span className={`tnum font-display text-[19px] font-extrabold ${i === 0 ? 'text-white' : A[s.a].text}`}>{s.share}</span>
              <span className="ml-1.5">· {s.n} plateaux / semaine</span>
            </CheckCard>
          ))}
        </div>
      </div>

      <Table
        className="mt-4 shrink-0"
        accent="rouge"
        cols={[{ label: 'Catégorie de clients' }, { label: 'Plateaux par semaine', align: 'center' }, { label: 'Part des ventes', align: 'center' }, { label: 'Mode de vente' }]}
        rows={SEGMENTS.map((s) => [
          <span className="flex items-center gap-2">
            <span className={`size-2 rounded-full ${A[s.a].bg}`} />
            {s.cat}
          </span>,
          s.n,
          <Pill accent={s.a === 'ink' ? 'bleu' : s.a}>{s.share}</Pill>,
          s.mode,
        ])}
        foot={['Total', '30', '100 %', '']}
      />

      <div className="relative mt-5 min-h-0 flex-1">
        <Circle color={HEX.vert} size={160} className="-right-[14px] -top-[12px]" />
        <Photo name="prospecting" className="absolute bottom-0 left-[150px] right-0 top-[8px]" pos="center 35%" rounded="rounded-[22px]" />
        <FloatCard className="left-0 top-[30px] w-[250px]">
          <div className="font-display text-[13.5px] font-extrabold leading-tight">Chaque plateau a déjà son acheteur</div>
          <p className="mt-1.5 text-[9.1px] leading-[1.5] text-ink/75">
            La recherche de clients commence <N accent="rouge">deux mois avant</N> l'arrivée des poules. Le promoteur visite les points de vente, note leurs
            besoins hebdomadaires et obtient un engagement de commande régulière. Ainsi, dès les premiers œufs, chaque plateau trouve son acheteur.
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {[
              { icon: Store, t: 'Visiter les points de vente', a: 'rouge' as const },
              { icon: NotebookPen, t: 'Noter les besoins hebdomadaires', a: 'vert' as const },
              { icon: Handshake, t: 'Obtenir un engagement de commande', a: 'bleu' as const },
            ].map((s) => (
              <li key={s.t} className="flex items-center gap-2 text-[9.3px] font-semibold text-ink">
                <IconChip icon={s.icon} accent={s.a} size={22} />
                {s.t}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex justify-end">
            <ArrowDot accent="rouge" />
          </div>
        </FloatCard>
        <div className="absolute bottom-[18px] right-[18px] z-20 w-[255px]">
          <SolidCard accent="bleu" badge="vert" icon={Wallet} title="Paiement à la livraison">
            Les clients réguliers de longue date peuvent bénéficier d'un règlement hebdomadaire.
          </SolidCard>
        </div>
      </div>
    </Page>
  )
}

const BUILD: { e: string; r: string; icon: typeof Bird; a: Accent; b: Accent }[] = [
  { e: 'Sol en ciment, légèrement incliné', r: "Se nettoie facilement et évacue l'eau de lavage", icon: Layers, a: 'bleu', b: 'vert' },
  { e: 'Toiture en tôles', r: 'Protège de la pluie et du soleil', icon: House, a: 'rouge', b: 'bleu' },
  { e: 'Poteaux solides', r: 'Portent la toiture pendant de nombreuses années', icon: Columns3, a: 'vert', b: 'rouge' },
  { e: 'Muret bas et grillage sur les côtés', r: "Laissent l'air circuler et gardent les prédateurs à distance", icon: Fence, a: 'bleu', b: 'rouge' },
  { e: "Caniveau d'évacuation", r: "Dirige l'eau loin du bâtiment", icon: Waves, a: 'rouge', b: 'vert' },
  { e: 'Porte sécurisée avec cadenas', r: 'Protège les poules et les œufs', icon: DoorClosed, a: 'vert', b: 'bleu' },
]

export function Site() {
  return (
    <Page n={9} label="04 · Site et poulailler" accent="bleu" deco={<Ribbon variant="coil" color={HEX.bleu} width={340} className="-left-[22mm] bottom-[6mm]" />}>
      <div className="flex shrink-0 gap-6">
        <div className="flex w-[255px] shrink-0 flex-col">
          <SectionHead num="04" kicker="Infrastructure" title={<>Le site et<br />le poulailler</>} accent="bleu" />
          <P>
            Le terrain est disponible et <B accent="bleu">appartient au promoteur</B> : aucun achat de terrain n'est nécessaire. Le poulailler est
            construit sur la partie la plus haute du terrain, ce qui protège les poules de l'humidité et permet à l'eau de pluie de s'écouler
            naturellement.
          </P>
        </div>
        <div className="relative h-[410px] flex-1">
          <Circle color={HEX.vert} size={150} className="-left-[4px] -top-[8px]" />
          <Circle color={HEX.rouge} size={96} className="-bottom-[10px] -right-[12px]" />
          <Photo name="henhouse" className="absolute bottom-[14px] left-[26px] right-[10px] top-[16px]" rounded="rounded-[22px]" />
          <FloatCard className="-left-[8px] bottom-[42px] w-[178px]">
            {[
              ['35 m²', 'Surface : 5 m × 7 m', 'bleu'],
              ['0,23 m²', 'Espace par poule', 'vert'],
              ['0 FCFA', 'Achat de terrain', 'rouge'],
            ].map(([v, l, a], i) => (
              <div key={v} className={`flex items-baseline justify-between gap-2 ${i ? 'mt-1.5 border-t border-ink/[0.07] pt-1.5' : ''}`}>
                <span className={`tnum font-display text-[16px] font-extrabold ${A[a as Accent].text}`}>{v}</span>
                <span className="text-right text-[8.6px] text-ink/65">{l}</span>
              </div>
            ))}
          </FloatCard>
        </div>
      </div>
      <P className="mt-5 shrink-0">
        Le bâtiment mesure <N>5 m de large sur 7 m de long</N>, soit <N accent="bleu">35 m²</N>. Chaque poule dispose ainsi d'environ <N>0,23 m²</N> (35 m²
        ÷ 150 poules), ce qui lui laisse l'espace nécessaire pour circuler, manger et pondre sans se gêner. Les poules vivent au sol sur une{' '}
        <B>litière</B>, c'est-à-dire une couche de copeaux de bois ou de paille sèche qui absorbe l'humidité et garde le sol propre.
      </P>
      <H3 accent="bleu" className="mt-5 shrink-0">
        Les éléments de construction
      </H3>
      <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 content-start gap-x-8 gap-y-3.5 px-4">
        {BUILD.map((b, i) => (
          <SolidCard key={b.e} accent={b.a} badge={b.b} icon={b.icon} side={i % 2 ? 'right' : 'left'} title={b.e}>
            {b.r}
          </SolidCard>
        ))}
      </div>
    </Page>
  )
}

export function SiteDesign() {
  return (
    <Page n={10} label="04 · Site et poulailler" accent="bleu" deco={<Ribbon variant="arch" color={HEX.vert} width={190} className="-right-[5mm] top-[2mm]" />}>
      <ContHead num="04" kicker="Conception" title={<>Un bâtiment pensé<br />pour le climat de Parakou</>} accent="bleu" />
      <div className="relative h-[290px] shrink-0 overflow-hidden rounded-[22px] bg-[#F7F3EA]">
        <img src={img('iso-henhouse')} alt="Illustration du poulailler" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: 'center 55%' }} />
        <RotTag accent="bleu" rotate={-6} className="left-[18px] top-[20px]">
          Orientation est-ouest
        </RotTag>
        <RotTag accent="vert" rotate={5} className="bottom-[24px] left-[34px]">
          Arbres d'ombrage
        </RotTag>
        <RotTag accent="rouge" rotate={-4} className="bottom-[30px] right-[24px]">
          Réservoir de 500 litres
        </RotTag>
      </div>
      <div className="mt-4 grid shrink-0 grid-cols-2 gap-6">
        <P>
          Le bâtiment est orienté dans le sens <B accent="bleu">est-ouest</B> : le soleil chauffe alors surtout le toit et très peu les côtés, ce qui garde
          l'intérieur plus frais. Des arbres plantés autour du poulailler offrent de l'ombre supplémentaire sans bloquer le passage du vent.
        </P>
        <P>
          À l'intérieur, la ferme installe des <B accent="rouge">pondoirs</B>, ce sont de petites caisses garnies de paille où les poules vont pondre, des{' '}
          <B accent="vert">mangeoires</B>, des <B accent="bleu">abreuvoirs</B> et des <B>perchoirs</B> sur lesquels les poules se reposent la nuit.
        </P>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 gap-5">
        <div className="flex w-[52%] flex-col rounded-[22px] bg-mist p-4">
          <div className="flex items-center justify-between">
            <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-bleu">Plan du poulailler</div>
            <Pill accent="bleu" solid>
              Orientation est-ouest
            </Pill>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <FloorPlan width={330} />
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[8.8px] font-semibold text-ink/80">
            {[
              ['bg-rouge', 'Pondoirs garnis de paille'],
              ['bg-vert', 'Mangeoires'],
              ['bg-bleu', 'Abreuvoirs et réservoir'],
              ['bg-ink', 'Perchoirs pour la nuit'],
            ].map(([c, l]) => (
              <span key={l} className="flex items-center gap-1.5">
                <span className={`size-2.5 rounded-[3px] ${c}`} />
                {l}
              </span>
            ))}
          </div>
        </div>
        <div className="relative flex-1">
          <Circle color={HEX.rouge} size={120} className="-bottom-[4px] -right-[6px]" />
          <Photo name="interior" className="absolute bottom-[14px] left-0 right-[14px] top-0" caption="Litière de copeaux, pondoirs et mangeoires" accent="vert" pos="40% center" rounded="rounded-[22px]" />
        </div>
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-4 gap-2.5">
        <CheckCard accent="rouge" solid title="Pondoirs" mark="1">
          Petites caisses garnies de paille où les poules pondent
        </CheckCard>
        <CheckCard accent="vert" title="Mangeoires" mark="2">
          Aliment distribué chaque matin dès 6 h 30
        </CheckCard>
        <CheckCard accent="bleu" title="Abreuvoirs" mark="3">
          Eau propre et fraîche, nettoyés chaque jour
        </CheckCard>
        <CheckCard accent="ink" title="Perchoirs" mark="4">
          Les poules s'y reposent la nuit
        </CheckCard>
      </div>
    </Page>
  )
}

