import {
  ArrowRight,
  Bike,
  Bird,
  Briefcase,
  Check,
  CircleAlert,
  Coins,
  Droplets,
  Egg,
  Gauge as GaugeIcon,
  Lock,
  Recycle,
  Sprout,
  Store,
  Sun,
  Syringe,
  Tag,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'
import { BreakEvenChart, CashFlowChart, HBars, StackBar } from './charts'
import { SurfaceCompare } from './illustrations'
import {
  ArrowDot,
  B,
  Band,
  Binder,
  CheckCard,
  Circle,
  ContHead,
  H3,
  HEX,
  IconChip,
  Kicker,
  Logo,
  Mark,
  N,
  P,
  Page,
  Photo,
  PhotoTile,
  Ribbon,
  RotTag,
  SectionHead,
  SolidCard,
  StatBox,
  Table,
  TintRow,
  fcfa,
  type Accent,
} from './ui'

const CHARGES = [
  { l: 'Aliment', c: '10 sacs × 13 000 FCFA', v: 130000, p: '65,0 %', col: HEX.rouge },
  { l: "Salaire de l'aide d'élevage", c: 'Mensuel', v: 30000, p: '15,0 %', col: HEX.bleu },
  { l: "Soins vétérinaires et produits d'hygiène", c: 'Mensuel', v: 15000, p: '7,5 %', col: HEX.vert },
  { l: 'Plateaux et emballages de remplacement', c: 'Mensuel', v: 8000, p: '4,0 %', col: '#7C8CFF' },
  { l: 'Eau, transport des livraisons et entretien', c: 'Mensuel', v: 17000, p: '8,5 %', col: HEX.ink },
]

export function Charges() {
  return (
    <Page n={19} label="11 · Charges mensuelles" accent="rouge">
      <SectionHead
        num="11"
        kicker="Dépenses courantes"
        title={<>Les charges<br />mensuelles</>}
        accent="rouge"
        aside={
          <P className="w-[250px] pb-1">
            Une fois la ferme en pleine production, ses dépenses courantes s'élèvent à <N accent="rouge">200 000 FCFA par mois</N>.
          </P>
        }
      />
      <div className="flex shrink-0 gap-6">
        <PhotoTile name="storeroom" className="h-[415px] w-[205px] shrink-0" accent="rouge" title="Aliment : 65 % des charges" sub="10 sacs × 13 000 FCFA chaque mois" />
        <div className="flex flex-1 flex-col">
          <Table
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
          <div className="mt-4 rounded-[20px] bg-mist p-4">
            <div className="mb-2.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-ink/55">Poids de chaque poste dans les charges</div>
            <HBars labelWidth={128} max={130000} data={CHARGES.map((c) => ({ label: c.l, value: c.v, color: c.col, display: c.p }))} />
          </div>
          <P className="mt-auto text-[10px]">
            <B accent="rouge">L'aliment représente près des deux tiers des dépenses</B> : c'est le poste que le promoteur suit avec le plus d'attention, en
            comparant les prix de plusieurs fournisseurs.
          </P>
        </div>
      </div>

      <div className="relative mt-6 flex h-[225px] shrink-0 gap-7">
        <div className="flex w-[60%] flex-col rounded-[22px] bg-rouge p-5 text-white">
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/80">Coût de revient du plateau</div>
          <p className="mt-1.5 text-[9.6px] leading-[1.5] text-white/90">
            Chaque plateau vendu coûte 1 569 FCFA à produire (200 000 FCFA ÷ 127,5 plateaux), soit environ 52 FCFA par œuf. Vendu 2 200 FCFA, chaque
            plateau rapporte 631 FCFA de bénéfice.
          </p>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <StatBox accent="bleu" label="Coût de production d'un plateau" value="1 569" unit="FCFA" size={23} />
            <StatBox accent="ink" label="Coût par œuf, environ" value="52" unit="FCFA" size={23} />
          </div>
        </div>
        <Binder rings={7} style={{ left: 'calc(60% + 14px)', top: 0, bottom: 0, transform: 'translateX(-50%)' }} />
        <div className="flex flex-1 flex-col rounded-[22px] bg-vert p-5 text-white">
          <div className="pl-3 text-[9px] font-bold uppercase tracking-[0.22em] text-white/80">Bénéfice par plateau</div>
          <div className="tnum mt-2 pl-3 font-display text-[58px] font-extrabold leading-none tracking-[-0.04em]">631</div>
          <div className="pl-3 text-[10px] font-bold">FCFA, pour un plateau vendu 2 200 FCFA</div>
          <div className="mt-auto flex h-[26px] overflow-hidden rounded-[9px] text-[8.5px] font-extrabold">
            <div className="grid place-items-center bg-white text-rouge" style={{ width: `${(1569 / 2200) * 100}%` }}>
              coût 1 569
            </div>
            <div className="grid flex-1 place-items-center bg-ink">+ 631</div>
          </div>
        </div>
      </div>

      <div className="relative mt-5 min-h-0 flex-1">
        <Photo name="supplier" className="absolute inset-0" pos="center 45%" rounded="rounded-[22px]" />
        <RotTag accent="bleu" rotate={-4} className="left-[18px] top-[16px]">
          Plusieurs fournisseurs comparés
        </RotTag>
      </div>
    </Page>
  )
}

export function Results() {
  return (
    <Page n={20} label="12 · Résultats et rentabilité" accent="vert">
      <SectionHead num="12" kicker="Performance" title={<>Les résultats<br />et la rentabilité</>} accent="vert" />
      <div className="flex shrink-0 gap-6">
        <div className="flex w-[58%] flex-col">
          <Table
            accent="vert"
            cols={[{ label: 'Poste' }, { label: 'Par mois', align: 'right' }, { label: 'Par an', align: 'right' }]}
            rows={[
              ['Recettes (127,5 plateaux × 2 200 FCFA)', '280 500 FCFA', '3 366 000 FCFA'],
              ['Charges', '200 000 FCFA', '2 400 000 FCFA'],
            ]}
            foot={['Bénéfice', '80 500 FCFA', '966 000 FCFA']}
          />
          <div className="mt-3 grid grid-cols-3 gap-2">
            <StatBox accent="bleu" label="FCFA de recettes par an" value="3,37 M" size={21} />
            <StatBox accent="rouge" label="FCFA de charges par an" value="2,4 M" size={21} />
            <StatBox accent="vert" label="FCFA de bénéfice par an" value="966 000" size={21} />
          </div>
        </div>
        <div className="relative flex-1">
          <Circle color={HEX.vert} size={120} className="-right-[10px] -top-[10px]" />
          <Photo name="ledger" className="absolute bottom-0 left-0 right-[12px] top-[12px]" rounded="rounded-[22px]" />
          <RotTag accent="rouge" rotate={-5} className="bottom-[16px] left-[14px]">
            Les comptes du mois
          </RotTag>
        </div>
      </div>

      <H3 accent="vert" className="mt-6 shrink-0">
        Seuil de rentabilité
      </H3>
      <P className="mt-1.5 shrink-0">
        Le seuil de rentabilité est le nombre de plateaux à vendre pour couvrir toutes les dépenses du mois. Il se calcule ainsi :{' '}
        <N>200 000 FCFA de charges ÷ 2 200 FCFA par plateau = 91 plateaux par mois</N>, ce qui correspond à un taux de ponte de <N accent="rouge">61 %</N>{' '}
        (91 ÷ 150 poules). La ferme vise <N accent="vert">85 %</N> : elle dépasse donc largement son seuil de rentabilité, avec une marge de sécurité de{' '}
        <N accent="vert">36,5 plateaux par mois</N>.
      </P>

      <div className="mt-4 flex min-h-0 flex-1 flex-col rounded-[22px] bg-mist px-4 pb-2 pt-3">
        <div className="flex items-center justify-between">
          <div className="font-display text-[13px] font-extrabold">Point mort : recettes et charges selon les plateaux vendus</div>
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
          <BreakEvenChart width={656} height={270} />
        </div>
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-4 gap-x-6 pl-4 pr-1">
        <SolidCard accent="ink" badge="vert" icon={Target} value="91" unit="plateaux">
          à vendre pour couvrir les charges
        </SolidCard>
        <SolidCard accent="rouge" badge="bleu" icon={GaugeIcon} value="61 %">
          taux de ponte minimum
        </SolidCard>
        <SolidCard accent="bleu" badge="rouge" icon={Egg} value="85 %">
          taux de ponte visé
        </SolidCard>
        <SolidCard accent="vert" badge="ink" icon={TrendingUp} value="36,5" unit="plateaux">
          de marge de sécurité par mois
        </SolidCard>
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
      <ContHead num="12" kicker="Rentabilité" title="Retour sur investissement et sensibilité" accent="vert" />
      <div className="flex shrink-0 gap-6">
        <PhotoTile
          name="mobile-money"
          className="h-[355px] w-[215px] shrink-0"
          accent="bleu"
          title="Encaissé à la livraison"
          sub="Ou chaque semaine pour les clients réguliers de longue date"
          pos="center 40%"
        />
        <div className="flex flex-1 flex-col">
          <H3 accent="vert">Retour sur investissement</H3>
          <P className="mt-1.5">
            Les réserves de sécurité (<N>700 000 FCFA</N>) restent disponibles pour la ferme. Le montant réellement investi dans les équipements, les poules
            et le démarrage est de <N accent="bleu">1 800 000 FCFA</N>. Avec un bénéfice de 80 500 FCFA par mois, il est récupéré en{' '}
            <N accent="vert">22 mois</N> de production stable, soit environ deux ans.
          </P>
          <div className="mt-3 rounded-[20px] bg-mist p-3.5">
            <div className="flex items-baseline justify-between">
              <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-ink/55">Remboursement mois par mois</span>
              <span className="tnum font-display text-[15px] font-extrabold text-vert">22 mois</span>
            </div>
            <div className="mt-2 grid grid-cols-11 gap-[3px]">
              {Array.from({ length: 22 }, (_, i) => (
                <span
                  key={i}
                  className="tnum grid h-[19px] place-items-center rounded-[5px] text-[7px] font-bold text-white"
                  style={{ background: i < 11 ? HEX.bleu : HEX.vert, opacity: 0.55 + (i / 22) * 0.45 }}
                >
                  {i + 1}
                </span>
              ))}
            </div>
            <div className="mt-2.5">
              <StackBar
                height={20}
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
          <P className="mt-3 text-[9.6px]">À cela s'ajoutent deux revenus complémentaires :</P>
          <div className="mt-auto grid grid-cols-2 gap-x-7 pl-4 pr-3">
            <SolidCard accent="rouge" badge="vert" icon={Bird} title="Poules de réforme">
              Poules en fin de ponte, vendues pour leur viande après environ 18 mois
            </SolidCard>
            <SolidCard accent="vert" badge="bleu" icon={Recycle} title="Vente des fientes" side="right">
              Aux jardiniers et aux agriculteurs voisins
            </SolidCard>
          </div>
        </div>
      </div>

      <H3 accent="rouge" className="mt-6 shrink-0">
        Tableau de sensibilité
      </H3>
      <P className="mt-1.5 shrink-0">Le tableau montre le bénéfice mensuel de la ferme selon le prix de vente du plateau et le prix du sac d'aliment.</P>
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
            style={{ background: s.b >= 100000 ? HEX.vert : s.b >= 80000 ? '#21B86A' : s.b >= 70000 ? '#4CC487' : '#86D6AC' }}
          >
            {fcfa(s.b)}
          </span>,
        ])}
      />
      <div className="mt-4 flex min-h-0 flex-1 gap-7">
        <div className="flex flex-1 flex-col justify-center rounded-[22px] bg-mist p-4">
          <div className="mb-2.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-ink/55">Bénéfice mensuel par situation (FCFA)</div>
          <HBars
            labelWidth={150}
            max={110000}
            barHeight={18}
            gap={11}
            data={[
              { label: 'Plateau à 2 000 FCFA', value: 55000, color: HEX.rouge, display: '55 000' },
              { label: 'Plan de référence', value: 80500, color: HEX.bleu, display: '80 500' },
              { label: 'Plateau à 2 400 FCFA', value: 106000, color: HEX.vert, display: '106 000' },
              { label: 'Sac à 14 000 FCFA', value: 70500, color: HEX.ink, display: '70 500' },
            ]}
          />
        </div>
        <div className="flex w-[200px] shrink-0 pr-3">
          <SolidCard accent="vert" badge="bleu" icon={Check} title="Toujours bénéficiaire" side="right" className="flex w-full flex-col justify-center">
            <span className="font-display text-[13px] font-bold leading-[1.3] text-white">Dans chacune de ces situations, la ferme reste bénéficiaire.</span>
          </SolidCard>
        </div>
      </div>
    </Page>
  )
}

