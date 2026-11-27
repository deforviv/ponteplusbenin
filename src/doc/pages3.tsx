import {
  Bike,
  Briefcase,
  CircleAlert,
  Coins,
  Droplets,
  Egg,
  Lock,
  Sprout,
  Store,
  Sun,
  Syringe,
  Tag,
  TrendingUp,
  Users,
  Check,
  Recycle,
  Bird,
} from 'lucide-react'
import { img } from './assets'
import { BreakEvenChart, CashFlowChart, HBars, StackBar } from './charts'
import { SurfaceCompare } from './illustrations'
import { A, B, ContHead, H3, HEX, IconChip, Logo, N, P, Page, Photo, Pill, SectionHead, Stat, Table, TriBar, fcfa, type Accent } from './ui'

const CHARGES = [
  { l: 'Aliment', c: '10 sacs × 13 000 FCFA', v: 130000, p: '65,0 %', col: HEX.rouge },
  { l: "Salaire de l'aide d'élevage", c: 'Mensuel', v: 30000, p: '15,0 %', col: HEX.bleu },
  { l: "Soins vétérinaires et produits d'hygiène", c: 'Mensuel', v: 15000, p: '7,5 %', col: HEX.vert },
  { l: 'Plateaux et emballages de remplacement', c: 'Mensuel', v: 8000, p: '4,0 %', col: '#F59E0B' },
  { l: 'Eau, transport des livraisons et entretien', c: 'Mensuel', v: 17000, p: '8,5 %', col: HEX.ink },
]

