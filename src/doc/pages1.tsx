import {
  Banknote,
  Bird,
  CalendarDays,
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
  Ruler,
  Scale,
  Sprout,
  Store,
  Target,
  TrendingUp,
  UtensilsCrossed,
  Wallet,
  Waves,
  Columns3,
} from 'lucide-react'
import { img } from './assets'
import { Columns, Donut, Gauge } from './charts'
import { Crossroads, FloorPlan } from './illustrations'
import { A, B, ContHead, H3, HEX, IconChip, Logo, N, P, Page, Photo, Pill, SectionHead, Stat, Table, TriBar, type Accent } from './ui'

export function Cover() {
  return (
    <section className="page bg-ink text-white">
      <img src={img('cover')} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '60% center' }} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(12_16_32/0.55)_0%,rgb(12_16_32/0.05)_28%,rgb(12_16_32/0.35)_55%,rgb(12_16_32/0.96)_82%)]" />
      <div className="absolute left-[14mm] right-[14mm] top-[13mm] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo size={20} light />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Ponte Plus Bénin</span>
        </div>
        <span className="rounded-full border border-white/40 px-3 py-1 text-[8.5px] font-semibold uppercase tracking-[0.22em]">
          Plan d'affaires · Novembre 2026
        </span>
      </div>

      <div className="absolute bottom-[22mm] left-[14mm] right-[14mm]">
        <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-white/90">
          <span className="h-[2px] w-10 bg-rouge" />
          Ferme avicole · Parakou, Nord-Bénin
        </div>
        <h1 className="font-display text-[104px] font-extrabold leading-[0.84] tracking-[-0.05em]">
          Ponte
          <br />
          Plus Bénin
        </h1>
        <TriBar className="mt-6 h-[7px] w-[72mm] rounded-full" />
        <p className="mt-6 max-w-[140mm] font-display text-[25px] font-medium leading-[1.18] tracking-[-0.01em]">
          Produire plus d'œufs, créer plus de valeur.
        </p>
        <p className="mt-2 text-[11px] text-white/70">Plan d'affaires de la ferme avicole de Parakou (Bénin) · Novembre 2026</p>

        <div className="mt-9 grid grid-cols-3 gap-3">
          {[
            { v: '150', l: 'poules pondeuses dans un poulailler de 35 m²', c: 'bg-rouge' },
            { v: '3 825', l: 'œufs frais produits chaque mois', c: 'bg-vert' },
            { v: '80 500', l: 'FCFA de bénéfice mensuel', c: 'bg-bleu' },
          ].map((s) => (
            <div key={s.v} className={`rounded-[14px] px-4 py-3.5 ${s.c}`}>
              <div className="tnum font-display text-[34px] font-extrabold leading-none tracking-[-0.03em]">{s.v}</div>
              <div className="mt-1.5 text-[9.5px] font-medium leading-snug text-white/90">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <TriBar className="absolute inset-x-0 bottom-0 h-[5mm]" />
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
    <Page n={2} label="Sommaire" accent="rouge">
      <div className="flex min-h-0 flex-1 gap-7">
        <div className="relative w-[66mm] shrink-0">
          <Photo name="hands-eggs" className="absolute inset-0" rounded="rounded-[16px]" pos="center" />
          <div className="absolute inset-x-3 bottom-3 rounded-[12px] bg-white p-4 shadow-[0_6px_24px_rgb(0_0_0/0.2)]">
            <div className="font-display text-[40px] font-extrabold leading-[0.6] text-rouge">“</div>
            <p className="font-display text-[14px] font-semibold leading-[1.3] tracking-[-0.01em] text-ink">
              L'œuf est l'aliment protéiné le plus accessible pour les familles du Nord-Bénin.
            </p>
            <TriBar className="mt-3 h-[3px] w-14 rounded-full" />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="text-[9px] font-bold uppercase tracking-[0.26em] text-rouge">Plan d'affaires 2026</div>
          <h2 className="mt-1 font-display text-[46px] font-extrabold leading-none tracking-[-0.04em]">Sommaire</h2>
          <div className="mt-5 flex flex-1 flex-col justify-between">
            {TOC.map((e) => (
              <div key={e.n} className="flex items-center gap-3 border-b border-ink/[0.07] pb-[7px]">
                <span className={`tnum grid h-[24px] w-[30px] shrink-0 place-items-center rounded-[7px] text-[10px] font-extrabold text-white ${A[e.a].bg}`}>
                  {e.n}
                </span>
                <span className="flex-1 text-[11.2px] font-semibold leading-tight text-ink">{e.t}</span>
                <span className={`tnum text-[11px] font-bold ${A[e.a].text}`}>{String(e.p).padStart(2, '0')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  )
}

export function Summary() {
  return (
    <Page n={3} label="01 · Résumé du projet" accent="bleu">
      <SectionHead num="01" kicker="Chapitre 01 · Synthèse" title="Résumé du projet" accent="bleu" />
      <Photo name="aerial" className="h-[290px] shrink-0" caption="Le site de la ferme à Parakou, sur un terrain déjà disponible" accent="vert" />
      <div className="mt-5 flex min-h-0 flex-1 gap-5">
        <div className="flex w-[57%] flex-col">
          <p className="font-display text-[15.5px] font-medium leading-[1.42] tracking-[-0.01em] text-ink">
            <B accent="bleu">PONTE PLUS BÉNIN</B> est une ferme moderne de poules pondeuses, installée à Parakou, au cœur du Nord-Bénin.
          </p>
          <P className="mt-3">
            La ferme démarre avec un premier lot de <N>150 poules</N> logées dans un poulailler de <N>35 m²</N>, sur un terrain déjà disponible. Elle
            produit des œufs frais de consommation et les livre chaque semaine aux ménages, aux boutiques, aux restaurants et aux boulangeries de la
            ville.
          </P>
          <P className="mt-3">
            L'investissement de départ est de <N accent="bleu">2 500 000 FCFA</N>. Il finance la construction du poulailler, l'achat des poules, le
            matériel, les premiers sacs d'aliment, les vaccins, et il garde une réserve d'argent qui sécurise les premiers mois. Une fois la ponte
            installée, la ferme produit <N>3 825 œufs par mois</N>, soit <N>127,5 plateaux</N> de 30 œufs, et encaisse{' '}
            <N accent="vert">280 500 FCFA</N> de recettes mensuelles.
          </P>
          <div className="mt-auto grid grid-cols-2 gap-2.5">
            <Stat value="2 500 000" unit="FCFA" label="Investissement total de départ" accent="bleu" />
            <Stat value="280 500" unit="FCFA" label="Recettes encaissées chaque mois" accent="vert" />
            <Stat value="3 825" unit="œufs" label="Production mensuelle, soit 127,5 plateaux" accent="rouge" variant="soft" />
            <Stat value="91" unit="plateaux" label="Seuil de rentabilité mensuel" accent="bleu" variant="line" />
          </div>
        </div>
        <Photo name="farmer" className="flex-1" pos="center 25%" caption="Le promoteur, aux commandes de la ferme" accent="rouge" />
      </div>
    </Page>
  )
}

const KEYS: { l: string; v: string; u?: string; s?: string; icon: typeof Bird; a: Accent }[] = [
  { l: 'Nombre de poules pondeuses', v: '150', icon: Bird, a: 'rouge' },
  { l: 'Surface du poulailler', v: '35', u: 'm²', s: '5 m × 7 m', icon: Ruler, a: 'vert' },
  { l: 'Investissement total', v: '2 500 000', u: 'FCFA', icon: PiggyBank, a: 'bleu' },
  { l: 'Taux de ponte moyen', v: '85', u: '%', s: '85 poules sur 100 pondent chaque jour', icon: GaugeIcon, a: 'rouge' },
  { l: 'Œufs par jour', v: '127,5', s: 'soit 128 œufs', icon: Egg, a: 'vert' },
  { l: 'Œufs par mois', v: '3 825', icon: CalendarDays, a: 'bleu' },
  { l: 'Plateaux de 30 œufs par mois', v: '127,5', icon: Grid3x3, a: 'rouge' },
  { l: 'Prix moyen du plateau', v: '2 200', u: 'FCFA', icon: Banknote, a: 'vert' },
  { l: 'Recette mensuelle', v: '280 500', u: 'FCFA', icon: TrendingUp, a: 'bleu' },
  { l: 'Charges mensuelles', v: '200 000', u: 'FCFA', icon: Wallet, a: 'rouge' },
  { l: 'Bénéfice mensuel', v: '80 500', u: 'FCFA', icon: HandCoins, a: 'vert' },
  { l: 'Seuil de rentabilité', v: '91', u: 'plateaux / mois', icon: Target, a: 'bleu' },
]

export function KeyFigures() {
  return (
    <Page n={4} label="01 · Chiffres clés" accent="bleu">
      <ContHead num="01" kicker="Chapitre 01 · Tableau de bord" title="Les chiffres clés de la ferme" accent="bleu" />
      <div className="flex shrink-0 gap-4">
        <div className="relative flex w-[56%] flex-col overflow-hidden rounded-[16px] bg-bleu p-5 text-white">
          <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/80">Taux de ponte moyen</div>
          <div className="relative mt-3 flex justify-center">
            <Gauge value={85} marker={61} size={290} stroke={30} color="#fff" track="rgba(255,255,255,0.22)" markerColor={HEX.rouge} />
            <div className="absolute inset-x-0 bottom-0 text-center">
              <div className="tnum font-display text-[64px] font-extrabold leading-none tracking-[-0.04em]">85 %</div>
              <div className="text-[10px] font-medium text-white/85">85 poules sur 100 pondent chaque jour</div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-[9px] font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="h-[10px] w-[3px] rounded-full bg-rouge" />
              Seuil de rentabilité : 61 %
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 font-bold text-bleu">Marge : 36,5 plateaux / mois</span>
          </div>
        </div>
        <div className="flex flex-1 flex-col rounded-[16px] bg-paper p-5">
          <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-ink/55">Un mois type · en FCFA</div>
          <div className="mt-1 font-display text-[16px] font-bold leading-tight">Recettes, charges, bénéfice</div>
          <div className="mt-auto pt-3">
            <Columns
              height={104}
              data={[
                { label: 'Recettes', value: 280500, color: HEX.bleu },
                { label: 'Charges', value: 200000, color: HEX.rouge },
                { label: 'Bénéfice', value: 80500, color: HEX.vert },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 grid flex-1 grid-cols-4 grid-rows-3 gap-2.5">
        {KEYS.map((k) => (
          <div key={k.l} className={`flex flex-col rounded-[13px] p-3 ${A[k.a].soft}`}>
            <IconChip icon={k.icon} accent={k.a} size={26} />
            <div className="mt-auto">
              <div className={`tnum whitespace-nowrap font-display text-[25px] font-extrabold leading-none tracking-[-0.035em] ${A[k.a].text}`}>
                {k.v}
                {k.u && <span className="ml-1 text-[9.5px] font-bold tracking-normal">{k.u}</span>}
              </div>
              <div className="mt-1 text-[9px] font-semibold leading-tight text-ink">{k.l}</div>
              {k.s && <div className="mt-0.5 text-[8.2px] leading-tight text-ink/60">{k.s}</div>}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex shrink-0 items-center gap-2 rounded-[14px] bg-ink px-4 py-3.5 text-white">
        {[
          ['3 825', 'œufs / mois'],
          ['÷ 30', 'œufs par plateau'],
          ['127,5', 'plateaux'],
          ['× 2 200', 'FCFA le plateau'],
          ['280 500', 'FCFA de recettes'],
        ].map(([v, l], i) => (
          <div key={l} className="flex flex-1 items-center gap-2">
            <div className="flex-1 text-center">
              <div className={`tnum font-display text-[18px] font-extrabold leading-none ${i === 4 ? 'text-[#5CF0A2]' : ''}`}>{v}</div>
              <div className="mt-1 text-[8.2px] text-white/65">{l}</div>
            </div>
            {i < 4 && <span className="text-[14px] font-bold text-white/35">→</span>}
          </div>
        ))}
      </div>
    </Page>
  )
}

export function Presentation() {
  return (
    <Page n={5} label="02 · Présentation" accent="vert">
      <SectionHead num="02" kicker="Chapitre 02 · La ferme" title={<>Présentation de la ferme<br />et de sa mission</>} accent="vert" />
      <Photo name="parakou" className="min-h-[260px] flex-1" caption="Parakou, grande ville carrefour du Nord-Bénin" accent="vert" pos="center 60%" />
      <div className="mt-5 flex shrink-0 gap-5">
        <div className="flex w-[54%] flex-col">
          <p className="border-l-[4px] border-vert pl-4 font-display text-[19px] font-bold leading-[1.22] tracking-[-0.015em] text-ink">
            L'œuf est l'aliment protéiné le plus accessible pour les familles du Nord-Bénin.
          </p>
          <P className="mt-4">
            Parakou, grande ville de carrefour entre le Sud du pays, le Niger et le Nigéria, concentre des milliers de ménages, de commerces et de
            restaurants qui achètent des œufs toute l'année.
          </P>
          <P className="mt-3">
            <B accent="vert">PONTE PLUS BÉNIN</B> s'installe au plus près de ces clients pour leur offrir des œufs frais, propres et disponibles à la
            même adresse tout au long de la semaine.
          </P>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[
              { icon: House, l: 'Ménages', a: 'rouge' as const },
              { icon: Store, l: 'Commerces', a: 'vert' as const },
              { icon: UtensilsCrossed, l: 'Restaurants', a: 'bleu' as const },
            ].map((c) => (
              <div key={c.l} className={`flex items-center gap-2 rounded-[10px] p-2 ${A[c.a].soft}`}>
                <IconChip icon={c.icon} accent={c.a} size={24} />
                <span className="text-[9.5px] font-bold text-ink">{c.l}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-[10px] bg-ink px-3 py-2.5 text-[9.5px] font-medium leading-snug text-white">
            Des clients qui achètent des œufs <span className="font-bold text-[#5CF0A2]">toute l'année</span>, à quelques minutes de la ferme.
          </div>
        </div>
        <div className="flex flex-1 flex-col items-center rounded-[16px] bg-paper px-3 pb-2 pt-4">
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-vert">Une ville carrefour</div>
          <Crossroads width={270} />
        </div>
      </div>
    </Page>
  )
}

const OBJECTIVES: { v: string; u: string; t: string; a: Accent }[] = [
  { v: '150', u: 'poules', t: 'Installer un premier lot de 150 poules pondeuses dans un poulailler adapté au climat chaud de Parakou.', a: 'rouge' },
  { v: '85 %', u: '128 œufs / jour', t: 'Atteindre un taux de ponte moyen de 85 % et produire 128 œufs chaque jour.', a: 'vert' },
  { v: '30', u: 'plateaux / semaine', t: 'Vendre 30 plateaux par semaine à des clients réguliers.', a: 'bleu' },
  { v: '80 500', u: 'FCFA / mois', t: "Dégager un bénéfice mensuel de 80 500 FCFA dès le quatrième mois après l'arrivée des poules.", a: 'rouge' },
  { v: '500', u: 'poules', t: "Financer, avec les premiers bénéfices, l'agrandissement du poulailler pour atteindre 500 poules.", a: 'vert' },
]

export function Mission() {
  return (
    <Page n={6} label="02 · Mission et objectifs" accent="vert">
      <ContHead num="02" kicker="Chapitre 02 · suite" title="Une mission simple, des objectifs chiffrés" accent="vert" />
      <div className="flex min-h-0 flex-1 gap-4">
        <Photo name="breakfast" className="flex-1" caption="Des œufs frais sur la table des familles" accent="rouge" />
        <div className="flex w-[43%] flex-col rounded-[16px] bg-vert p-5 text-white">
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/80">Notre mission</div>
          <p className="mt-3 font-display text-[21px] font-bold leading-[1.22] tracking-[-0.015em]">
            Produire régulièrement des œufs de qualité, vendre à un prix juste et construire, étape par étape, une exploitation durable qui crée des
            emplois locaux.
          </p>
          <p className="mt-auto border-t border-white/25 pt-3 text-[10.2px] leading-[1.55] text-white/90">
            Le promoteur dirige la ferme au quotidien, s'occupe des achats et des ventes, et s'appuie sur un aide d'élevage et sur un vétérinaire pour
            le suivi des animaux.
          </p>
        </div>
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-3 gap-2.5">
        {[
          { icon: Egg, t: 'Qualité', d: 'Des œufs frais, propres et réguliers', a: 'rouge' as const },
          { icon: Scale, t: 'Prix juste', d: 'Vente directe, sans intermédiaire', a: 'bleu' as const },
          { icon: Sprout, t: 'Durabilité', d: 'Une croissance pas à pas, des emplois locaux', a: 'vert' as const },
        ].map((p) => (
          <div key={p.t} className="flex items-center gap-3 rounded-[12px] border border-ink/10 p-3">
            <IconChip icon={p.icon} accent={p.a} size={34} />
            <div>
              <div className={`font-display text-[13px] font-bold ${A[p.a].text}`}>{p.t}</div>
              <div className="text-[9px] leading-snug text-ink/70">{p.d}</div>
            </div>
          </div>
        ))}
      </div>

      <H3 accent="vert" className="mt-5 shrink-0">
        Objectifs du projet
      </H3>
      <div className="mt-3 flex shrink-0 flex-col gap-2">
        {OBJECTIVES.map((o, i) => (
          <div key={o.t} className="flex items-stretch overflow-hidden rounded-[12px] bg-paper">
            <div className={`flex w-[150px] shrink-0 flex-col justify-center px-4 py-2.5 text-white ${A[o.a].bg}`}>
              <div className="tnum font-display text-[24px] font-extrabold leading-none tracking-[-0.03em]">{o.v}</div>
              <div className="mt-0.5 text-[8.5px] font-semibold text-white/85">{o.u}</div>
            </div>
            <div className="flex flex-1 items-center gap-3 px-4">
              <span className={`tnum font-display text-[11px] font-extrabold ${A[o.a].text}`}>0{i + 1}</span>
              <span className="text-[10.5px] font-medium leading-snug text-ink">{o.t}</span>
            </div>
          </div>
        ))}
      </div>
    </Page>
  )
}

const SEGMENTS = [
  { name: 'shop', cat: 'Boutiques et supérettes', n: 10, share: '33 %', mode: 'Livraison deux fois par semaine', a: 'rouge' as Accent, pos: 'center 40%' },
  { name: 'maquis', cat: 'Restaurants, maquis et hôtels', n: 8, share: '27 %', mode: 'Livraison selon commande', a: 'bleu' as Accent, pos: 'center' },
  { name: 'bakery', cat: 'Boulangeries et pâtisseries', n: 6, share: '20 %', mode: 'Livraison hebdomadaire', a: 'vert' as Accent, pos: 'center 40%' },
  { name: 'reseller', cat: 'Ménages et revendeuses', n: 6, share: '20 %', mode: 'Vente directe à la ferme', a: 'ink' as Accent, pos: 'center 30%' },
]

export function Market() {
  return (
    <Page n={7} label="03 · Marché" accent="rouge">
      <SectionHead num="03" kicker="Chapitre 03 · Débouchés" title="Le marché et les clients" accent="rouge" />
      <div className="grid shrink-0 grid-cols-2 gap-5">
        <P>
          Les œufs se vendent partout, tous les jours, et la demande reste stable parce que les familles, les commerces et les restaurants en achètent
          en permanence. La ferme choisit de <B accent="rouge">vendre en direct</B>, ce qui lui permet de proposer des œufs plus frais que ceux qui
          arrivent de loin et de garder elle-même la marge normalement perçue par les intermédiaires.
        </P>
        <P>
          La production de <N accent="rouge">30 plateaux par semaine</N> est répartie entre <B>quatre catégories de clients</B>. Cette répartition
          évite de dépendre d'un seul acheteur et assure des ventes chaque jour de la semaine.
        </P>
      </div>
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3">
        {SEGMENTS.map((s) => (
          <div key={s.name} className="relative">
            <Photo name={s.name} className="absolute inset-0" pos={s.pos} />
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 rounded-[12px] bg-white p-3 shadow-[0_6px_20px_rgb(0_0_0/0.18)]">
              <div>
                <div className="text-[10.5px] font-bold leading-tight text-ink">{s.cat}</div>
                <div className="mt-0.5 text-[8.5px] text-ink/60">{s.mode}</div>
              </div>
              <div className={`shrink-0 rounded-[9px] px-2.5 py-1.5 text-right text-white ${A[s.a].bg}`}>
                <div className="tnum font-display text-[18px] font-extrabold leading-none">{s.n}</div>
                <div className="text-[7.5px] font-semibold text-white/85">plateaux / sem.</div>
              </div>
            </div>
            <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold text-white ${A[s.a].bg}`}>{s.share}</span>
          </div>
        ))}
      </div>
    </Page>
  )
}

export function MarketSplit() {
  const donut = SEGMENTS.map((s) => ({ label: s.cat, value: s.n, color: A[s.a].hex }))
  return (
    <Page n={8} label="03 · Marché" accent="rouge">
      <ContHead num="03" kicker="Chapitre 03 · suite" title="Répartition des ventes et recherche de clients" accent="rouge" />
      <div className="flex shrink-0 gap-5 rounded-[16px] bg-paper p-5">
        <Donut data={donut} size={190} stroke={34}>
          <div>
            <div className="tnum font-display text-[38px] font-extrabold leading-none tracking-[-0.04em]">30</div>
            <div className="text-[9px] font-semibold leading-tight text-ink/60">
              plateaux
              <br />
              par semaine
            </div>
          </div>
        </Donut>
        <div className="flex flex-1 flex-col justify-center gap-2.5">
          {SEGMENTS.map((s) => (
            <div key={s.cat} className="flex items-center gap-3">
              <span className={`h-[30px] w-[6px] rounded-full ${A[s.a].bg}`} />
              <div className="flex-1">
                <div className="text-[10.5px] font-bold text-ink">{s.cat}</div>
                <div className="text-[8.8px] text-ink/60">{s.mode}</div>
              </div>
              <div className="tnum w-[70px] text-right">
                <span className={`font-display text-[18px] font-extrabold ${A[s.a].text}`}>{s.share}</span>
              </div>
            </div>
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

      <div className="mt-5 flex min-h-0 flex-1 gap-4">
        <Photo name="prospecting" className="w-[52%]" caption="Le promoteur note les besoins hebdomadaires d'un restaurant" accent="rouge" pos="center 35%" />
        <div className="flex flex-1 flex-col">
          <H3 accent="rouge">Chaque plateau a déjà son acheteur</H3>
          <P className="mt-2">
            La recherche de clients commence <N accent="rouge">deux mois avant</N> l'arrivée des poules. Le promoteur visite les points de vente, note
            leurs besoins hebdomadaires et obtient un engagement de commande régulière. Ainsi, dès les premiers œufs, chaque plateau trouve son
            acheteur.
          </P>
          <div className="mt-3 flex flex-col gap-1.5">
            {[
              { icon: Store, t: 'Visiter les points de vente', a: 'rouge' as const },
              { icon: NotebookPen, t: 'Noter les besoins hebdomadaires', a: 'vert' as const },
              { icon: Handshake, t: 'Obtenir un engagement de commande', a: 'bleu' as const },
            ].map((s, i) => (
              <div key={s.t} className="flex items-center gap-2.5 rounded-[10px] bg-paper px-2.5 py-2">
                <IconChip icon={s.icon} accent={s.a} size={24} />
                <span className="text-[9.8px] font-semibold text-ink">
                  <span className={`${A[s.a].text} mr-1`}>{i + 1}.</span>
                  {s.t}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto rounded-[12px] bg-bleu p-3.5 text-white">
            <div className="flex items-center gap-2 text-[8.5px] font-bold uppercase tracking-[0.18em] text-white/80">
              <Wallet size={13} /> Paiement
            </div>
            <p className="mt-1.5 text-[10px] font-medium leading-snug">
              Le paiement s'effectue à la livraison ; les clients réguliers de longue date peuvent bénéficier d'un règlement hebdomadaire.
            </p>
          </div>
        </div>
      </div>
    </Page>
  )
}

const BUILD: { e: string; r: string; icon: typeof Bird; a: Accent }[] = [
  { e: 'Sol en ciment, légèrement incliné', r: "Se nettoie facilement et évacue l'eau de lavage", icon: Layers, a: 'bleu' },
  { e: 'Toiture en tôles', r: 'Protège de la pluie et du soleil', icon: House, a: 'rouge' },
  { e: 'Poteaux solides', r: 'Portent la toiture pendant de nombreuses années', icon: Columns3, a: 'vert' },
  { e: 'Muret bas et grillage sur les côtés', r: "Laissent l'air circuler et gardent les prédateurs à distance", icon: Fence, a: 'bleu' },
  { e: "Caniveau d'évacuation", r: "Dirige l'eau loin du bâtiment", icon: Waves, a: 'rouge' },
  { e: 'Porte sécurisée avec cadenas', r: 'Protège les poules et les œufs', icon: DoorClosed, a: 'vert' },
]

export function Site() {
  return (
    <Page n={9} label="04 · Site et poulailler" accent="bleu">
      <SectionHead num="04" kicker="Chapitre 04 · Infrastructure" title="Le site et le poulailler" accent="bleu" />
      <Photo name="henhouse" className="min-h-[240px] flex-1" caption="Le poulailler, construit sur la partie la plus haute du terrain" accent="bleu" />
      <div className="mt-5 flex shrink-0 gap-5">
        <div className="flex-1">
          <P>
            Le terrain est disponible et <B accent="bleu">appartient au promoteur</B> : aucun achat de terrain n'est nécessaire. Le poulailler est
            construit sur la partie la plus haute du terrain, ce qui protège les poules de l'humidité et permet à l'eau de pluie de s'écouler
            naturellement.
          </P>
          <P className="mt-3">
            Le bâtiment mesure <N>5 m de large sur 7 m de long</N>, soit <N accent="bleu">35 m²</N>. Chaque poule dispose ainsi d'environ{' '}
            <N>0,23 m²</N> (35 m² ÷ 150 poules), ce qui lui laisse l'espace nécessaire pour circuler, manger et pondre sans se gêner. Les poules vivent
            au sol sur une <B>litière</B>, c'est-à-dire une couche de copeaux de bois ou de paille sèche qui absorbe l'humidité et garde le sol propre.
          </P>
        </div>
        <div className="flex w-[160px] shrink-0 flex-col gap-2">
          <Stat value="35" unit="m²" label="Surface du poulailler (5 m × 7 m)" accent="bleu" />
          <Stat value="0,23" unit="m²" label="Espace disponible par poule" accent="vert" />
          <Stat value="0" unit="FCFA" label="Achat de terrain : le terrain est déjà disponible" accent="rouge" variant="soft" />
        </div>
      </div>
      <Table
        className="mt-5 shrink-0"
        accent="bleu"
        cols={[{ label: 'Élément de construction' }, { label: 'Rôle' }]}
        rows={BUILD.map((b) => [
          <span className="flex items-center gap-2.5">
            <IconChip icon={b.icon} accent={b.a} size={22} soft />
            {b.e}
          </span>,
          <span className="block pt-[3px]">{b.r}</span>,
        ])}
      />
    </Page>
  )
}

export function SiteDesign() {
  return (
    <Page n={10} label="04 · Site et poulailler" accent="bleu">
      <ContHead num="04" kicker="Chapitre 04 · suite" title="Un bâtiment pensé pour le climat de Parakou" accent="bleu" />
      <div className="relative h-[300px] shrink-0 overflow-hidden rounded-[16px] bg-[#F7F3EA]">
        <img src={img('iso-henhouse')} alt="Illustration du poulailler" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: 'center 55%' }} />
        <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-white">
          Illustration · vue en coupe du poulailler
        </span>
      </div>
      <div className="mt-4 grid shrink-0 grid-cols-2 gap-5">
        <P>
            Le bâtiment est orienté dans le sens <B accent="bleu">est-ouest</B> : le soleil chauffe alors surtout le toit et très peu les côtés, ce qui
            garde l'intérieur plus frais. Des arbres plantés autour du poulailler offrent de l'ombre supplémentaire sans bloquer le passage du vent.
        </P>
        <P>
            À l'intérieur, la ferme installe des <B accent="rouge">pondoirs</B>, ce sont de petites caisses garnies de paille où les poules vont pondre,
            des <B accent="vert">mangeoires</B>, des <B accent="bleu">abreuvoirs</B> et des <B>perchoirs</B> sur lesquels les poules se reposent la nuit.
        </P>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 gap-4">
        <div className="flex w-[52%] flex-col rounded-[16px] bg-paper p-4">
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
        <Photo name="interior" className="flex-1" caption="Litière de copeaux, pondoirs, mangeoires et abreuvoirs" accent="vert" pos="40% center" />
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-4 gap-2">
        {[
          { t: 'Pondoirs', d: 'Petites caisses garnies de paille où les poules pondent', a: 'rouge' as const },
          { t: 'Mangeoires', d: "Aliment distribué chaque matin dès 6 h 30", a: 'vert' as const },
          { t: 'Abreuvoirs', d: 'Eau propre et fraîche, nettoyés chaque jour', a: 'bleu' as const },
          { t: 'Perchoirs', d: 'Les poules s\'y reposent la nuit', a: 'ink' as const },
        ].map((e) => (
          <div key={e.t} className={`rounded-[12px] p-3 ${A[e.a].soft}`}>
            <div className={`font-display text-[13px] font-bold ${A[e.a].text}`}>{e.t}</div>
            <div className="mt-0.5 text-[8.8px] leading-snug text-ink/70">{e.d}</div>
          </div>
        ))}
      </div>
    </Page>
  )
}