export function Treasury() {
  return (
    <Page n={22} label="13 · Trésorerie" accent="bleu" deco={<Ribbon variant="arch" color={HEX.bleu} width={170} className="-right-[4mm] top-[2mm]" />}>
      <SectionHead num="13" kicker="Trésorerie" title={<>Le plan de trésorerie des six<br />premiers mois de production</>} accent="bleu" compact />
      <div className="flex shrink-0 gap-5">
        <div className="flex flex-1 flex-col gap-2.5">
          <P>
            La <B accent="bleu">trésorerie</B> est l'argent disponible en caisse. Après l'arrivée des poules, la ponte monte progressivement : les recettes
            augmentent chaque mois et dépassent les dépenses dès le troisième mois. Le calcul repose sur 150 plateaux par mois à 100 % de ponte, et sur des
            charges mensuelles de 200 000 FCFA.
          </P>
          <P>
            Le besoin de financement le plus élevé s'établit à <N accent="rouge">152 500 FCFA</N> au deuxième mois. Le fonds de roulement de 500 000 FCFA
            le couvre plus de trois fois, et la ferme n'a besoin d'<B>aucun emprunt supplémentaire</B>. Dès le cinquième mois, le cumul devient positif.
          </P>
        </div>
        <div className="relative w-[205px] shrink-0">
          <Photo name="cash" className="absolute inset-0" pos="center 60%" rounded="rounded-[22px]" />
          <RotTag accent="vert" rotate={-5} className="bottom-[14px] left-[12px]">
            Aucun emprunt
          </RotTag>
        </div>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col rounded-[22px] bg-mist px-4 pb-1 pt-3">
        <div className="flex items-center justify-between">
          <div className="font-display text-[13px] font-extrabold">Résultat du mois et cumul de trésorerie (FCFA)</div>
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
          <CashFlowChart width={656} height={240} />
        </div>
      </div>

      <Table
        className="mt-3 shrink-0"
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

      <div className="relative mt-4 flex h-[112px] shrink-0 gap-7">
        <div className="grid w-[64%] grid-cols-2 gap-3 rounded-[22px] bg-rouge p-3.5">
          <StatBox accent="bleu" label="Besoin de financement maximal, au mois 2" value="152 500" unit="FCFA" size={22} />
          <StatBox accent="ink" label="Couverture par le fonds de roulement de 500 000 FCFA" value="× 3" size={22} />
        </div>
        <Binder rings={4} style={{ left: 'calc(64% + 14px)', top: 0, bottom: 0, transform: 'translateX(-50%)' }} />
        <div className="flex flex-1 flex-col justify-center rounded-[22px] bg-vert py-3 pl-7 pr-4 text-white">
          <div className="font-display text-[30px] font-extrabold leading-none tracking-[-0.03em]">Mois 5</div>
          <div className="mt-1 text-[9.2px] font-medium text-white/90">le cumul de trésorerie devient positif</div>
        </div>
      </div>
    </Page>
  )
}