export function Charges() {
  return (
    <Page n={19} label="11 · Charges mensuelles" accent="rouge">
      <SectionHead num="11" kicker="Chapitre 11 · Dépenses courantes" title="Les charges mensuelles" accent="rouge" />
      <div className="flex shrink-0 gap-5">
        <Photo name="storeroom" className="h-[440px] w-[205px] shrink-0" caption="Sacs d'aliment sur palettes" accent="rouge" />
        <div className="flex flex-1 flex-col">
          <P className="text-[11.2px]">
            Une fois la ferme en pleine production, ses dépenses courantes s'élèvent à <N accent="rouge">200 000 FCFA par mois</N>.
          </P>
          <Table
            className="mt-3"
            accent="rouge"
            dense
            cols={[{ label: 'Dépense mensuelle' }, { label: 'Calcul' }, { label: 'Montant (FCFA)', align: 'right' }, { label: 'Part', align: 'right' }]}
            rows={CHARGES.map((c) => [
              <span className="flex items-center gap-2">
                <span className="size-2 shrink-0 rounded-full" style={{ background: c.col }} />
                {c.l}
              </span>,
              c.c,
              <b className="text-ink">{fcfa(c.v)}</b>,
              c.p,
            ])}
            foot={['TOTAL', '', '200 000', '100 %']}
          />
          <div className="mt-4 rounded-[14px] bg-paper p-4">
            <div className="mb-2.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-ink/55">Poids de chaque poste dans les charges</div>
            <HBars
              labelWidth={128}
              max={130000}
              data={CHARGES.map((c) => ({ label: c.l, value: c.v, color: c.col, display: c.p }))}
            />
          </div>
          <P className="mt-auto text-[10px]">
            <B accent="rouge">L'aliment représente près des deux tiers des dépenses</B> : c'est le poste que le promoteur suit avec le plus d'attention,
            en comparant les prix de plusieurs fournisseurs.
          </P>
        </div>
      </div>

      <div className="mt-5 flex min-h-0 flex-1 gap-4">
        <div className="flex w-[55%] flex-col rounded-[16px] bg-ink p-4 text-white">
          <div className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-white/65">Coût de revient du plateau</div>
          <p className="mt-1.5 text-[9.8px] leading-[1.5] text-white/85">
            Chaque plateau vendu coûte <b className="text-white">1 569 FCFA</b> à produire (200 000 FCFA ÷ 127,5 plateaux), soit environ{' '}
            <b className="text-white">52 FCFA par œuf</b>. Vendu 2 200 FCFA, chaque plateau rapporte <b className="text-[#5CF0A2]">631 FCFA</b> de
            bénéfice.
          </p>
          <div className="mt-auto">
            <div className="mb-1 flex justify-between text-[8.5px] font-semibold text-white/65">
              <span>Prix de vente d'un plateau</span>
              <span className="tnum">2 200 FCFA</span>
            </div>
            <div className="flex h-[36px] overflow-hidden rounded-[10px]">
              <div className="grid place-items-center bg-rouge text-[10px] font-extrabold" style={{ width: `${(1569 / 2200) * 100}%` }}>
                Coût : 1 569
              </div>
              <div className="grid flex-1 place-items-center bg-vert text-[10px] font-extrabold">+ 631</div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                ['1 569', 'FCFA de coût par plateau'],
                ['≈ 52', 'FCFA de coût par œuf'],
                ['631', 'FCFA de bénéfice par plateau'],
              ].map(([v, l], i) => (
                <div key={l} className="rounded-[10px] bg-white/[0.08] p-2">
                  <div className={`tnum font-display text-[17px] font-extrabold ${i === 2 ? 'text-[#5CF0A2]' : i === 1 ? 'text-[#8F9DFF]' : 'text-[#FF7A8A]'}`}>{v}</div>
                  <div className="text-[8px] leading-tight text-white/65">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Photo name="supplier" className="flex-1" caption="Comparer les prix de plusieurs fournisseurs d'aliment" accent="bleu" />
      </div>
    </Page>
  )
}

export function Results() {
  return (
    <Page n={20} label="12 · Résultats et rentabilité" accent="vert">
      <SectionHead num="12" kicker="Chapitre 12 · Performance" title="Les résultats et la rentabilité" accent="vert" />
      <div className="flex shrink-0 gap-4">
        <div className="flex w-[58%] flex-col">
          <Table
            accent="vert"
            cols={[{ label: 'Poste' }, { label: 'Par mois', align: 'right' }, { label: 'Par an (12 mois)', align: 'right' }]}
            rows={[
              ['Recettes (127,5 plateaux × 2 200 FCFA)', '280 500 FCFA', '3 366 000 FCFA'],
              ['Charges', '200 000 FCFA', '2 400 000 FCFA'],
            ]}
            foot={['Bénéfice', '80 500 FCFA', '966 000 FCFA']}
          />
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Stat value="3,37 M" label="FCFA de recettes par an" accent="bleu" variant="soft" />
            <Stat value="2,4 M" label="FCFA de charges par an" accent="rouge" variant="soft" />
            <Stat value="966 000" label="FCFA de bénéfice par an" accent="vert" />
          </div>
        </div>
        <Photo name="ledger" className="flex-1" caption="Les comptes tenus chaque mois" accent="vert" />
      </div>

      <div className="mt-5 shrink-0">
        <H3 accent="vert">Seuil de rentabilité</H3>
        <P className="mt-1.5">
          Le seuil de rentabilité est le nombre de plateaux à vendre pour couvrir toutes les dépenses du mois. Il se calcule ainsi :{' '}
          <N>200 000 FCFA de charges ÷ 2 200 FCFA par plateau = 91 plateaux par mois</N>, ce qui correspond à un taux de ponte de{' '}
          <N accent="rouge">61 %</N> (91 ÷ 150 poules). La ferme vise <N accent="vert">85 %</N> : elle dépasse donc largement son seuil de rentabilité,
          avec une marge de sécurité de <N accent="vert">36,5 plateaux par mois</N>.
        </P>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col rounded-[16px] bg-paper px-4 pb-2 pt-3">
        <div className="flex items-center justify-between">
          <div className="font-display text-[13px] font-bold">Point mort : recettes et charges selon les plateaux vendus</div>
          <div className="flex gap-3 text-[8.5px] font-semibold">
            <span className="flex items-center gap-1">
              <span className="h-[3px] w-4 bg-bleu" /> Recettes
            </span>
            <span className="flex items-center gap-1">
              <span className="h-[3px] w-4 bg-rouge" /> Charges
            </span>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <BreakEvenChart width={656} height={300} />
        </div>
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-4 gap-2">
        <Stat value="91" unit="plateaux" label="à vendre pour couvrir les charges" accent="ink" />
        <Stat value="61 %" label="taux de ponte minimum" accent="rouge" />
        <Stat value="85 %" label="taux de ponte visé" accent="bleu" />
        <Stat value="36,5" unit="plateaux" label="de marge de sécurité par mois" accent="vert" />
      </div>
    </Page>
  )
}

const SENS = [
  { s: 'Plateau à 2 000 FCFA, sac à 13 000 FCFA', r: 255000, c: 200000, b: 55000 },
  { s: 'Plateau à 2 200 FCFA, sac à 13 000 FCFA (plan de référence)', r: 280500, c: 200000, b: 80500, ref: true },
  { s: 'Plateau à 2 400 FCFA, sac à 13 000 FCFA', r: 306000, c: 200000, b: 106000 },
  { s: 'Plateau à 2 200 FCFA, sac à 14 000 FCFA', r: 280500, c: 210000, b: 70500 },
]

export function Returns() {
  return (
    <Page n={21} label="12 · Résultats et rentabilité" accent="vert">
      <ContHead num="12" kicker="Chapitre 12 · suite" title="Retour sur investissement et sensibilité" accent="vert" />
      <div className="flex shrink-0 gap-5">
        <Photo name="mobile-money" className="h-[340px] w-[215px] shrink-0" caption="Chaque vente encaissée à la livraison" accent="bleu" pos="center 40%" />
        <div className="flex flex-1 flex-col">
          <H3 accent="vert">Retour sur investissement</H3>
          <P className="mt-1.5">
            Les réserves de sécurité (<N>700 000 FCFA</N>) restent disponibles pour la ferme. Le montant réellement investi dans les équipements, les
            poules et le démarrage est de <N accent="bleu">1 800 000 FCFA</N>. Avec un bénéfice de 80 500 FCFA par mois, il est récupéré en{' '}
            <N accent="vert">22 mois</N> de production stable, soit environ deux ans.
          </P>
          <div className="mt-3 rounded-[14px] bg-paper p-3.5">
            <div className="flex items-baseline justify-between">
              <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-ink/55">Remboursement mois par mois</span>
              <span className="tnum font-display text-[15px] font-extrabold text-vert">22 mois</span>
            </div>
            <div className="mt-2 grid grid-cols-11 gap-[3px]">
              {Array.from({ length: 22 }, (_, i) => (
                <span
                  key={i}
                  className="tnum grid h-[19px] place-items-center rounded-[4px] text-[7px] font-bold text-white"
                  style={{ background: i < 11 ? HEX.bleu : HEX.vert, opacity: 0.55 + (i / 22) * 0.45 }}
                >
                  {i + 1}
                </span>
              ))}
            </div>
            <div className="mt-2.5">
              <StackBar
                height={22}
                showLabels={false}
                data={[
                  { label: 'investi', value: 1800000, color: HEX.bleu },
                  { label: 'réserves', value: 700000, color: HEX.ink },
                ]}
              />
              <div className="mt-1 flex justify-between text-[8.5px] font-semibold">
                <span className="text-bleu">1 800 000 FCFA réellement investis</span>
                <span className="text-ink/70">700 000 FCFA de réserves</span>
              </div>
            </div>
          </div>
          <div className="mt-auto grid grid-cols-2 gap-2">
            <div className="rounded-[12px] bg-rouge-soft p-3">
              <div className="flex items-center gap-2">
                <IconChip icon={Bird} accent="rouge" size={22} />
                <span className="font-display text-[11.5px] font-bold text-rouge">Poules de réforme</span>
              </div>
              <p className="mt-1.5 text-[8.8px] leading-[1.42] text-ink/75">
                Poules qui terminent leur période de ponte, vendues pour leur viande après environ 18 mois.
              </p>
            </div>
            <div className="rounded-[12px] bg-vert-soft p-3">
              <div className="flex items-center gap-2">
                <IconChip icon={Recycle} accent="vert" size={22} />
                <span className="font-display text-[11.5px] font-bold text-vert">Vente des fientes</span>
              </div>
              <p className="mt-1.5 text-[8.8px] leading-[1.42] text-ink/75">Aux jardiniers et aux agriculteurs voisins : un revenu qui s'ajoute.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 shrink-0">
        <H3 accent="rouge">Tableau de sensibilité</H3>
        <P className="mt-1.5">
          Le tableau montre le bénéfice mensuel de la ferme selon le prix de vente du plateau et le prix du sac d'aliment.
        </P>
      </div>
      <Table
        className="mt-3 shrink-0"
        accent="rouge"
        cols={[{ label: 'Situation' }, { label: 'Recettes', align: 'right' }, { label: 'Charges', align: 'right' }, { label: 'Bénéfice mensuel', align: 'right' }]}
        rows={SENS.map((s) => [
          <span className={s.ref ? 'font-bold text-bleu' : ''}>{s.s}</span>,
          fcfa(s.r),
          fcfa(s.c),
          <span
            className="tnum inline-block min-w-[74px] rounded-[6px] px-2 py-[2px] text-right font-extrabold text-white"
            style={{ background: s.b >= 100000 ? HEX.vert : s.b >= 80000 ? '#21B86A' : s.b >= 70000 ? '#5CC98E' : '#8FD8B0' }}
          >
            {fcfa(s.b)}
          </span>,
        ])}
      />
      <div className="mt-4 flex min-h-0 flex-1 gap-4">
        <div className="flex flex-1 flex-col justify-center rounded-[16px] bg-paper p-4">
          <div className="mb-2.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-ink/55">Bénéfice mensuel par situation (FCFA)</div>
          <HBars
            labelWidth={150}
            max={110000}
            barHeight={20}
            gap={12}
            data={[
              { label: 'Plateau à 2 000 FCFA', value: 55000, color: HEX.rouge, display: '55 000' },
              { label: 'Plan de référence', value: 80500, color: HEX.bleu, display: '80 500' },
              { label: 'Plateau à 2 400 FCFA', value: 106000, color: HEX.vert, display: '106 000' },
              { label: 'Sac à 14 000 FCFA', value: 70500, color: HEX.ink, display: '70 500' },
            ]}
          />
        </div>
        <div className="flex w-[200px] shrink-0 flex-col justify-center rounded-[16px] bg-vert p-4 text-white">
          <Check size={26} strokeWidth={3} />
          <p className="mt-2 font-display text-[15px] font-bold leading-[1.25]">Dans chacune de ces situations, la ferme reste bénéficiaire.</p>
        </div>
      </div>
    </Page>
  )
}

export function Treasury() {
  return (
    <Page n={22} label="13 · Trésorerie" accent="bleu">
      <SectionHead num="13" kicker="Chapitre 13 · Trésorerie" title={<>Le plan de trésorerie des six<br />premiers mois de production</>} accent="bleu" compact />
      <div className="flex shrink-0 gap-4">
        <div className="flex flex-1 flex-col gap-3">
          <P>
            La <B accent="bleu">trésorerie</B> est l'argent disponible en caisse. Après l'arrivée des poules, la ponte monte progressivement : les
            recettes augmentent chaque mois et dépassent les dépenses dès le troisième mois. Le calcul repose sur 150 plateaux par mois à 100 % de
            ponte, et sur des charges mensuelles de 200 000 FCFA.
          </P>
          <P>
            Le besoin de financement le plus élevé s'établit à <N accent="rouge">152 500 FCFA</N> au deuxième mois. Le fonds de roulement de 500 000
            FCFA le couvre plus de trois fois, et la ferme n'a besoin d'<B>aucun emprunt supplémentaire</B>. Dès le cinquième mois, le cumul devient
            positif.
          </P>
        </div>
        <Photo name="cash" className="w-[210px] shrink-0" caption="L'argent disponible en caisse" accent="bleu" pos="center 60%" />
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col rounded-[16px] bg-paper px-4 pb-1 pt-3">
        <div className="flex items-center justify-between">
          <div className="font-display text-[13px] font-bold">Résultat du mois et cumul de trésorerie (FCFA)</div>
          <div className="flex gap-3 text-[8.5px] font-semibold">
            <span className="flex items-center gap-1">
              <span className="size-2.5 rounded-[3px] bg-rouge" /> Déficit
            </span>
            <span className="flex items-center gap-1">
              <span className="size-2.5 rounded-[3px] bg-vert" /> Excédent
            </span>
            <span className="flex items-center gap-1">
              <span className="h-[3px] w-4 bg-bleu" /> Cumul
            </span>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <CashFlowChart width={656} height={290} />
        </div>
      </div>

      <Table
        className="mt-4 shrink-0"
        accent="bleu"
        dense
        cols={[
          { label: "Mois après l'arrivée des poules" },
          { label: 'Taux de ponte', align: 'center' },
          { label: 'Plateaux vendus', align: 'center' },
          { label: 'Recettes (FCFA)', align: 'right' },
          { label: 'Charges (FCFA)', align: 'right' },
          { label: 'Résultat du mois', align: 'right' },
          { label: 'Cumul (FCFA)', align: 'right' },
        ]}
        rows={[
          ['Mois 1', '15 %', '22,5', '49 500', '200 000', -150500, -150500],
          ['Mois 2', '60 %', '90', '198 000', '200 000', -2000, -152500],
          ['Mois 3', '80 %', '120', '264 000', '200 000', 64000, -88500],
          ['Mois 4', '85 %', '127,5', '280 500', '200 000', 80500, -8000],
          ['Mois 5', '85 %', '127,5', '280 500', '200 000', 80500, 72500],
          ['Mois 6', '85 %', '127,5', '280 500', '200 000', 80500, 153000],
        ].map((r) => [
          ...r.slice(0, 5),
          ...[r[5], r[6]].map((v) => {
            const n = v as number
            return <b className={n < 0 ? 'text-rouge' : 'text-vert'}>{`${n < 0 ? '−' : '+'} ${fcfa(Math.abs(n))}`}</b>
          }),
        ])}
      />

      <div className="mt-4 grid shrink-0 grid-cols-3 gap-2">
        <Stat value="152 500" unit="FCFA" label="besoin de financement maximal, au mois 2" accent="rouge" />
        <Stat value="× 3" label="le fonds de roulement de 500 000 FCFA couvre ce besoin plus de trois fois" accent="bleu" />
        <Stat value="Mois 5" label="le cumul de trésorerie devient positif" accent="vert" />
      </div>
    </Page>
  )
}

const RISKS: { icon: typeof Sun; r: string; s: string; a: Accent }[] = [
  { icon: Sun, r: 'Chaleur forte pendant la saison sèche', s: "Toiture en tôles, bâtiment orienté est-ouest, arbres d'ombrage, eau fraîche en permanence", a: 'rouge' },
  { icon: Syringe, r: 'Maladies des volailles', s: 'Vaccination suivie par le vétérinaire, pédiluve, accès limité, cahier de santé', a: 'vert' },
  { icon: TrendingUp, r: "Hausse du prix de l'aliment", s: 'Comparaison de plusieurs fournisseurs, réserve de deux semaines, suivi mensuel du coût du plateau', a: 'bleu' },
  { icon: Droplets, r: "Panne d'eau ou d'aliment", s: 'Réservoir de 500 litres, stock de sécurité, deuxième fournisseur', a: 'bleu' },
  { icon: Store, r: 'Écoulement des œufs', s: "Clients identifiés avant la première ponte, répartition entre quatre catégories d'acheteurs", a: 'vert' },
  { icon: Lock, r: 'Vol et prédateurs', s: 'Grillage solide, porte avec cadenas, fermeture chaque soir', a: 'rouge' },
  { icon: CircleAlert, r: 'Dépense inattendue', s: "Réserve de 200 000 FCFA d'imprévus et 500 000 FCFA de fonds de roulement", a: 'rouge' },
]

export function Risks() {
  return (
    <Page n={23} label="14 · Risques et solutions" accent="rouge">
      <SectionHead num="14" kicker="Chapitre 14 · Maîtrise des risques" title="Les risques et les solutions" accent="rouge" />
      <div className="flex min-h-0 flex-1 gap-3">
        <Photo name="harmattan" className="flex-1" caption="Saison sèche : l'ombre des arbres protège le poulailler" accent="rouge" />
        <Photo name="padlock" className="w-[200px] shrink-0" caption="Porte sécurisée et grillage solide" accent="bleu" pos="center 40%" />
      </div>
      <div className="mt-4 grid shrink-0 grid-cols-2 gap-2.5">
        <div className="col-span-2 grid grid-cols-[1fr_1.35fr] rounded-[10px] bg-rouge px-3.5 py-2 text-[8.5px] font-bold uppercase tracking-[0.14em] text-white">
          <span>Situation à anticiper</span>
          <span>Solution mise en place</span>
        </div>
        {RISKS.map((k) => (
          <div key={k.r} className="flex gap-3 rounded-[12px] border border-ink/10 bg-white p-3">
            <IconChip icon={k.icon} accent={k.a} size={32} />
            <div className="min-w-0">
              <div className={`font-display text-[12px] font-bold leading-tight ${A[k.a].text}`}>{k.r}</div>
              <div className="mt-1 text-[9.2px] leading-[1.42] text-ink/80">{k.s}</div>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-3 rounded-[12px] bg-ink p-3 text-white">
          <div className="tnum whitespace-nowrap font-display text-[26px] font-extrabold leading-none text-[#5CF0A2]">7/7</div>
          <div className="text-[9.4px] font-medium leading-snug text-white/85">risques identifiés, chacun avec une solution prête dès le démarrage.</div>
        </div>
      </div>
    </Page>
  )
}

export function Growth() {
  return (
    <Page n={24} label="15 · Développement" accent="vert">
      <SectionHead num="15" kicker="Chapitre 15 · Perspectives" title="Le développement de la ferme" accent="vert" />
      <Photo name="expansion" className="min-h-[200px] flex-1" caption="Objectif phase 2 : un poulailler de 500 poules" accent="vert" />
      <div className="mt-5 flex shrink-0 gap-5">
        <div className="flex-1">
          <P>
            Le poulailler de 35 m² est dimensionné pour le premier lot de 150 poules. Dès que la production est stable, la ferme{' '}
            <B accent="vert">réinvestit ses bénéfices</B> pour s'agrandir par étapes, jusqu'à atteindre <N accent="vert">500 poules</N>. À raison de 0,23
            m² par poule, un effectif de 500 poules demande un poulailler d'environ <N>117 m²</N> (500 × 35 ÷ 150), soit une extension d'environ{' '}
            <N accent="vert">82 m²</N>.
          </P>
          <P className="mt-3">
            Cette progression ouvre aussi la voie à la création d'une marque d'œufs « PONTE PLUS BÉNIN », à l'embauche de nouveaux employés et à
            l'achat d'une moto de livraison.
          </P>
        </div>
        <div className="w-[260px] shrink-0 rounded-[16px] bg-paper p-3">
          <SurfaceCompare width={234} />
        </div>
      </div>

      <div className="mt-5 flex shrink-0 gap-4">
        <div className="w-[60%] shrink-0">
          <Table
            accent="vert"
          dense
          cols={[{ label: 'Indicateur' }, { label: 'Phase 1 : 150 poules', align: 'right' }, { label: 'Phase 2 : 500 poules', align: 'right' }]}
          rows={[
            ['Surface du poulailler', '35 m²', <b className="text-vert">117 m²</b>],
            ['Œufs par jour (85 %)', '127,5', <b className="text-vert">425</b>],
            ['Plateaux par mois', '127,5', <b className="text-vert">425</b>],
            ['Recettes mensuelles (2 200 FCFA le plateau)', '280 500 FCFA', <b className="text-vert">935 000 FCFA</b>],
            ['Aliment par mois', '10 sacs', <b className="text-vert">33 sacs</b>],
          ]}
          />
        </div>
        <Photo name="team" className="flex-1" caption="De nouveaux emplois pour Parakou" accent="rouge" pos="center 35%" />
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-3 gap-2.5">
        {[
          { icon: Tag, t: 'Une marque d\'œufs', d: '« PONTE PLUS BÉNIN »', a: 'rouge' as Accent },
          { icon: Users, t: 'Nouveaux employés', d: 'Embauches à Parakou', a: 'bleu' as Accent },
          { icon: Bike, t: 'Moto de livraison', d: 'Pour livrer plus de clients', a: 'vert' as Accent },
        ].map((f) => (
          <div key={f.t} className={`flex items-center gap-3 rounded-[12px] p-3 ${A[f.a].soft}`}>
            <IconChip icon={f.icon} accent={f.a} size={30} />
            <div>
              <div className={`font-display text-[12px] font-bold ${A[f.a].text}`}>{f.t}</div>
              <div className="text-[9px] text-ink/70">{f.d}</div>
            </div>
          </div>
        ))}
      </div>
    </Page>
  )
}

export function Impact() {
  return (
    <Page n={25} label="16 · Impact" accent="bleu">
      <SectionHead num="16" kicker="Chapitre 16 · Retombées locales" title="L'impact de la ferme" accent="bleu" />
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_1fr] gap-3">
        <Photo name="family" caption="Des protéines bon marché pour les familles" accent="bleu" pos="center 35%" />
        <Photo name="compost" caption="Les fientes compostées enrichissent les jardins voisins" accent="vert" pos="center 40%" />
      </div>
      <p className="mt-5 shrink-0 font-display text-[15px] font-medium leading-[1.45] tracking-[-0.005em] text-ink">
        La ferme crée des <span className="font-bold text-rouge">emplois directs à Parakou</span> et un revenu régulier pour la famille du promoteur.
        Elle améliore l'approvisionnement de la ville en <span className="font-bold text-vert">œufs frais</span>, source de protéines bon marché pour
        les familles.
      </p>
      <P className="mt-3 shrink-0">
        Elle achète sa provende, ses emballages et ses services auprès de fournisseurs de la région, ce qui fait circuler l'argent dans l'économie
        locale. Les fientes des poules, laissées à sécher puis transformées en <B accent="vert">compost</B>, c'est-à-dire en engrais naturel,
        enrichissent les jardins et les champs voisins.
      </P>
      <div className="mt-5 grid shrink-0 grid-cols-4 gap-2.5">
        {[
          { icon: Briefcase, t: 'Emplois', d: 'Emplois directs et revenu régulier pour la famille du promoteur', a: 'rouge' as Accent },
          { icon: Egg, t: 'Nutrition', d: 'Des œufs frais, protéines bon marché pour les familles', a: 'vert' as Accent },
          { icon: Coins, t: 'Économie locale', d: 'Provende, emballages et services achetés dans la région', a: 'bleu' as Accent },
          { icon: Sprout, t: 'Compost', d: 'Engrais naturel pour les jardins et les champs voisins', a: 'vert' as Accent },
        ].map((p) => (
          <div key={p.t} className="flex flex-col rounded-[14px] border border-ink/10 p-3.5">
            <IconChip icon={p.icon} accent={p.a} size={32} />
            <div className={`mt-2.5 font-display text-[13px] font-bold ${A[p.a].text}`}>{p.t}</div>
            <div className="mt-1 text-[9px] leading-[1.42] text-ink/75">{p.d}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex shrink-0 items-center justify-between rounded-[14px] bg-ink px-4 py-3 text-[9.5px] font-bold text-white">
        {[
          ['Ferme', HEX.rouge],
          ['Œufs frais', HEX.vert],
          ['Familles de Parakou', HEX.bleu],
          ['Fournisseurs locaux', HEX.rouge],
          ['Compost pour les champs', HEX.vert],
        ].map(([t, c], i, arr) => (
          <span key={t} className="flex items-center gap-2">
            <span className="size-2.5 rounded-full" style={{ background: c }} />
            {t}
            {i < arr.length - 1 && <span className="ml-2 text-white/35">→</span>}
          </span>
        ))}
      </div>
    </Page>
  )
}

export function Conclusion() {
  return (
    <Page n={26} label="17 · Conclusion" accent="rouge">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[18px]">
        <img src={img('sunset')} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(12_16_32/0)_35%,rgb(12_16_32/0.85)_100%)]" />
        <div className="absolute bottom-6 left-6 right-6 text-white">
          <div className="font-display text-[88px] font-extrabold leading-[0.75] tracking-[-0.07em] text-rouge">17</div>
          <div className="mt-3 text-[9px] font-bold uppercase tracking-[0.24em] text-white/80">Chapitre 17 · Synthèse finale</div>
          <h2 className="mt-1 font-display text-[40px] font-extrabold leading-none tracking-[-0.03em]">Conclusion</h2>
        </div>
      </div>
      <p className="mt-5 shrink-0 font-display text-[15.5px] font-medium leading-[1.42] tracking-[-0.005em] text-ink">
        <span className="font-bold text-rouge">PONTE PLUS BÉNIN</span> réunit tout ce qui fait la réussite d'une ferme avicole.
      </p>
      <div className="mt-3 grid shrink-0 grid-cols-5 gap-2">
        {[
          ['Un terrain disponible', 'rouge'],
          ['Un budget de 2 500 000 FCFA bien réparti', 'vert'],
          ["Une réserve d'argent qui sécurise le démarrage", 'bleu'],
          ['Un marché qui achète des œufs chaque jour', 'rouge'],
          ["Une organisation claire, du premier sac d'aliment jusqu'à la livraison", 'vert'],
        ].map(([t, a]) => (
          <div key={t} className={`rounded-[12px] p-2.5 ${A[a as Accent].soft}`}>
            <span className={`grid size-5 place-items-center rounded-full text-white ${A[a as Accent].bg}`}>
              <Check size={12} strokeWidth={3} />
            </span>
            <div className="mt-1.5 text-[9px] font-semibold leading-[1.35] text-ink">{t}</div>
          </div>
        ))}
      </div>
      <P className="mt-4 shrink-0">
        Avec <N>150 poules</N>, la ferme produit <N>3 825 œufs par mois</N>, encaisse <N accent="bleu">280 500 FCFA</N> et dégage un bénéfice de{' '}
        <N accent="vert">80 500 FCFA</N>, avec un seuil de rentabilité largement dépassé. Le promoteur ouvre ainsi la voie à une ferme de{' '}
        <N accent="rouge">500 poules</N>, qui produira <N accent="rouge">425 œufs par jour</N> pour les familles et les commerces de Parakou.
      </P>
      <div className="mt-4 grid shrink-0 grid-cols-[1fr_1fr_1fr_1.25fr] gap-2">
        <Stat value="3 825" label="œufs par mois" accent="rouge" />
        <Stat value="280 500" unit="FCFA" label="de recettes mensuelles" accent="bleu" />
        <Stat value="80 500" unit="FCFA" label="de bénéfice mensuel" accent="vert" />
        <div className="flex items-center gap-3 rounded-[12px] bg-ink px-3.5 py-3 text-white">
          <div>
            <div className="text-[8px] font-bold uppercase tracking-[0.16em] text-white/60">Demain</div>
            <div className="tnum font-display text-[20px] font-extrabold leading-none">500 poules</div>
            <div className="mt-1 text-[8.6px] text-white/75">425 œufs par jour</div>
          </div>
        </div>
      </div>
    </Page>
  )
}

const LEXIQUE: [string, string][] = [
  ['Poulette', "Jeune poule qui n'a pas encore commencé à pondre"],
  ['Poule pondeuse', 'Poule élevée pour produire des œufs'],
  ['Provende', 'Aliment complet pour volailles, vendu en sacs'],
  ['Taux de ponte', 'Part des poules qui pondent un œuf chaque jour'],
  ['Plateau', 'Support en carton de 30 œufs, unité de vente'],
  ['Litière', 'Couche de copeaux ou de paille qui couvre le sol du poulailler'],
  ['Pondoir', 'Petite caisse garnie de paille où la poule pond'],
  ['Pédiluve', "Bac de désinfectant à l'entrée du poulailler pour nettoyer les chaussures"],
  ['Biosécurité', 'Ensemble des gestes qui protègent les poules des microbes'],
  ['Maladie de Newcastle et maladie de Gumboro', 'Deux maladies des volailles que le vaccin permet de prévenir'],
  ['Fonds de roulement', "Somme d'argent mise de côté pour payer les dépenses courantes"],
  ['Seuil de rentabilité', 'Nombre de plateaux à vendre pour couvrir toutes les dépenses du mois'],
  ['Poule de réforme', 'Poule en fin de période de ponte, vendue pour sa viande'],
  ['Compost', 'Engrais naturel obtenu à partir de fientes séchées'],
]

export function Glossary() {
  const cycle: Accent[] = ['rouge', 'vert', 'bleu']
  return (
    <Page n={27} label="Annexe 1 · Lexique" accent="vert">
      <div className="relative h-[250px] shrink-0 overflow-hidden rounded-[18px] bg-ink">
        <img src={img('eggshell')} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: 'center 60%' }} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(12_16_32/0.85)_0%,rgb(12_16_32/0.2)_65%)]" />
        <div className="absolute bottom-6 left-6 text-white">
          <Pill accent="vert" solid>
            Annexe 1
          </Pill>
          <h2 className="mt-2 font-display text-[40px] font-extrabold leading-none tracking-[-0.03em]">Petit lexique</h2>
          <p className="mt-2 text-[10px] text-white/75">Les mots de l'élevage avicole utilisés dans ce plan d'affaires.</p>
        </div>
      </div>
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 grid-rows-7 gap-2.5">
        {LEXIQUE.map(([m, s], i) => {
          const a = cycle[i % 3]
          return (
            <div key={m} className={`flex items-center gap-3 rounded-[12px] px-3.5 ${A[a].soft}`}>
              <span className={`h-[60%] w-[4px] shrink-0 rounded-full ${A[a].bg}`} />
              <div>
                <div className={`font-display text-[12.5px] font-bold leading-tight ${A[a].text}`}>{m}</div>
                <div className="mt-0.5 text-[9.4px] leading-[1.4] text-ink/80">{s}</div>
              </div>
            </div>
          )
        })}
      </div>
    </Page>
  )
}

