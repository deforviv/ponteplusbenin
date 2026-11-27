import {
  Banknote,
  Bike,
  Bird,
  Briefcase,
  CalendarDays,
  Check,
  CircleAlert,
  Coins,
  Download,
  Droplets,
  Egg,
  Gauge as GaugeIcon,
  Grid3x3,
  HandCoins,
  Lock,
  PiggyBank,
  Recycle,
  Ruler,
  ShoppingBasket,
  Sprout,
  Store,
  Sun,
  Syringe,
  Tag,
  Target,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react'
import { BreakEvenChart, CashFlowChart, DotMatrix, Donut, RampChart } from '../../doc/charts'
import { SurfaceCompare } from '../../doc/illustrations'
import { PDF_URL } from '../config'
import {
  A,
  Btn,
  ChartFrame,
  Container,
  DataTable,
  Feature,
  HEX,
  IconChip,
  PageHero,
  Photo,
  Section,
  SectionTitle,
  StatCard,
  Strong,
  SubNav,
  Text,
  fcfa,
  type Accent,
} from '../ui'

const KEYS: { l: string; v: string; u?: string; s?: string; icon: typeof Bird; a: Accent }[] = [
  { l: 'Poules pondeuses', v: '150', icon: Bird, a: 'rouge' },
  { l: 'Surface du poulailler', v: '35', u: 'm²', s: '5 m × 7 m', icon: Ruler, a: 'vert' },
  { l: 'Investissement total', v: '2 500 000', u: 'FCFA', icon: PiggyBank, a: 'bleu' },
  { l: 'Taux de ponte moyen', v: '85', u: '%', s: '85 poules sur 100 pondent chaque jour', icon: GaugeIcon, a: 'rouge' },
  { l: 'Œufs par jour', v: '127,5', s: 'soit 128 œufs', icon: Egg, a: 'vert' },
  { l: 'Œufs par mois', v: '3 825', icon: CalendarDays, a: 'bleu' },
  { l: 'Plateaux de 30 œufs par mois', v: '127,5', icon: Grid3x3, a: 'rouge' },
  { l: 'Prix moyen du plateau', v: '2 200', u: 'FCFA', icon: Banknote, a: 'vert' },
  { l: 'Recette mensuelle', v: '280 500', u: 'FCFA', icon: TrendingUp, a: 'bleu' },
  { l: 'Charges mensuelles', v: '200 000', u: 'FCFA', icon: Wallet, a: 'rouge' },
  { l: 'Bénéfice mensuel', v: '80 500', u: 'FCFA', icon: HandCoins, a: 'vert' },
  { l: 'Seuil de rentabilité', v: '91', u: 'plateaux / mois', icon: Target, a: 'bleu' },
]

const GROUPS = [
  { k: 'eq', l: 'Équipements durables (poulailler, matériel, eau)', v: 760000, p: '30,4 %', c: HEX.bleu },
  { k: 'po', l: 'Poules et transport', v: 620000, p: '24,8 %', c: HEX.rouge },
  { k: 'de', l: "Démarrage de l'exploitation (aliment, vaccins, hygiène, plateaux)", v: 420000, p: '16,8 %', c: HEX.vert },
  { k: 're', l: 'Réserves de sécurité (fonds de roulement et imprévus)', v: 700000, p: '28,0 %', c: HEX.ink },
]

const LINES = [
  { l: 'Construction du poulailler de 35 m²', v: 500000, p: '20,0 %', g: 'eq' },
  { l: "Achat de 150 poulettes (3 800 FCFA l'unité)", v: 570000, p: '22,8 %', g: 'po' },
  { l: 'Transport des poulettes', v: 50000, p: '2,0 %', g: 'po' },
  { l: 'Mangeoires, abreuvoirs et pondoirs', v: 180000, p: '7,2 %', g: 'eq' },
  { l: "Réservoir et installation d'eau", v: 80000, p: '3,2 %', g: 'eq' },
  { l: "Provende initiale (premiers sacs d'aliment)", v: 250000, p: '10,0 %', g: 'de' },
  { l: 'Vaccins et suivi vétérinaire', v: 100000, p: '4,0 %', g: 'de' },
  { l: 'Désinfection et nettoyage', v: 30000, p: '1,2 %', g: 'de' },
  { l: "Plateaux et caisses d'œufs", v: 40000, p: '1,6 %', g: 'de' },
  { l: 'Fonds de roulement', v: 500000, p: '20,0 %', g: 're' },
  { l: 'Imprévus', v: 200000, p: '8,0 %', g: 're' },
]
const groupColor = (g: string) => GROUPS.find((x) => x.k === g)!.c

const CHARGES = [
  { l: 'Aliment', c: '10 sacs × 13 000 FCFA', v: 130000, p: '65,0 %', col: HEX.rouge },
  { l: "Salaire de l'aide d'élevage", c: 'Mensuel', v: 30000, p: '15,0 %', col: HEX.bleu },
  { l: "Soins vétérinaires et produits d'hygiène", c: 'Mensuel', v: 15000, p: '7,5 %', col: HEX.vert },
  { l: 'Plateaux et emballages de remplacement', c: 'Mensuel', v: 8000, p: '4,0 %', col: '#F59E0B' },
  { l: 'Eau, transport des livraisons et entretien', c: 'Mensuel', v: 17000, p: '8,5 %', col: HEX.ink },
]

const SENS = [
  { s: 'Plateau à 2 000 FCFA, sac à 13 000 FCFA', r: 255000, c: 200000, b: 55000 },
  { s: 'Plateau à 2 200 FCFA, sac à 13 000 FCFA (plan de référence)', r: 280500, c: 200000, b: 80500, ref: true },
  { s: 'Plateau à 2 400 FCFA, sac à 13 000 FCFA', r: 306000, c: 200000, b: 106000 },
  { s: 'Plateau à 2 200 FCFA, sac à 14 000 FCFA', r: 280500, c: 210000, b: 70500 },
]

const CASH = [
  ['Mois 1', '15 %', '22,5', '49 500', -150500, -150500],
  ['Mois 2', '60 %', '90', '198 000', -2000, -152500],
  ['Mois 3', '80 %', '120', '264 000', 64000, -88500],
  ['Mois 4', '85 %', '127,5', '280 500', 80500, -8000],
  ['Mois 5', '85 %', '127,5', '280 500', 80500, 72500],
  ['Mois 6', '85 %', '127,5', '280 500', 80500, 153000],
] as const

const RISKS: { icon: typeof Sun; r: string; s: string; a: Accent }[] = [
  { icon: Sun, r: 'Chaleur forte pendant la saison sèche', s: "Toiture en tôles, bâtiment orienté est-ouest, arbres d'ombrage, eau fraîche en permanence.", a: 'rouge' },
  { icon: Syringe, r: 'Maladies des volailles', s: 'Vaccination suivie par le vétérinaire, pédiluve, accès limité, cahier de santé.', a: 'vert' },
  { icon: TrendingUp, r: "Hausse du prix de l'aliment", s: 'Comparaison de plusieurs fournisseurs, réserve de deux semaines, suivi mensuel du coût du plateau.', a: 'bleu' },
  { icon: Droplets, r: "Panne d'eau ou d'aliment", s: 'Réservoir de 500 litres, stock de sécurité, deuxième fournisseur.', a: 'bleu' },
  { icon: Store, r: 'Écoulement des œufs', s: "Clients identifiés avant la première ponte, répartition entre quatre catégories d'acheteurs.", a: 'vert' },
  { icon: Lock, r: 'Vol et prédateurs', s: 'Grillage solide, porte avec cadenas, fermeture chaque soir.', a: 'rouge' },
  { icon: CircleAlert, r: 'Dépense inattendue', s: "Réserve de 200 000 FCFA d'imprévus et 500 000 FCFA de fonds de roulement.", a: 'rouge' },
]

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
  ['Maladies de Newcastle et de Gumboro', 'Deux maladies des volailles que le vaccin permet de prévenir'],
  ['Fonds de roulement', "Somme d'argent mise de côté pour payer les dépenses courantes"],
  ['Seuil de rentabilité', 'Nombre de plateaux à vendre pour couvrir toutes les dépenses du mois'],
  ['Poule de réforme', 'Poule en fin de période de ponte, vendue pour sa viande'],
  ['Compost', 'Engrais naturel obtenu à partir de fientes séchées'],
]