const RISKS: { icon: typeof Sun; r: string; s: string; a: Accent }[] = [
  { icon: Sun, r: 'Chaleur forte pendant la saison sèche', s: "Toiture en tôles, bâtiment orienté est-ouest, arbres d'ombrage, eau fraîche en permanence", a: 'rouge' },
  { icon: Syringe, r: 'Maladies des volailles', s: 'Vaccination suivie par le vétérinaire, pédiluve, accès limité, cahier de santé', a: 'vert' },
  { icon: TrendingUp, r: "Hausse du prix de l'aliment", s: 'Comparaison de plusieurs fournisseurs, réserve de deux semaines, suivi mensuel du coût du plateau', a: 'bleu' },
  { icon: Droplets, r: "Panne d'eau ou d'aliment", s: 'Réservoir de 500 litres, stock de sécurité, deuxième fournisseur', a: 'rouge' },
  { icon: Store, r: 'Écoulement des œufs', s: "Clients identifiés avant la première ponte, répartition entre quatre catégories d'acheteurs", a: 'vert' },
  { icon: Lock, r: 'Vol et prédateurs', s: 'Grillage solide, porte avec cadenas, fermeture chaque soir', a: 'bleu' },
  { icon: CircleAlert, r: 'Dépense inattendue', s: "Réserve de 200 000 FCFA d'imprévus et 500 000 FCFA de fonds de roulement", a: 'rouge' },
]