export function Register() {
  const cols = ['Date', 'Poules vivantes', 'Œufs ramassés', 'Œufs écartés', 'Aliment utilisé (kg)', 'Poules mortes', 'Plateaux vendus']
  const colors = [HEX.ink, HEX.bleu, HEX.vert, HEX.rouge, HEX.bleu, HEX.rouge, HEX.vert]
  return (
    <Page n={28} label="Annexe 2 · Registre" accent="bleu">
      <div className="flex h-[190px] shrink-0 gap-4">
        <div className="flex flex-1 flex-col justify-end rounded-[18px] bg-bleu p-5 text-white">
          <span className="self-start">
            <Pill accent="ink" solid>
              Annexe 2
            </Pill>
          </span>
          <h2 className="mt-2 font-display text-[30px] font-extrabold leading-[1.02] tracking-[-0.03em]">Registre journalier de production</h2>
          <p className="mt-2 text-[9.6px] leading-snug text-white/80">À remplir chaque soir à 17 h 30, avant la fermeture du poulailler.</p>
        </div>
        <Photo name="clipboard" className="w-[300px] shrink-0" caption="Le registre, accroché dans le poulailler" accent="bleu" rounded="rounded-[18px]" />
      </div>
      <div className="mt-4 flex shrink-0 gap-3 text-[9.5px] font-semibold text-ink/70">
        <span className="flex-1 border-b-[1.5px] border-dashed border-ink/25 pb-1">Semaine du :</span>
        <span className="flex-1 border-b-[1.5px] border-dashed border-ink/25 pb-1">au :</span>
        <span className="w-[150px] border-b-[1.5px] border-dashed border-ink/25 pb-1">Rempli par :</span>
      </div>
      <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden rounded-[12px] border border-ink/15">
        <div className="grid shrink-0 grid-cols-7">
          {cols.map((c, i) => (
            <div key={c} className="px-2 py-2.5 text-center text-[8.6px] font-bold uppercase leading-tight tracking-[0.04em] text-white" style={{ background: colors[i] }}>
              {c}
            </div>
          ))}
        </div>
        <div className="flex flex-1 flex-col">
          {Array.from({ length: 21 }, (_, r) => (
            <div key={r} className="grid flex-1 grid-cols-7 border-t border-ink/10" style={{ background: r % 2 ? '#F8F7F3' : '#fff' }}>
              {cols.map((c, i) => (
                <div key={c} className={`${i ? 'border-l border-ink/10' : ''}`} />
              ))}
            </div>
          ))}
          <div className="grid h-[30px] shrink-0 grid-cols-7 bg-ink text-[8.6px] font-bold uppercase tracking-[0.06em] text-white">
            <div className="flex items-center px-2">Total</div>
            {cols.slice(1).map((c) => (
              <div key={c} className="border-l border-white/15" />
            ))}
          </div>
        </div>
      </div>
    </Page>
  )
}