function signed(n: number) {
  return `${n < 0 ? '−' : '+'} ${fcfa(Math.abs(n))}`
}

export default function Project() {
  return (
    <>
      <PageHero
        image="ledger"
        alt="Carnet de comptes, calculatrice et œufs sur une table"
        eyebrow="Le projet"
        accent="bleu"
        title="Le projet en chiffres."
        intro="Un investissement de 2 500 000 FCFA, 3 825 œufs produits chaque mois, 280 500 FCFA de recettes mensuelles et un bénéfice de 80 500 FCFA par mois : le plan d'affaires complet de la ferme."
      >
        <Btn href={PDF_URL} download variant="light" icon={Download}>
          Télécharger le plan d'affaires (PDF)
        </Btn>
        <Btn to="/commander" icon={ShoppingBasket}>
          Commander
        </Btn>
      </PageHero>
      <SubNav
        items={[
          { id: 'chiffres', label: 'Chiffres clés' },
          { id: 'production', label: 'Production' },
          { id: 'investissement', label: 'Investissement' },
          { id: 'charges', label: 'Charges' },
          { id: 'rentabilite', label: 'Rentabilité' },
          { id: 'tresorerie', label: 'Trésorerie' },
          { id: 'risques', label: 'Risques' },
          { id: 'developpement', label: 'Développement' },
          { id: 'impact', label: 'Impact' },
          { id: 'lexique', label: 'Lexique' },
        ]}
      />

      <Section id="chiffres">
        <Container>
          <SectionTitle num="01" eyebrow="Chiffres clés" accent="bleu" title="La ferme en douze chiffres." />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {KEYS.map((k) => (
              <div key={k.l} className={`flex flex-col rounded-[20px] p-5 ${A[k.a].soft}`}>
                <IconChip icon={k.icon} accent={k.a} size={38} />
                <div className={`tnum mt-6 font-display text-[24px] font-extrabold leading-none tracking-[-0.035em] sm:text-[32px] ${A[k.a].text}`}>
                  <span className="whitespace-nowrap">{k.v}</span>
                  {k.u && <span className="ml-1 inline-block whitespace-nowrap text-[13px] font-bold tracking-normal">{k.u}</span>}
                </div>
                <div className="mt-2 text-[14px] font-semibold leading-snug">{k.l}</div>
                {k.s && <div className="mt-0.5 text-[12.5px] text-ink/60">{k.s}</div>}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="production" tone="paper">
        <Container>
          <SectionTitle
            num="02"
            eyebrow="Production"
            accent="vert"
            title="85 poules sur 100 pondent chaque jour."
            intro="Le taux de ponte désigne la part des poules qui pondent un œuf chaque jour. Ces résultats sont ceux d'une ferme en pleine production, à partir du quatrième mois après l'arrivée des poules."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <DataTable
              accent="vert"
              minWidth={480}
              cols={[{ label: 'Calcul' }, { label: 'Résultat' }]}
              rows={[
                ['150 poules × 85 %', <b className="text-vert">127,5 œufs par jour (128 œufs)</b>],
                ['127,5 œufs × 7 jours', '892,5 œufs par semaine, soit 29,75 plateaux'],
                ['127,5 œufs × 30 jours', <b className="text-ink">3 825 œufs par mois</b>],
                ['3 825 œufs ÷ 30 œufs par plateau', '127,5 plateaux par mois'],
                ['127,5 plateaux × 2 200 FCFA', <b className="text-bleu">280 500 FCFA de recettes par mois</b>],
                ['3 825 œufs × 12 mois', <b className="text-rouge">45 900 œufs par année de production</b>],
              ]}
            />
            <div className="flex flex-col items-center justify-center rounded-[22px] bg-white p-6">
              <div className="text-[12px] font-bold uppercase tracking-[0.18em] text-vert">Chaque jour, sur 100 poules</div>
              <div className="mt-5">
                <DotMatrix value={85} color={HEX.vert} size={16} gap={5} />
              </div>
              <div className="mt-4 flex w-full max-w-[230px] justify-between text-[13px] font-semibold">
                <span className="text-vert">85 pondent</span>
                <span className="text-ink/50">15 au repos</span>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-[22px] bg-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-[18px] font-bold">Montée de la ponte après l'arrivée des poules</h3>
              <span className="text-[13px] text-ink/55">Pendant les trois premiers mois, la ponte monte progressivement jusqu'à 85 %.</span>
            </div>
            <ChartFrame minWidth={480} className="mt-4">
              <RampChart width={700} height={220} />
            </ChartFrame>
          </div>
        </Container>
      </Section>

      <Section id="investissement">
        <Container>
          <SectionTitle
            num="03"
            eyebrow="Investissement"
            accent="bleu"
            title="2 500 000 FCFA bien répartis."
            intro="Le terrain est déjà disponible : cette somme est entièrement consacrée à la construction et à l'exploitation."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="flex flex-col items-center rounded-[22px] bg-paper p-6">
              <Donut data={GROUPS.map((g) => ({ label: g.l, value: g.v, color: g.c }))} size={230} stroke={40}>
                <div>
                  <div className="tnum font-display text-[34px] font-extrabold leading-none tracking-[-0.04em]">2,5 M</div>
                  <div className="mt-1 text-[12px] font-semibold text-ink/60">FCFA investis</div>
                </div>
              </Donut>
              <ul className="mt-6 w-full space-y-3">
                {GROUPS.map((g) => (
                  <li key={g.k} className="flex items-center gap-3">
                    <span className="h-9 w-1.5 shrink-0 rounded-full" style={{ background: g.c }} />
                    <span className="flex-1 text-[13.5px] font-medium leading-snug">{g.l}</span>
                    <span className="tnum text-right">
                      <span className="block font-display text-[17px] font-bold" style={{ color: g.c }}>
                        {g.p}
                      </span>
                      <span className="text-[12px] text-ink/55">{fcfa(g.v)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <DataTable
              accent="bleu"
              cols={[{ label: 'Désignation' }, { label: 'Montant (FCFA)', align: 'right' }, { label: 'Part', align: 'right' }]}
              rows={LINES.map((r) => [
                <span className="flex items-center gap-2.5">
                  <span className="size-2.5 shrink-0 rounded-full" style={{ background: groupColor(r.g) }} />
                  {r.l}
                </span>,
                <b className="text-ink">{fcfa(r.v)}</b>,
                r.p,
              ])}
              foot={['Total', '2 500 000', '100 %']}
            />
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Photo name="equipment" alt="Matériel neuf : mangeoires, abreuvoirs et pondoirs" className="min-h-[300px]" caption="Mangeoires, abreuvoirs et pondoirs : 180 000 FCFA" accent="bleu" />
            <div className="flex flex-col gap-4">
              <StatCard value="28 %" label="du budget en réserve de sécurité : une base financière solide pour traverser les premiers mois." accent="rouge" />
              <div className="rounded-[20px] border border-ink/10 p-5">
                <Text>
                  Le <Strong accent="bleu">fonds de roulement</Strong> est la somme mise de côté pour payer les dépenses courantes (aliment, salaire, soins)
                  pendant que la ferme attend ses premières ventes. La ligne <Strong accent="rouge">« Imprévus »</Strong> protège le projet contre une dépense
                  inattendue, par exemple une réparation ou une hausse de prix.
                </Text>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="charges" tone="paper">
        <Container>
          <SectionTitle
            num="04"
            eyebrow="Charges mensuelles"
            accent="rouge"
            title="200 000 FCFA de dépenses par mois."
            intro="L'aliment représente près des deux tiers des dépenses : c'est le poste que le promoteur suit avec le plus d'attention, en comparant les prix de plusieurs fournisseurs."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <DataTable
              accent="rouge"
              cols={[{ label: 'Dépense mensuelle' }, { label: 'Calcul' }, { label: 'Montant (FCFA)', align: 'right' }, { label: 'Part', align: 'right' }]}
              rows={CHARGES.map((c) => [
                <span className="flex items-center gap-2.5">
                  <span className="size-2.5 shrink-0 rounded-full" style={{ background: c.col }} />
                  {c.l}
                </span>,
                c.c,
                <b className="text-ink">{fcfa(c.v)}</b>,
                c.p,
              ])}
              foot={['Total', '', '200 000', '100 %']}
            />
            <div className="rounded-[22px] bg-white p-6">
              <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink/55">Poids de chaque poste</div>
              <ul className="mt-5 space-y-4">
                {CHARGES.map((c) => (
                  <li key={c.l}>
                    <div className="flex justify-between gap-3 text-[13.5px]">
                      <span className="font-medium">{c.l}</span>
                      <span className="tnum font-bold">{c.p}</span>
                    </div>
                    <div className="mt-1.5 h-3 rounded-full bg-paper">
                      <div className="h-full rounded-full" style={{ width: `${(c.v / 130000) * 100}%`, background: c.col }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[22px] bg-ink p-6 text-white sm:p-8">
              <div className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/60">Coût de revient du plateau</div>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/80">
                Chaque plateau vendu coûte <b className="text-white">1 569 FCFA</b> à produire (200 000 FCFA ÷ 127,5 plateaux), soit environ{' '}
                <b className="text-white">52 FCFA par œuf</b>. Vendu 2 200 FCFA, chaque plateau rapporte <b className="text-[#7CF5B4]">631 FCFA</b> de bénéfice.
              </p>
              <div className="mt-6 flex h-12 overflow-hidden rounded-[12px] text-[13px] font-extrabold">
                <div className="grid place-items-center bg-rouge" style={{ width: `${(1569 / 2200) * 100}%` }}>
                  Coût : 1 569 FCFA
                </div>
                <div className="grid flex-1 place-items-center bg-vert">+ 631</div>
              </div>
              <div className="mt-2 text-right text-[12.5px] text-white/55">Prix de vente : 2 200 FCFA le plateau</div>
            </div>
            <Photo name="supplier" alt="Chargement de sacs d'aliment chez un fournisseur de Parakou" className="min-h-[280px]" caption="Plusieurs fournisseurs comparés" accent="rouge" />
          </div>
        </Container>
      </Section>

      <Section id="rentabilite">
        <Container>
          <SectionTitle
            num="05"
            eyebrow="Rentabilité"
            accent="vert"
            title="Le seuil de rentabilité largement dépassé."
            intro="200 000 FCFA de charges ÷ 2 200 FCFA par plateau = 91 plateaux par mois, soit un taux de ponte de 61 %. La ferme vise 85 % : une marge de sécurité de 36,5 plateaux par mois."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <DataTable
              accent="vert"
              minWidth={460}
              cols={[{ label: 'Poste' }, { label: 'Par mois', align: 'right' }, { label: 'Par an', align: 'right' }]}
              rows={[
                ['Recettes (127,5 plateaux × 2 200 FCFA)', '280 500 FCFA', '3 366 000 FCFA'],
                ['Charges', '200 000 FCFA', '2 400 000 FCFA'],
              ]}
              foot={['Bénéfice', '80 500 FCFA', '966 000 FCFA']}
            />
            <div className="grid grid-cols-2 gap-4">
              <StatCard value="91" unit="plateaux" label="à vendre pour couvrir les charges" accent="ink" />
              <StatCard value="61 %" label="taux de ponte minimum" accent="rouge" />
              <StatCard value="85 %" label="taux de ponte visé" accent="bleu" />
              <StatCard value="36,5" unit="plateaux" label="de marge de sécurité par mois" accent="vert" />
            </div>
          </div>
          <div className="mt-6 rounded-[22px] bg-paper p-6">
            <h3 className="font-display text-[18px] font-bold">Point mort : recettes et charges selon les plateaux vendus</h3>
            <ChartFrame className="mt-4">
              <BreakEvenChart width={690} height={280} />
            </ChartFrame>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-[22px] border border-ink/10 p-6">
              <h3 className="font-display text-[20px] font-bold">Retour sur investissement en 22 mois</h3>
              <Text className="mt-2">
                Les réserves de sécurité (700 000 FCFA) restent disponibles pour la ferme. Le montant réellement investi dans les équipements, les poules et le
                démarrage est de <Strong accent="bleu">1 800 000 FCFA</Strong>. Avec 80 500 FCFA de bénéfice par mois, il est récupéré en{' '}
                <Strong accent="vert">22 mois</Strong> de production stable, soit environ deux ans.
              </Text>
              <div className="mt-5 grid grid-cols-11 gap-1">
                {Array.from({ length: 22 }, (_, i) => (
                  <span
                    key={i}
                    className="tnum grid h-7 place-items-center rounded-[6px] text-[11px] font-bold text-white"
                    style={{ background: i < 11 ? HEX.bleu : HEX.vert, opacity: 0.55 + (i / 22) * 0.45 }}
                  >
                    {i + 1}
                  </span>
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Feature icon={Bird} title="Poules de réforme" accent="rouge" variant="soft">
                  Poules en fin de ponte, vendues pour leur viande après environ 18 mois.
                </Feature>
                <Feature icon={Recycle} title="Vente des fientes" accent="vert" variant="soft">
                  Aux jardiniers et aux agriculteurs voisins.
                </Feature>
              </div>
            </div>
            <div className="flex flex-col">
              <h3 className="font-display text-[20px] font-bold">Tableau de sensibilité</h3>
              <Text className="mt-2">Bénéfice mensuel selon le prix de vente du plateau et le prix du sac d'aliment.</Text>
              <DataTable
                className="mt-4"
                accent="rouge"
                minWidth={480}
                cols={[{ label: 'Situation' }, { label: 'Recettes', align: 'right' }, { label: 'Charges', align: 'right' }, { label: 'Bénéfice', align: 'right' }]}
                rows={SENS.map((s) => [
                  <span className={s.ref ? 'font-bold text-bleu' : ''}>{s.s}</span>,
                  fcfa(s.r),
                  fcfa(s.c),
                  <span
                    className="tnum inline-block min-w-[84px] rounded-[8px] px-2.5 py-1 text-right font-extrabold text-white"
                    style={{ background: s.b >= 100000 ? HEX.vert : s.b >= 80000 ? '#21B86A' : s.b >= 70000 ? '#4CC487' : '#7CCFA3' }}
                  >
                    {fcfa(s.b)}
                  </span>,
                ])}
              />
              <div className="mt-4 flex items-center gap-3 rounded-[18px] bg-vert p-5 text-white">
                <Check size={24} strokeWidth={3} />
                <span className="font-display text-[17px] font-bold">Dans chacune de ces situations, la ferme reste bénéficiaire.</span>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="tresorerie" tone="paper">
        <Container>
          <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <SectionTitle
              num="06"
              eyebrow="Trésorerie"
              accent="bleu"
              title="Les six premiers mois de production."
              intro="Après l'arrivée des poules, la ponte monte progressivement : les recettes augmentent chaque mois et dépassent les dépenses dès le troisième mois. Dès le cinquième mois, le cumul devient positif."
            />
            <Photo name="cash" alt="Billets et pièces de francs CFA comptés sur une table" className="aspect-[4/3]" />
          </div>
          <div className="mt-10 rounded-[22px] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-[18px] font-bold">Résultat du mois et cumul de trésorerie (FCFA)</h3>
              <div className="flex gap-4 text-[13px] font-semibold">
                <span className="flex items-center gap-1.5">
                  <span className="size-3 rounded-[3px] bg-rouge" /> Déficit
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-3 rounded-[3px] bg-vert" /> Excédent
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-[3px] w-5 bg-bleu" /> Cumul
                </span>
              </div>
            </div>
            <ChartFrame className="mt-4">
              <CashFlowChart width={690} height={280} />
            </ChartFrame>
          </div>
          <DataTable
            className="mt-6"
            accent="bleu"
            minWidth={720}
            cols={[
              { label: "Mois après l'arrivée des poules" },
              { label: 'Taux de ponte', align: 'center' },
              { label: 'Plateaux vendus', align: 'center' },
              { label: 'Recettes', align: 'right' },
              { label: 'Charges', align: 'right' },
              { label: 'Résultat', align: 'right' },
              { label: 'Cumul', align: 'right' },
            ]}
            rows={CASH.map(([m, t, p, r, res, cum]) => [
              m,
              t,
              p,
              r,
              '200 000',
              <b className={res < 0 ? 'text-rouge' : 'text-vert'}>{signed(res)}</b>,
              <b className={cum < 0 ? 'text-rouge' : 'text-vert'}>{signed(cum)}</b>,
            ])}
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <StatCard value="152 500" unit="FCFA" label="besoin de financement le plus élevé, au deuxième mois" accent="rouge" />
            <StatCard value="× 3" label="le fonds de roulement de 500 000 FCFA couvre ce besoin plus de trois fois" accent="bleu" />
            <StatCard value="0" unit="emprunt" label="la ferme n'a besoin d'aucun emprunt supplémentaire" accent="vert" />
          </div>
        </Container>
      </Section>

      <Section id="risques">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionTitle
                num="07"
                eyebrow="Risques et solutions"
                accent="rouge"
                title="Chaque risque a sa réponse."
                intro="Sept situations à anticiper, chacune avec une solution mise en place dès le démarrage."
              />
              <Photo name="harmattan" alt="Le poulailler à l'ombre des arbres pendant la saison sèche" className="mt-8 aspect-[4/3]" caption="Saison sèche : l'ombre protège le poulailler" accent="rouge" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {RISKS.map((k) => (
                <div key={k.r} className="rounded-[20px] border border-ink/10 p-5">
                  <IconChip icon={k.icon} accent={k.a} size={40} />
                  <h3 className={`mt-4 font-display text-[17px] font-bold ${A[k.a].text}`}>{k.r}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-ink/75">{k.s}</p>
                </div>
              ))}
              <div className="flex flex-col justify-center rounded-[20px] bg-ink p-5 text-white">
                <div className="font-display text-[40px] font-extrabold leading-none text-[#7CF5B4]">7 / 7</div>
                <p className="mt-2 text-[14px] text-white/75">risques identifiés, tous couverts par une solution.</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="developpement" tone="paper">
        <Container>
          <SectionTitle
            num="08"
            eyebrow="Développement"
            accent="vert"
            title="Demain : 500 poules et 425 œufs par jour."
            intro="Dès que la production est stable, la ferme réinvestit ses bénéfices pour s'agrandir par étapes, jusqu'à atteindre 500 poules."
          />
          <Photo name="expansion" alt="Un grand poulailler moderne de 500 poules" className="mt-12 aspect-[16/7] min-h-[260px]" caption="Phase 2 : un poulailler de 500 poules" accent="vert" />
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <Text>
                À raison de 0,23 m² par poule, un effectif de 500 poules demande un poulailler d'environ <Strong>117 m²</Strong> (500 × 35 ÷ 150), soit une
                extension d'environ <Strong accent="vert">82 m²</Strong>. Cette progression ouvre aussi la voie à la création d'une marque d'œufs « PONTE PLUS
                BÉNIN », à l'embauche de nouveaux employés et à l'achat d'une moto de livraison.
              </Text>
              <DataTable
                className="mt-6"
                accent="vert"
                minWidth={480}
                cols={[{ label: 'Indicateur' }, { label: 'Phase 1 : 150 poules', align: 'right' }, { label: 'Phase 2 : 500 poules', align: 'right' }]}
                rows={[
                  ['Surface du poulailler', '35 m²', <b className="text-vert">117 m²</b>],
                  ['Œufs par jour (85 %)', '127,5', <b className="text-vert">425</b>],
                  ['Plateaux par mois', '127,5', <b className="text-vert">425</b>],
                  ['Recettes mensuelles (2 200 FCFA le plateau)', '280 500 FCFA', <b className="text-vert">935 000 FCFA</b>],
                  ['Aliment par mois', '10 sacs', <b className="text-vert">33 sacs</b>],
                ]}
              />
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex justify-center rounded-[22px] bg-white p-6 [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-[320px]">
                <SurfaceCompare width={300} />
              </div>
              <Photo name="team" alt="De jeunes employés devant un nouveau poulailler" className="min-h-[220px] flex-1" caption="De nouveaux emplois à Parakou" accent="rouge" pos="center 35%" />
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Feature icon={Tag} title="Une marque d'œufs" accent="rouge" variant="solid">
              La création de la marque d'œufs « PONTE PLUS BÉNIN ».
            </Feature>
            <Feature icon={Users} title="De nouveaux employés" accent="bleu" variant="solid">
              Des embauches à Parakou.
            </Feature>
            <Feature icon={Bike} title="Une moto de livraison" accent="vert" variant="solid">
              Pour livrer plus de clients.
            </Feature>
          </div>
        </Container>
      </Section>

      <Section id="impact">
        <Container>
          <SectionTitle
            num="09"
            eyebrow="Impact"
            accent="bleu"
            title="Une ferme qui fait vivre Parakou."
            intro="La ferme crée des emplois directs à Parakou et un revenu régulier pour la famille du promoteur. Elle améliore l'approvisionnement de la ville en œufs frais, source de protéines bon marché pour les familles."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <Photo name="family" alt="Une mère épluche un œuf dur pour sa fille" className="aspect-[4/3]" caption="Des protéines bon marché pour les familles" accent="bleu" pos="center 35%" />
            <Photo name="compost" alt="Une jardinière épand du compost dans un potager" className="aspect-[4/3]" caption="Les fientes compostées enrichissent les jardins" accent="vert" pos="center 40%" />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Feature icon={Briefcase} title="Emplois" accent="rouge" variant="soft">
              Des emplois directs et un revenu régulier pour la famille du promoteur.
            </Feature>
            <Feature icon={Egg} title="Nutrition" accent="vert" variant="soft">
              Des œufs frais, protéines bon marché pour les familles.
            </Feature>
            <Feature icon={Coins} title="Économie locale" accent="bleu" variant="soft">
              Provende, emballages et services achetés auprès de fournisseurs de la région.
            </Feature>
            <Feature icon={Sprout} title="Compost" accent="vert" variant="soft">
              Les fientes séchées deviennent un engrais naturel pour les champs voisins.
            </Feature>
          </div>
        </Container>
      </Section>

      <Section id="lexique" tone="paper">
        <Container>
          <SectionTitle num="10" eyebrow="Petit lexique" accent="vert" title="Les mots de l'élevage." />
          <dl className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LEXIQUE.map(([m, s], i) => {
              const a = (['rouge', 'vert', 'bleu'] as Accent[])[i % 3]
              return (
                <div key={m} className="rounded-[18px] bg-white p-5">
                  <dt className={`font-display text-[17px] font-bold ${A[a].text}`}>{m}</dt>
                  <dd className="mt-1 text-[14px] leading-[1.6] text-ink/70">{s}</dd>
                </div>
              )
            })}
          </dl>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-bleu p-8 text-white md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em]">Le plan d'affaires complet</h2>
              <p className="mt-2 text-[15.5px] text-white/80">29 pages illustrées : tableaux, graphiques, calendrier et registre journalier.</p>
            </div>
            <Btn href={PDF_URL} download variant="light" icon={Download}>
              Télécharger le PDF
            </Btn>
          </div>
        </Container>
      </Section>
    </>
  )
}