export function Risks() {
  return (
    <Page n={23} label="14 · Risques et solutions" accent="rouge" deco={<Ribbon variant="arch" color={HEX.bleu} width={210} className="-right-[6mm] top-[2mm]" />}>
      <div className="flex min-h-0 flex-1 gap-6">
        <div className="flex w-[245px] shrink-0 flex-col">
          <SectionHead num="14" kicker="Maîtrise des risques" title={<>Les risques<br />et les<br />solutions</>} accent="rouge" />
          <P>Chaque situation à anticiper est accompagnée d'une solution mise en place dès le démarrage de la ferme.</P>
          <div className="relative mt-5 h-[290px] shrink-0">
            <Circle color={HEX.rouge} size={110} className="-left-[10px] -top-[10px]" />
            <Photo name="harmattan" className="absolute bottom-0 left-[10px] right-0 top-[10px]" rounded="rounded-[22px]" />
            <RotTag accent="vert" rotate={-6} className="bottom-[18px] left-[22px]">
              Saison sèche
            </RotTag>
          </div>
          <div className="relative mt-4 min-h-0 flex-1">
            <Photo name="padlock" className="absolute inset-0" pos="center 40%" rounded="rounded-[22px]" />
            <RotTag accent="bleu" rotate={5} className="right-[12px] top-[14px]">
              Porte et cadenas
            </RotTag>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2.5 pt-[70px]">
          <div className="flex items-center justify-between rounded-full bg-rouge px-4 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.14em] text-white">
            <span>Situation à anticiper</span>
            <ArrowRight size={12} />
            <span>Solution mise en place</span>
          </div>
          {RISKS.map((k) => (
            <TintRow key={k.r} icon={k.icon} accent={k.a} title={k.r} className="flex-1">
              {k.s}
            </TintRow>
          ))}
          <div className="flex items-center gap-3 rounded-[16px] bg-ink px-4 py-3 text-white">
            <div className="tnum whitespace-nowrap font-display text-[26px] font-extrabold leading-none text-[#7CF5B4]">7/7</div>
            <div className="text-[9.4px] font-medium leading-snug text-white/85">risques identifiés, chacun avec une solution prête dès le démarrage.</div>
          </div>
        </div>
      </div>
    </Page>
  )
}