export function BackCover() {
  return (
    <section className="page bg-ink text-white">
      <div className="absolute -right-24 -top-24 size-[120mm] rounded-full bg-rouge" />
      <div className="absolute -left-20 top-[95mm] size-[85mm] rounded-full bg-vert" />
      <div className="absolute -bottom-28 right-[20mm] size-[130mm] rounded-full bg-bleu" />
      <div className="absolute inset-0 bg-ink/30" />
      <div className="absolute left-[16mm] right-[16mm] top-[18mm] flex items-center gap-3">
        <Logo size={22} light />
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Ponte Plus Bénin</span>
      </div>
      <div className="absolute left-[16mm] right-[16mm] top-[120mm] rounded-[20px] bg-white p-8 text-ink shadow-[0_20px_60px_rgb(0_0_0/0.35)]">
        <div className="text-[9px] font-bold uppercase tracking-[0.26em] text-rouge">Ferme avicole · Parakou, Bénin</div>
        <div className="mt-2 font-display text-[44px] font-extrabold leading-[0.95] tracking-[-0.04em]">
          Produire plus d'œufs,
          <br />
          créer plus de valeur.
        </div>
        <TriBar className="mt-5 h-[6px] w-[60mm] rounded-full" />
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            ['2 500 000 FCFA', 'investissement de départ', 'text-bleu'],
            ['22 mois', "pour récupérer l'investissement", 'text-vert'],
            ['500 poules', "objectif d'agrandissement", 'text-rouge'],
          ].map(([v, l, c]) => (
            <div key={v}>
              <div className={`tnum font-display text-[19px] font-extrabold leading-none ${c}`}>{v}</div>
              <div className="mt-1 text-[9px] text-ink/60">{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[14mm] left-[16mm] right-[16mm] flex items-center justify-between text-[9px] text-white/75">
        <span>Plan d'affaires · Novembre 2026</span>
        <span>Parakou · Nord-Bénin</span>
      </div>
    </section>
  )
}