export function Growth() {
  return (
    <Page n={24} label="15 · Développement" accent="vert">
      <SectionHead
        num="15"
        kicker="Perspectives"
        title={<>Le développement<br />de la ferme</>}
        accent="vert"
        aside={
          <div className="w-[190px] pb-1 pr-4">
            <SolidCard accent="vert" badge="rouge" icon={TrendingUp} value="500" unit="poules" side="right">
              objectif de l'agrandissement
            </SolidCard>
          </div>
        }
      />
      <div className="relative h-[265px] shrink-0">
        <Circle color={HEX.bleu} size={140} className="-right-[10px] -top-[10px]" />
        <Photo name="expansion" className="absolute bottom-0 left-0 right-[12px] top-[12px]" rounded="rounded-[22px]" />
        <RotTag accent="rouge" rotate={-6} className="left-[20px] top-[32px]">
          117 m²
        </RotTag>
        <RotTag accent="bleu" rotate={5} className="bottom-[24px] left-[38%]">
          425 œufs par jour
        </RotTag>
        <RotTag accent="vert" rotate={-4} className="bottom-[48px] right-[34px]">
          935 000 FCFA par mois
        </RotTag>
      </div>
      <div className="mt-5 flex shrink-0 gap-5">
        <div className="flex-1">
          <P>
            Le poulailler de 35 m² est dimensionné pour le premier lot de 150 poules. Dès que la production est stable, la ferme{' '}
            <B accent="vert">réinvestit ses bénéfices</B> pour s'agrandir par étapes, jusqu'à atteindre <N accent="vert">500 poules</N>. À raison de 0,23 m²
            par poule, un effectif de 500 poules demande un poulailler d'environ <N>117 m²</N> (500 × 35 ÷ 150), soit une extension d'environ{' '}
            <N accent="vert">82 m²</N>.
          </P>
          <P className="mt-3">
            Cette progression ouvre aussi la voie à la création d'une marque d'œufs « PONTE PLUS BÉNIN », à l'embauche de nouveaux employés et à l'achat
            d'une moto de livraison.
          </P>
        </div>
        <div className="w-[255px] shrink-0 rounded-[22px] bg-mist p-3">
          <SurfaceCompare width={232} />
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
        <PhotoTile name="team" className="flex-1" accent="rouge" title="Nouveaux emplois" sub="Une équipe qui grandit avec la ferme" pos="center 35%" arrow={false} />
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-3 gap-x-7 pl-4 pr-1">
        <SolidCard accent="rouge" badge="bleu" icon={Tag} title="Une marque d'œufs">
          « PONTE PLUS BÉNIN »
        </SolidCard>
        <SolidCard accent="bleu" badge="vert" icon={Users} title="Nouveaux employés">
          Des embauches à Parakou
        </SolidCard>
        <SolidCard accent="mist" badge="rouge" icon={Bike} title="Moto de livraison">
          Pour livrer plus de clients
        </SolidCard>
      </div>
    </Page>
  )
}

export function Impact() {
  return (
    <Page n={25} label="16 · Impact" accent="bleu">
      <SectionHead
        num="16"
        kicker="Retombées locales"
        title={<>L'impact<br />de la ferme</>}
        accent="bleu"
        aside={
          <p className="w-[320px] pb-1 font-display text-[14.5px] font-bold leading-[1.32] tracking-[-0.01em] text-ink">
            La ferme crée des <span className="text-rouge">emplois directs à Parakou</span> et un revenu régulier pour la famille du promoteur.
          </p>
        }
      />
      <div className="relative grid h-[520px] shrink-0 grid-cols-2 gap-4">
        <div className="relative">
          <Circle color={HEX.rouge} size={120} className="-left-[10px] -top-[10px]" />
          <Photo name="family" className="absolute bottom-0 left-[10px] right-0 top-[10px]" pos="center 35%" rounded="rounded-[22px]" />
        </div>
        <div className="relative">
          <Circle color={HEX.vert} size={100} className="-bottom-[10px] -right-[10px]" />
          <Photo name="compost" className="absolute bottom-[10px] left-0 right-[10px] top-0" pos="center 40%" rounded="rounded-[22px]" />
        </div>
        <RotTag accent="vert" rotate={-6} className="left-[30px] top-[36px]">
          Des protéines bon marché
        </RotTag>
        <RotTag accent="bleu" rotate={5} className="bottom-[40px] left-[39%]">
          Économie locale
        </RotTag>
        <RotTag accent="rouge" rotate={-4} className="right-[30px] top-[30px]">
          Compost naturel
        </RotTag>
      </div>
      <P className="mt-5 shrink-0">
        Elle améliore l'approvisionnement de la ville en <B accent="vert">œufs frais</B>, source de protéines bon marché pour les familles. Elle achète sa
        provende, ses emballages et ses services auprès de fournisseurs de la région, ce qui fait circuler l'argent dans l'économie locale. Les fientes des
        poules, laissées à sécher puis transformées en <B accent="vert">compost</B>, c'est-à-dire en engrais naturel, enrichissent les jardins et les champs
        voisins.
      </P>
      <Band accent="bleu" className="mt-5 shrink-0 py-7 text-white">
        <div className="grid grid-cols-4">
          {[
            { icon: Briefcase, t: 'Emplois', d: 'Emplois directs et revenu régulier pour la famille du promoteur', a: 'rouge' as Accent, c: 'text-[#FF9AA7]' },
            { icon: Egg, t: 'Nutrition', d: 'Des œufs frais, protéines bon marché pour les familles', a: 'vert' as Accent, c: 'text-[#7CF5B4]' },
            { icon: Coins, t: 'Économie locale', d: 'Provende, emballages et services achetés dans la région', a: 'ink' as Accent, c: 'text-white' },
            { icon: Sprout, t: 'Compost', d: 'Engrais naturel pour les jardins et les champs voisins', a: 'vert' as Accent, c: 'text-[#7CF5B4]' },
          ].map((p, i) => (
            <div key={p.t} className={`${i ? 'border-l border-white/20 pl-4' : ''} pr-4`}>
              <IconChip icon={p.icon} accent={p.a} size={30} />
              <div className={`mt-2 font-display text-[14px] font-extrabold ${p.c}`}>{p.t}</div>
              <p className="mt-1 text-[9.2px] leading-[1.45] text-white/85">{p.d}</p>
            </div>
          ))}
        </div>
      </Band>
      <div className="mt-5 flex shrink-0 items-center justify-between rounded-[16px] bg-mist px-4 py-3 text-[9.5px] font-bold text-ink">
        {[
          ['Ferme', HEX.rouge],
          ['Œufs frais', HEX.vert],
          ['Familles de Parakou', HEX.bleu],
          ['Fournisseurs locaux', HEX.rouge],
          ['Compost pour les champs', HEX.vert],
        ].map(([t, c], i, arr) => (
          <span key={t} className="flex items-center gap-2">
            <span className="size-2.5 rounded-[3px]" style={{ background: c }} />
            {t}
            {i < arr.length - 1 && <ArrowRight size={12} className="ml-1.5 text-ink/30" />}
          </span>
        ))}
      </div>
    </Page>
  )
}

export function Conclusion() {
  return (
    <Page n={26} label="17 · Conclusion" accent="rouge">
      <div className="relative h-[480px] shrink-0">
        <Photo name="sunset" className="absolute bottom-0 left-[150px] right-0 top-0" rounded="rounded-[22px]" />
        <div className="absolute left-0 top-[30px] flex h-[310px] w-[310px] flex-col rounded-[22px] bg-rouge p-6 text-white shadow-[0_14px_34px_rgb(12_16_32/0.25)]">
          <Kicker n="17" accent="bleu" light>
            Synthèse finale
          </Kicker>
          <h2 className="mt-6 pl-2 font-display text-[38px] font-extrabold leading-[0.95] tracking-[-0.04em]">
            <Mark color={HEX.lime}>Conclusion</Mark>
          </h2>
          <p className="mt-5 font-display text-[14.5px] font-bold leading-[1.3]">PONTE PLUS BÉNIN réunit tout ce qui fait la réussite d'une ferme avicole.</p>
          <ArrowDot accent="vert" className="mt-auto" />
        </div>
        <Ribbon variant="coil" color={HEX.vert} width={330} className="left-[170px] top-[300px] z-10" />
        <RotTag accent="bleu" rotate={-6} className="right-[26px] top-[28px]">
          150 poules aujourd'hui
        </RotTag>
        <RotTag accent="vert" rotate={5} className="right-[36px] top-[180px]">
          500 poules demain
        </RotTag>
      </div>

      <Band accent="bleu" className="mt-6 shrink-0 py-7 text-white">
        <div className="grid grid-cols-5 gap-4">
          {[
            'Un terrain disponible',
            'Un budget de 2 500 000 FCFA bien réparti',
            "Une réserve d'argent qui sécurise le démarrage",
            'Un marché qui achète des œufs chaque jour',
            "Une organisation claire, du premier sac d'aliment jusqu'à la livraison",
          ].map((t, i) => (
            <div key={t}>
              <span className={`grid size-[22px] place-items-center rounded-full ${['bg-rouge', 'bg-vert', 'bg-white text-bleu', 'bg-rouge', 'bg-vert'][i]}`}>
                <Check size={12} strokeWidth={3.2} />
              </span>
              <div className="mt-2 text-[9.4px] font-semibold leading-[1.4] text-white/95">{t}</div>
            </div>
          ))}
        </div>
      </Band>

      <P className="mt-6 shrink-0 text-[11.4px]">
        Avec <N>150 poules</N>, la ferme produit <N>3 825 œufs par mois</N>, encaisse <N accent="bleu">280 500 FCFA</N> et dégage un bénéfice de{' '}
        <N accent="vert">80 500 FCFA</N>, avec un seuil de rentabilité largement dépassé. Le promoteur ouvre ainsi la voie à une ferme de{' '}
        <N accent="rouge">500 poules</N>, qui produira <N accent="rouge">425 œufs par jour</N> pour les familles et les commerces de Parakou.
      </P>
      <div className="mt-5 grid shrink-0 grid-cols-4 gap-x-6 pl-4 pr-1">
        <SolidCard accent="rouge" badge="vert" icon={Egg} value="3 825">
          œufs par mois
        </SolidCard>
        <SolidCard accent="bleu" badge="rouge" icon={TrendingUp} value="280 500" unit="FCFA">
          de recettes mensuelles
        </SolidCard>
        <SolidCard accent="vert" badge="bleu" icon={Coins} value="80 500" unit="FCFA">
          de bénéfice mensuel
        </SolidCard>
        <SolidCard accent="ink" badge="vert" icon={Bird} value="425" unit="œufs / jour">
          demain, avec 500 poules
        </SolidCard>
      </div>
      <div className="relative mt-auto flex shrink-0 items-center justify-between overflow-hidden rounded-[22px] bg-ink px-6 py-5 text-white">
        <Ribbon variant="arch" color={HEX.bleu} width={130} stroke={20} className="-top-[14px] right-[150px]" />
        <div className="relative">
          <div className="text-[8.5px] font-bold uppercase tracking-[0.22em] text-white/60">Ponte Plus Bénin</div>
          <div className="mt-1 font-display text-[22px] font-extrabold leading-tight tracking-[-0.02em]">Produire plus d'œufs, créer plus de valeur.</div>
        </div>
        <span className="relative grid size-[40px] place-items-center rounded-[11px] bg-vert">
          <ArrowRight size={19} strokeWidth={2.6} />
        </span>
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
      <div className="relative h-[255px] shrink-0">
        <Photo name="eggshell" className="absolute bottom-0 left-[170px] right-0 top-0" pos="center 60%" rounded="rounded-[22px]" />
        <div className="absolute bottom-[22px] left-0 top-[22px] flex w-[300px] flex-col rounded-[22px] bg-vert p-6 text-white shadow-[0_14px_34px_rgb(12_16_32/0.22)]">
          <Kicker n="A1" accent="bleu" light>
            Annexe 1
          </Kicker>
          <h2 className="mt-3 font-display text-[40px] font-extrabold leading-[0.95] tracking-[-0.035em]">Petit lexique</h2>
          <p className="mt-auto text-[10px] leading-snug text-white/85">Les mots de l'élevage avicole utilisés dans ce plan d'affaires.</p>
        </div>
      </div>
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 grid-rows-7 gap-2.5">
        {LEXIQUE.map(([m, s], i) => (
          <CheckCard key={m} accent={cycle[i % 3]} solid={i === 0 || i === 5 || i === 10} mark={m[0]} title={m} className="flex flex-col justify-center">
            {s}
          </CheckCard>
        ))}
      </div>
    </Page>
  )
}

export function Register() {
  const cols = ['Date', 'Poules vivantes', 'Œufs ramassés', 'Œufs écartés', 'Aliment utilisé (kg)', 'Poules mortes', 'Plateaux vendus']
  const colors = [HEX.ink, HEX.bleu, HEX.vert, HEX.rouge, HEX.bleu, HEX.rouge, HEX.vert]
  return (
    <Page n={28} label="Annexe 2 · Registre" accent="bleu">
      <div className="flex h-[200px] shrink-0 gap-6">
        <div className="relative flex flex-1 flex-col justify-end overflow-hidden rounded-[22px] bg-bleu p-5 text-white">
          <Ribbon variant="arch" color={HEX.vert} width={150} stroke={20} className="-right-[18px] -top-[10px]" />
          <div className="relative">
            <Kicker n="A2" accent="rouge" light>
              Annexe 2
            </Kicker>
            <h2 className="mt-3 font-display text-[30px] font-extrabold leading-[1.0] tracking-[-0.03em]">
              Registre journalier
              <br />
              de production
            </h2>
            <p className="mt-2 text-[9.6px] leading-snug text-white/80">À remplir chaque soir à 17 h 30, avant la fermeture du poulailler.</p>
          </div>
        </div>
        <div className="relative w-[285px] shrink-0">
          <Circle color={HEX.rouge} size={100} className="-right-[10px] -top-[10px]" />
          <Photo name="clipboard" className="absolute bottom-0 left-0 right-[12px] top-[12px]" rounded="rounded-[22px]" />
        </div>
      </div>
      <div className="mt-5 flex shrink-0 gap-3 text-[9.5px] font-semibold text-ink/70">
        <span className="flex-1 border-b-[1.5px] border-dashed border-ink/25 pb-1">Semaine du :</span>
        <span className="flex-1 border-b-[1.5px] border-dashed border-ink/25 pb-1">au :</span>
        <span className="w-[150px] border-b-[1.5px] border-dashed border-ink/25 pb-1">Rempli par :</span>
      </div>
      <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden rounded-[16px] border border-ink/15">
        <div className="grid shrink-0 grid-cols-7">
          {cols.map((c, i) => (
            <div key={c} className="px-2 py-2.5 text-center text-[8.6px] font-bold uppercase leading-tight tracking-[0.04em] text-white" style={{ background: colors[i] }}>
              {c}
            </div>
          ))}
        </div>
        <div className="flex flex-1 flex-col">
          {Array.from({ length: 21 }, (_, r) => (
            <div key={r} className="grid flex-1 grid-cols-7 border-t border-ink/10" style={{ background: r % 2 ? HEX.mist : '#fff' }}>
              {cols.map((c, i) => (
                <div key={c} className={i ? 'border-l border-ink/10' : ''} />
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
    <section className="page bg-bleu text-white">
      <Ribbon variant="serpentine" color={HEX.vert} width={680} className="-right-[78mm] top-[36mm]" />
      <Circle color={HEX.rouge} size="46mm" className="-bottom-[14mm] -left-[14mm]" />
      <Circle color="#fff" size="7mm" className="left-[120mm] top-[62mm] opacity-90" />

      <div className="absolute left-[16mm] top-[16mm] flex items-center gap-3">
        <Logo size={22} light />
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Ponte Plus Bénin</span>
      </div>
      <div className="absolute left-[16mm] top-[36mm] grid grid-cols-2 gap-x-10 gap-y-1 text-[9px] text-white/80">
        <span className="font-bold text-white">Lieu</span>
        <span className="font-bold text-white">Document</span>
        <span>Parakou, Nord-Bénin</span>
        <span>Plan d'affaires · Novembre 2026</span>
      </div>

      <div className="absolute left-[16mm] top-[104mm]">
        <div className="font-display text-[100px] font-extrabold leading-[0.86] tracking-[-0.05em]">
          Ponte
          <br />
          Plus
          <br />
          Bénin.
        </div>
        <div className="mt-7 flex items-center gap-2">
          <span className="rounded-[9px] bg-ink px-4 py-2.5 text-[10.5px] font-semibold">Produire plus d'œufs, créer plus de valeur.</span>
          <span className="grid size-[36px] place-items-center rounded-[9px] bg-vert">
            <ArrowRight size={17} strokeWidth={2.6} />
          </span>
        </div>
      </div>

      <div className="absolute bottom-[18mm] left-[62mm] right-[16mm] grid grid-cols-3 gap-6 text-[9px] text-white/80">
        {[
          ['Investissement', '2 500 000 FCFA'],
          ['Retour sur investissement', '22 mois'],
          ['Objectif', '500 poules · 425 œufs par jour'],
        ].map(([k, v]) => (
          <div key={k}>
            <div className="font-bold text-white">{k}</div>
            <div className="mt-0.5">{v}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
