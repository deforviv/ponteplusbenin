import {
  Bird,
  Briefcase,
  CalendarDays,
  ClipboardList,
  Clock,
  Container,
  Droplet,
  Droplets,
  Egg,
  Footprints,
  Grid3x3,
  House,
  Layers,
  NotebookPen,
  PiggyBank,
  Rat,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  Users,
  Wheat,
} from 'lucide-react'
import { DotMatrix, Donut, RampChart, StackBar } from './charts'
import { DayArc, Tank } from './illustrations'
import {
  A,
  B,
  Binder,
  CheckCard,
  Circle,
  ContHead,
  FloatCard,
  H3,
  HEX,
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
  fcfa,
  type Accent,
} from './ui'

export function Hens() {
  return (
    <Page n={11} label="05 · Poules, aliment et eau" accent="vert" deco={<Ribbon variant="arch" color={HEX.vert} width={180} className="-right-[5mm] top-[2mm]" />}>
      <SectionHead num="05" kicker="Élevage" title={<>Les poules,<br />l'aliment et l'eau</>} accent="vert" />
      <div className="flex shrink-0 gap-6">
        <PhotoTile name="pullet" className="h-[330px] w-[225px] shrink-0" accent="vert" title="150 poulettes" sub="Jeunes poules proches de l'âge de la ponte" pos="center 40%" />
        <div className="flex flex-1 flex-col">
          <H3 accent="vert">Les poules</H3>
          <P className="mt-2">
            La ferme achète <N accent="vert">150 poulettes</N>. Une <B>poulette</B> est une jeune poule, proche de l'âge de la ponte, qui n'a pas encore
            pondu. Elles proviennent d'un éleveur reconnu et arrivent avec leur carnet de vaccination, après un transport en caisses ventilées, tôt le
            matin, pour qu'elles évitent la chaleur. Le prix d'achat est de <N>3 800 FCFA par poulette</N> (570 000 FCFA ÷ 150), auquel s'ajoutent{' '}
            <N>50 000 FCFA</N> de transport.
          </P>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Pill accent="vert">Éleveur reconnu</Pill>
            <Pill accent="bleu">Carnet de vaccination</Pill>
            <Pill accent="rouge">Caisses ventilées</Pill>
            <Pill accent="vert">Transport tôt le matin</Pill>
          </div>
          <div className="mt-auto grid grid-cols-3 gap-2.5">
            <StatBox accent="vert" label="Poulettes achetées" value="150" />
            <StatBox accent="bleu" label="FCFA par poulette" value="3 800" />
            <StatBox accent="rouge" label="FCFA pour le lot, + 50 000 de transport" value="570 000" />
          </div>
        </div>
      </div>

      <div className="mt-6 flex min-h-0 flex-1 gap-7">
        <div className="relative w-[225px] shrink-0">
          <Circle color={HEX.rouge} size={110} className="-bottom-[2px] -left-[10px]" />
          <Photo name="feed" className="absolute bottom-[12px] left-[12px] right-0 top-0" rounded="rounded-[22px]" />
          <FloatCard className="-right-[18px] top-[22px] w-[150px]">
            <div className="font-display text-[12px] font-extrabold">La provende</div>
            <ul className="mt-1.5 space-y-1 text-[9px] font-medium text-ink/80">
              {['Maïs', 'Soja', 'Son', 'Compléments minéraux'].map((t, i) => (
                <li key={t} className="flex items-center gap-2">
                  <span className={`size-[7px] rounded-[2px] ${[A.rouge, A.vert, A.bleu, A.ink][i].bg}`} />
                  {t}
                </li>
              ))}
            </ul>
          </FloatCard>
        </div>
        <div className="flex flex-1 flex-col">
          <H3 accent="vert">L'aliment</H3>
          <P className="mt-2">
            Les poules reçoivent de la <B accent="vert">provende</B>, nom local de l'aliment complet pour volailles, fabriqué à partir de maïs, de soja, de
            son et de compléments minéraux. Une poule pondeuse consomme en moyenne <N>110 g de provende par jour</N>. Les besoins de la ferme se calculent
            ainsi :
          </P>
          <div className="mt-4">
            <Steps
              gap={11}
              items={[
                { t: <><span className="text-rouge">16,5 kg</span> par jour</>, d: '150 poules × 110 g par jour', a: 'rouge' },
                { t: <><span className="text-vert">495 kg</span> par mois</>, d: '16,5 kg × 30 jours', a: 'vert' },
                { t: <><span className="text-bleu">10 sacs</span> par mois</>, d: '495 kg ÷ sacs de 50 kg', a: 'bleu' },
                { t: '130 000 FCFA par mois', d: '10 sacs × 13 000 FCFA (prix retenu par sac)', a: 'ink' },
              ]}
            />
          </div>
          <div className="mt-auto pl-4">
            <SolidCard accent="vert" badge="bleu" icon={Wheat} title="Budget aliment" value="130 000" unit="FCFA par mois">
              Le premier poste de dépense de la ferme
            </SolidCard>
          </div>
        </div>
      </div>
    </Page>
  )
}

export function FeedWater() {
  return (
    <Page n={12} label="05 · Poules, aliment et eau" accent="vert">
      <ContHead num="05" kicker="Stock et eau" title="Un stock sûr et une eau toujours propre" accent="vert" />
      <div className="flex shrink-0 gap-6">
        <div className="flex flex-1 flex-col">
          <H3 accent="vert">Le stock d'aliment</H3>
          <P className="mt-2">
            Le promoteur commande <N accent="vert">10 sacs par mois</N> chez un fournisseur régulier de Parakou et conserve en permanence{' '}
            <N accent="rouge">5 sacs de réserve</N>, ce qui représente deux semaines d'avance. Les sacs sont rangés sur des palettes en bois, dans un petit
            magasin sec et fermé, et les plus anciens sont utilisés en premier. Cette organisation garantit que les poules ne manquent jamais de
            nourriture.
          </P>
          <div className="mt-4 rounded-[20px] bg-mist p-4">
            <div className="flex items-center justify-between text-[8.5px] font-bold uppercase tracking-[0.18em]">
              <span className="text-vert">Commande mensuelle · 10 sacs</span>
              <span className="text-rouge">Réserve · 5 sacs</span>
            </div>
            <div className="mt-2.5 flex gap-1.5">
              {Array.from({ length: 15 }, (_, i) => (
                <div key={i} className={`flex h-[44px] flex-1 flex-col items-center justify-end rounded-[7px_7px_4px_4px] pb-1 ${i < 10 ? 'bg-vert' : 'bg-rouge'}`}>
                  <span className="text-[7px] font-bold text-white/90">50 kg</span>
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[9px] text-ink/70">
              <span>
                <B>495 kg</B> consommés par mois
              </span>
              <span>
                Réserve = <B accent="rouge">2 semaines d'avance</B>
              </span>
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <CheckCard accent="vert" solid title="Palettes en bois" mark="1" />
            <CheckCard accent="bleu" title="Magasin sec et fermé" mark="2" />
            <CheckCard accent="rouge" title="Les plus anciens en premier" mark="3" />
          </div>
        </div>
        <div className="relative h-[360px] w-[235px] shrink-0">
          <Circle color={HEX.vert} size={130} className="-right-[12px] -top-[12px]" />
          <Photo name="hen-portrait" className="absolute bottom-0 left-0 right-[12px] top-[12px]" rounded="rounded-[22px]" pos="center 30%" />
          <RotTag accent="rouge" rotate={-6} className="bottom-[26px] left-[14px]">
            Une pondeuse en pleine santé
          </RotTag>
        </div>
      </div>

      <H3 accent="bleu" className="mt-6 shrink-0">
        L'eau
      </H3>
      <P className="mt-2 shrink-0">
        Une poule boit entre <N>250 et 300 ml par jour</N>, ce qui donne entre <N accent="bleu">37,5 et 45 litres</N> pour tout le lot. Le réservoir de 500
        litres, installé à l'ombre sur un support surélevé, couvre donc <B accent="bleu">plus de 11 jours</B> de consommation. Il est rempli une fois par
        semaine et les abreuvoirs sont nettoyés chaque jour, car une eau propre et fraîche est indispensable à une bonne ponte, surtout pendant la saison
        chaude.
      </P>
      <div className="mt-4 flex min-h-0 flex-1 gap-5">
        <div className="relative flex-1">
          <Photo name="water" className="absolute inset-0" rounded="rounded-[22px]" />
          <FloatCard className="bottom-[16px] left-[16px] flex w-[215px] items-center gap-3">
            <Tank width={66} />
            <div>
              <div className="tnum font-display text-[34px] font-extrabold leading-none text-bleu">11+</div>
              <div className="mt-1 text-[9px] font-semibold leading-tight text-ink/70">jours de consommation couverts par le réservoir</div>
            </div>
          </FloatCard>
        </div>
        <div className="flex w-[262px] shrink-0 flex-col justify-between gap-2">
          <TintRow icon={Droplet} accent="bleu" title="250 à 300 ml" size={36}>
            par poule et par jour
          </TintRow>
          <TintRow icon={Droplets} accent="vert" title="37,5 à 45 litres" size={36}>
            par jour pour tout le lot
          </TintRow>
          <TintRow icon={Container} accent="rouge" title="Réservoir de 500 litres" size={36}>
            à l'ombre, sur un support surélevé
          </TintRow>
          <TintRow icon={CalendarDays} accent="ink" title="Une fois par semaine" size={36}>
            remplissage du réservoir
          </TintRow>
          <TintRow icon={Sparkles} accent="bleu" title="Chaque jour" size={36}>
            nettoyage des abreuvoirs
          </TintRow>
        </div>
      </div>
    </Page>
  )
}

const RULES: { icon: typeof Bird; t: string; d: string; a: Accent }[] = [
  { icon: Footprints, t: "Pédiluve à l'entrée", d: 'Bac peu profond rempli de désinfectant, il nettoie les chaussures avant chaque entrée.', a: 'rouge' },
  { icon: Users, t: 'Accès limité', d: "Seuls le promoteur et l'aide d'élevage pénètrent dans le bâtiment.", a: 'vert' },
  { icon: Layers, t: 'Litière sèche', d: 'La litière humide est retirée tout de suite et remplacée par de la litière sèche.', a: 'bleu' },
  { icon: Stethoscope, t: 'Isolement', d: 'Une poule qui paraît fatiguée est placée à part, dans une petite cage, et observée par le vétérinaire.', a: 'rouge' },
  { icon: NotebookPen, t: 'Cahier de santé', d: 'Il consigne chaque vaccin, chaque soin et chaque observation.', a: 'bleu' },
  { icon: Rat, t: 'Rongeurs éloignés', d: 'Grâce aux sacs sur palettes et aux fermetures soignées.', a: 'vert' },
]

export function Health() {
  return (
    <Page n={13} label="06 · Santé et hygiène" accent="rouge" deco={<Ribbon variant="swoosh" color={HEX.rouge} width={360} className="-right-[34mm] bottom-[26mm]" />}>
      <div className="flex shrink-0 gap-6">
        <div className="flex flex-1 flex-col">
          <SectionHead num="06" kicker="Prévention" title={<>La santé des poules<br />et l'hygiène</>} accent="rouge" />
          <p className="font-display text-[15px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
            La ferme protège ses poules par la prévention : <span className="text-rouge">mieux vaut empêcher les maladies que les soigner.</span>
          </p>
          <P className="mt-2.5">
            Un vétérinaire établit le calendrier de vaccination dès l'arrivée du lot, en fonction de l'âge des poules et des vaccins déjà reçus. Il vaccine
            notamment contre la maladie de Newcastle et la maladie de Gumboro, deux maladies fréquentes chez les volailles qui se transmettent très vite
            d'une poule à l'autre ; le vaccin les protège efficacement.
          </P>
          <div className="mt-auto grid grid-cols-2 gap-x-7 pl-4 pr-3 pt-4">
            <SolidCard accent="rouge" badge="bleu" icon={Syringe} title="Maladie de Newcastle">
              Vaccin prévu au calendrier
            </SolidCard>
            <SolidCard accent="bleu" badge="vert" icon={Syringe} title="Maladie de Gumboro" side="right">
              Vaccin prévu au calendrier
            </SolidCard>
          </div>
        </div>
        <PhotoTile name="vet" className="h-[390px] w-[220px] shrink-0" accent="bleu" title="Le vétérinaire" sub="Établit le calendrier de vaccination dès l'arrivée du lot" pos="center 30%" />
      </div>

      <H3 accent="rouge" className="mt-6 shrink-0">
        Les règles de biosécurité
      </H3>
      <P className="mt-1.5 shrink-0">
        La ferme applique chaque jour des règles de propreté, appelées <B accent="rouge">règles de biosécurité</B>, c'est-à-dire l'ensemble des gestes qui
        empêchent les microbes d'entrer dans le poulailler :
      </P>
      <div className="mt-3 grid shrink-0 grid-cols-3 gap-2.5">
        {RULES.map((r, i) => (
          <CheckCard
            key={r.t}
            accent={r.a}
            solid={i === 0 || i === 4}
            mark={i + 1}
            title={
              <span className="flex items-center gap-1.5">
                <r.icon size={13} strokeWidth={2.4} />
                {r.t}
              </span>
            }
          >
            {r.d}
          </CheckCard>
        ))}
      </div>

      <div className="mt-4 flex min-h-0 flex-1 gap-5">
        <div className="relative flex-1">
          <Photo name="footbath" className="absolute inset-0" rounded="rounded-[22px]" />
          <RotTag accent="vert" rotate={-5} className="left-[16px] top-[16px]">
            Pédiluve à l'entrée
          </RotTag>
        </div>
        <div className="flex w-[275px] shrink-0 flex-col rounded-[22px] bg-rouge p-4 text-white">
          <div className="flex items-center gap-2 text-[8.5px] font-bold uppercase tracking-[0.18em] text-white/80">
            <ShieldCheck size={13} /> Budget santé au démarrage
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <StatBox accent="bleu" label="Vaccins et suivi vétérinaire" value="100 000" size={20} />
            <StatBox accent="vert" label="Désinfection et nettoyage" value="30 000" size={20} />
          </div>
          <p className="mt-auto pt-3 text-[9.2px] leading-[1.5] text-white/90">
            Montants en FCFA. Un nettoyage complet avec désinfectant a lieu avant l'arrivée des poules, puis à intervalles réguliers. Ces budgets couvrent
            les besoins du démarrage.
          </p>
        </div>
      </div>
    </Page>
  )
}

export function Production() {
  return (
    <Page n={14} label="07 · Production" accent="bleu">
      <div className="flex shrink-0 gap-6">
        <div className="flex flex-1 flex-col">
          <SectionHead num="07" kicker="Rendement" title="La production" accent="bleu" />
          <p className="font-display text-[15px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
            Le <span className="text-bleu">taux de ponte</span> désigne la part des poules qui pondent un œuf chaque jour.
          </p>
          <P className="mt-2.5">
            Avec un taux de <N accent="bleu">85 %</N>, 85 poules sur 100 pondent chaque jour. Les calculs de la ferme sont les suivants :
          </P>
        </div>
        <div className="relative flex w-[220px] shrink-0 flex-col items-center overflow-hidden rounded-[22px] bg-bleu p-4 text-white">
          <Circle color={HEX.vert} size={70} className="-right-[22px] -top-[22px]" />
          <div className="relative text-[8.5px] font-bold uppercase tracking-[0.18em] text-white/80">Chaque jour, sur 100 poules</div>
          <div className="mt-3">
            <DotMatrix value={85} color="#fff" empty="rgba(255,255,255,0.25)" size={12.5} gap={4} />
          </div>
          <div className="mt-2.5 flex w-full items-center justify-between text-[9px] font-bold">
            <span>85 pondent</span>
            <span className="text-white/65">15 au repos</span>
          </div>
        </div>
      </div>

      <Table
        className="mt-4 shrink-0"
        accent="bleu"
        dense
        cols={[{ label: 'Calcul' }, { label: 'Résultat' }]}
        rows={[
          ['150 poules × 85 %', <b className="text-bleu">127,5 œufs par jour (128 œufs)</b>],
          ['127,5 œufs × 7 jours', '892,5 œufs par semaine, soit 29,75 plateaux'],
          ['127,5 œufs × 30 jours', <b className="text-ink">3 825 œufs par mois</b>],
          ['3 825 œufs ÷ 30 œufs par plateau', '127,5 plateaux par mois'],
          ['127,5 plateaux × 2 200 FCFA', <b className="text-vert">280 500 FCFA de recettes par mois</b>],
          ['3 825 œufs × 12 mois', <b className="text-rouge">45 900 œufs par année de production</b>],
        ]}
      />

      <div className="mt-4 grid shrink-0 grid-cols-4 gap-x-6 pl-4 pr-1">
        <SolidCard accent="bleu" badge="vert" icon={Egg} value="128">
          œufs par jour
        </SolidCard>
        <SolidCard accent="vert" badge="rouge" icon={CalendarDays} value="892,5">
          œufs par semaine
        </SolidCard>
        <SolidCard accent="rouge" badge="bleu" icon={Grid3x3} value="3 825">
          œufs par mois
        </SolidCard>
        <SolidCard accent="mist" badge="bleu" icon={Bird} value="45 900">
          œufs par année de production
        </SolidCard>
      </div>

      <div className="mt-5 flex min-h-0 flex-1 gap-5">
        <div className="relative w-[205px] shrink-0">
          <Circle color={HEX.vert} size={120} className="-left-[10px] -top-[10px]" />
          <Photo name="nest" className="absolute bottom-0 left-[10px] right-0 top-[10px]" pos="center 40%" rounded="rounded-[22px]" />
          <RotTag accent="rouge" rotate={-6} className="bottom-[24px] left-[22px]">
            Ponte au pondoir
          </RotTag>
        </div>
        <div className="flex flex-1 flex-col gap-4">
          <div className="rounded-[22px] bg-mist p-4">
            <div className="flex items-baseline justify-between">
              <div className="font-display text-[13px] font-extrabold">Montée de la ponte après l'arrivée des poules</div>
              <span className="text-[8.5px] font-semibold text-ink/55">mois 1 à 6</span>
            </div>
            <RampChart width={430} height={150} />
            <P className="mt-1 text-[9.6px]">
              Ces résultats sont ceux d'une ferme en pleine production, à partir du <B accent="bleu">quatrième mois</B> après l'arrivée des poules. Pendant
              les trois premiers mois, la ponte monte progressivement jusqu'à 85 % (voir le plan de trésorerie).
            </P>
          </div>
          <div className="relative min-h-[70px] flex-1">
            <Photo name="trays-grid" className="absolute inset-0" rounded="rounded-[22px]" />
            <RotTag accent="bleu" rotate={4} className="right-[16px] top-[14px]">
              127,5 plateaux par mois
            </RotTag>
          </div>
        </div>
      </div>
    </Page>
  )
}

const DAY = [
  { h: '6 h 30', t: "Distribution de l'aliment, remplissage des abreuvoirs, contrôle de l'état des poules", a: 'rouge' as Accent },
  { h: '8 h 00', t: 'Première collecte des œufs (environ 43 œufs)', a: 'vert' as Accent },
  { h: '12 h 00', t: 'Deuxième collecte (environ 43 œufs)', a: 'bleu' as Accent },
  { h: '15 h 30', t: 'Troisième collecte (environ 43 œufs) et nettoyage des abreuvoirs', a: 'vert' as Accent },
  { h: '16 h 30', t: 'Tri, comptage et rangement des œufs en plateaux de 30', a: 'rouge' as Accent },
  { h: '17 h 30', t: 'Remplissage du registre, fermeture du poulailler', a: 'bleu' as Accent },
]

export function Logistics() {
  return (
    <Page n={15} label="08 · Logistique" accent="vert" deco={<Ribbon variant="arch" color={HEX.vert} width={170} className="-right-[4mm] top-[2mm]" />}>
      <SectionHead num="08" kicker="Une journée type" title={<>Du poulailler au client :<br />la logistique d'une journée</>} accent="vert" compact />
      <div className="flex shrink-0 items-center gap-7">
        <P className="flex-1">
          Les œufs sont fragiles et se vendent mieux lorsqu'ils sont frais. La ferme organise donc chaque journée de la même façon, afin que les œufs passent
          du nid à la livraison en <B accent="vert">moins de 24 heures</B>.
        </P>
        <div className="w-[190px] shrink-0 pr-4">
          <SolidCard accent="vert" badge="rouge" icon={Clock} value="< 24 h" side="right">
            du nid à la livraison
          </SolidCard>
        </div>
      </div>

      <div className="mt-2 shrink-0">
        <DayArc width={688} />
      </div>
      <div className="grid shrink-0 grid-cols-6 gap-2">
        {DAY.map((d, i) => (
          <CheckCard key={d.h} accent={d.a} solid={i === 0 || i === 5} mark={i + 1} title={d.h}>
            {d.t}
          </CheckCard>
        ))}
      </div>

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-3">
        <div className="relative">
          <Photo name="sorting" className="absolute inset-0" rounded="rounded-[22px]" />
          <RotTag accent="vert" rotate={-5} className="left-[14px] top-[14px]">
            Tri et comptage
          </RotTag>
        </div>
        <div className="relative">
          <Photo name="delivery" className="absolute inset-0" rounded="rounded-[22px]" />
          <RotTag accent="rouge" rotate={5} className="right-[14px] top-[16px]">
            Livraison tôt le matin
          </RotTag>
        </div>
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-2 gap-5">
        <div>
          <H3 accent="vert">Tri, stockage et livraison</H3>
          <P className="mt-1.5 text-[10px]">
            Les œufs cassés ou souillés sont mis de côté pour la consommation de la famille du promoteur ; seuls les œufs propres et intacts sont vendus. Les
            plateaux sont rangés dans une pièce fraîche et ombragée, à l'abri du soleil et de la poussière. Les livraisons de boutiques, de restaurants et de
            boulangeries se font tôt le matin ou en fin de journée, quand il fait moins chaud, avec des plateaux calés dans des caisses.
          </P>
        </div>
        <div className="rounded-[20px] bg-mist p-3.5">
          <H3 accent="bleu">Le registre journalier</H3>
          <P className="mt-1.5 text-[9.8px]">
            C'est le carnet où le promoteur note chaque jour les chiffres de la ferme. Ces notes lui permettent de calculer son bénéfice chaque mois et de
            repérer immédiatement un problème.
          </P>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['Poules vivantes', 'Œufs ramassés', 'Œufs écartés', 'Aliment utilisé', 'Plateaux vendus'].map((t, i) => (
              <Pill key={t} accent={(['bleu', 'vert', 'rouge', 'bleu', 'vert'] as Accent[])[i]} solid={i === 0}>
                <ClipboardList size={10} className="mr-1" />
                {t}
              </Pill>
            ))}
          </div>
        </div>
      </div>
    </Page>
  )
}

const PLAN = [
  { p: 'Mois 1', from: 0, to: 1, t: 'Choix du fournisseur de poulettes, commande des matériaux, début de la construction, recherche des premiers clients', a: 'rouge' as Accent },
  { p: 'Mois 2', from: 1, to: 2, t: 'Fin de la construction, installation du réservoir, des mangeoires, des abreuvoirs et des pondoirs, désinfection du bâtiment', a: 'bleu' as Accent },
  { p: 'Mois 3', from: 2, to: 3, t: 'Arrivée des 150 poulettes, début de la vaccination, premiers œufs', a: 'vert' as Accent },
  { p: 'Mois 4 à 6', from: 3, to: 6, t: "Montée de la ponte jusqu'à 85 %, début des livraisons régulières", a: 'rouge' as Accent },
  { p: 'À partir du mois 7', from: 6, to: 7, t: "Production stable, vente de 30 plateaux par semaine, préparation de l'agrandissement", a: 'bleu' as Accent },
]

export function Organisation() {
  return (
    <Page n={16} label="09 · Organisation" accent="rouge">
      <SectionHead
        num="09"
        kicker="Équipe et planning"
        title={<>L'organisation<br />et le calendrier</>}
        accent="rouge"
        aside={
          <P className="w-[270px] pb-1">
            Trois personnes font tourner la ferme : le <B accent="rouge">promoteur-gérant</B>, un <B accent="vert">aide d'élevage</B> et un{' '}
            <B accent="bleu">vétérinaire</B> qui intervient sur rendez-vous.
          </P>
        }
      />
      <div className="flex h-[265px] shrink-0 gap-4">
        <div className="relative flex-1">
          <Circle color={HEX.rouge} size={130} className="-right-[10px] -top-[10px]" />
          <Photo name="meeting" className="absolute bottom-0 left-0 right-[12px] top-[12px]" pos="center 30%" rounded="rounded-[22px]" />
          <RotTag accent="bleu" rotate={-5} className="bottom-[18px] left-[16px]">
            Une équipe de trois
          </RotTag>
        </div>
        <PhotoTile name="assistant" className="w-[190px] shrink-0" accent="vert" title="Aide d'élevage" sub="Collecte et tri des œufs" pos="center 25%" />
      </div>

      <div className="mt-5 grid shrink-0 grid-cols-3 gap-x-7 pl-4 pr-1">
        <SolidCard accent="rouge" badge="bleu" icon={Briefcase} title="Promoteur-gérant">
          Dirige la ferme, achète l'aliment, vend les œufs, tient les comptes
        </SolidCard>
        <SolidCard accent="vert" badge="rouge" icon={Bird} title="Aide d'élevage">
          Nourrit les poules, collecte et trie les œufs, nettoie le poulailler
        </SolidCard>
        <SolidCard accent="bleu" badge="vert" icon={Stethoscope} title="Vétérinaire">
          Intervient sur rendez-vous : vaccine, contrôle la santé du lot, conseille
        </SolidCard>
      </div>

      <H3 accent="rouge" className="mt-6 shrink-0">
        Le calendrier de lancement
      </H3>
      <div className="mt-3 flex min-h-0 flex-1 flex-col rounded-[22px] bg-mist p-4">
        <div className="flex items-center pb-2 text-[8.5px] font-bold uppercase tracking-[0.12em] text-ink/50">
          <div className="w-[320px] shrink-0 pl-10">Période et activités</div>
          <div className="grid flex-1 grid-cols-7 text-center">
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7 +'].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-between">
          {PLAN.map((r, i) => (
            <div key={r.p} className="flex items-center rounded-[14px] bg-white py-2 pl-2">
              <div className="flex w-[318px] shrink-0 items-center gap-2.5 pr-3">
                <NumBadge n={String(i + 1).padStart(2, '0')} accent={r.a} size={26} />
                <div>
                  <div className={`text-[10.5px] font-extrabold ${A[r.a].text}`}>{r.p}</div>
                  <div className="mt-0.5 text-[8.8px] leading-[1.38] text-ink/75">{r.t}</div>
                </div>
              </div>
              <div className="relative mr-2 grid h-[26px] flex-1 grid-cols-7">
                {Array.from({ length: 7 }, (_, k) => (
                  <span key={k} className="border-l border-dashed border-ink/10" />
                ))}
                <div
                  className={`absolute inset-y-0 flex items-center justify-end rounded-full px-2 text-[9px] font-bold text-white ${A[r.a].bg}`}
                  style={{ left: `${(r.from / 7) * 100}%`, width: `${((r.to - r.from) / 7) * 100}%` }}
                >
                  {r.to === 7 ? '→' : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}

export const GROUPS = [
  { k: 'eq', l: 'Équipements durables (poulailler, matériel, eau)', v: 760000, p: '30,4 %', c: HEX.bleu, a: 'bleu' as Accent, icon: House },
  { k: 'po', l: 'Poules et transport', v: 620000, p: '24,8 %', c: HEX.rouge, a: 'rouge' as Accent, icon: Bird },
  { k: 'de', l: "Démarrage de l'exploitation (aliment, vaccins, hygiène, plateaux)", v: 420000, p: '16,8 %', c: HEX.vert, a: 'vert' as Accent, icon: Wheat },
  { k: 're', l: 'Réserves de sécurité (fonds de roulement et imprévus)', v: 700000, p: '28,0 %', c: HEX.ink, a: 'ink' as Accent, icon: PiggyBank },
]

const LINES = [
  { l: 'Construction du poulailler de 35 m²', v: 500000, p: '20,0 %', g: 'eq' },
  { l: "Achat de 150 poulettes (3 800 FCFA l'unité)", v: 570000, p: '22,8 %', g: 'po' },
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

export function Investment() {
  return (
    <Page n={17} label="10 · Investissement" accent="bleu" deco={<Ribbon variant="swoosh" color={HEX.vert} width={420} className="-right-[34mm] top-[44mm]" />}>
      <SectionHead
        num="10"
        kicker="Budget de départ"
        title={<>L'investissement<br />de départ</>}
        accent="bleu"
        aside={
          <P className="w-[280px] pb-1">
            L'investissement total est de <N accent="bleu">2 500 000 FCFA</N>. Le terrain est déjà disponible : cette somme est{' '}
            <B>entièrement consacrée à la construction et à l'exploitation</B>.
          </P>
        }
      />
      <div className="relative flex h-[330px] shrink-0 gap-7">
        <div className="flex w-[52%] flex-col rounded-[22px] bg-bleu p-5 text-white">
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/75">Investissement total</div>
          <div className="tnum mt-2 whitespace-nowrap font-display text-[40px] font-extrabold leading-none tracking-[-0.04em]">
            2 500 000 <span className="text-[14px] tracking-normal">FCFA</span>
          </div>
          <div className="mt-1.5 text-[9.4px] text-white/80">dont 0 FCFA pour le terrain, déjà disponible</div>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <StatBox accent="vert" label="Équipements, poules et démarrage" value="1 800 000" size={19} />
            <StatBox accent="rouge" label="Réserves de sécurité" value="700 000" size={19} />
          </div>
        </div>
        <Binder rings={8} style={{ left: 'calc(52% + 14px)', top: 0, bottom: 0, transform: 'translateX(-50%)' }} />
        <div className="relative flex-1">
          <Photo name="construction" className="absolute inset-0" rounded="rounded-[22px]" />
          <RotTag accent="rouge" rotate={-6} className="right-[16px] top-[18px]">
            Construction : 20 %
          </RotTag>
        </div>
      </div>
      <Table
        className="mt-6 shrink-0"
        accent="bleu"
        cols={[{ label: 'Désignation' }, { label: 'Montant (FCFA)', align: 'right' }, { label: 'Part du budget', align: 'right' }, { label: '', className: 'w-[150px]' }]}
        rows={LINES.map((r) => [
          <span className="flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full" style={{ background: groupColor(r.g) }} />
            {r.l}
          </span>,
          <b className="text-ink">{fcfa(r.v)}</b>,
          r.p,
          <div className="mt-[3px] h-[9px] w-full rounded-full bg-white">
            <div className="h-full rounded-full" style={{ width: `${(r.v / 570000) * 100}%`, background: groupColor(r.g) }} />
          </div>,
        ])}
        foot={['TOTAL', '2 500 000', '100 %', '']}
      />
    </Page>
  )
}

export function InvestmentSplit() {
  return (
    <Page n={18} label="10 · Investissement" accent="bleu">
      <ContHead num="10" kicker="Répartition" title="Comment se répartit le budget" accent="bleu" />
      <div className="flex shrink-0 gap-5">
        <div className="flex w-[230px] shrink-0 items-center justify-center rounded-[22px] bg-mist p-4">
          <Donut data={GROUPS.map((g) => ({ label: g.l, value: g.v, color: g.c }))} size={190} stroke={34}>
            <div>
              <div className="tnum font-display text-[30px] font-extrabold leading-none tracking-[-0.04em]">2,5 M</div>
              <div className="text-[9px] font-semibold text-ink/60">FCFA investis</div>
            </div>
          </Donut>
        </div>
        <div className="flex flex-1 flex-col gap-2">
          {GROUPS.map((g) => (
            <TintRow
              key={g.k}
              icon={g.icon}
              accent={g.a}
              size={36}
              title={<span className="text-[11px]">{g.l}</span>}
              aside={
                <div className="w-[78px] shrink-0 text-right">
                  <div className="tnum font-display text-[16px] font-extrabold leading-none" style={{ color: g.c }}>
                    {g.p}
                  </div>
                  <div className="tnum mt-0.5 text-[8.5px] text-ink/60">{fcfa(g.v)}</div>
                </div>
              }
            />
          ))}
          <div className="flex items-center justify-between rounded-[14px] bg-ink px-4 py-2.5 text-white">
            <span className="text-[10px] font-bold uppercase tracking-[0.12em]">Total</span>
            <span className="tnum font-display text-[15px] font-extrabold">2 500 000 FCFA · 100 %</span>
          </div>
        </div>
      </div>

      <div className="mt-5 shrink-0">
        <div className="mb-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-ink/55">Les 11 postes du budget, à l'échelle</div>
        <StackBar height={30} data={LINES.map((l) => ({ label: l.l, value: l.v, color: groupColor(l.g) }))} />
      </div>

      <div className="mt-6 flex min-h-0 flex-1 gap-6">
        <div className="relative flex-1">
          <Photo name="equipment" className="absolute inset-0" rounded="rounded-[22px]" />
          <RotTag accent="vert" rotate={-5} className="left-[16px] top-[16px]">
            Matériel neuf
          </RotTag>
          <RotTag accent="bleu" rotate={5} className="bottom-[22px] right-[18px]">
            Mangeoires, abreuvoirs, pondoirs
          </RotTag>
        </div>
        <div className="flex w-[270px] shrink-0 flex-col gap-4 pr-3">
          <SolidCard accent="rouge" badge="vert" icon={ShieldCheck} title="Réserve de sécurité" value="28 %" side="right">
            Plus du quart du budget : une base financière solide pour traverser les premiers mois.
          </SolidCard>
          <div className="flex-1 rounded-[20px] bg-mist p-4">
            <P className="text-[9.8px]">
              Le <B accent="bleu">fonds de roulement</B> est la somme mise de côté pour payer les dépenses courantes (aliment, salaire, soins) pendant que la
              ferme attend ses premières ventes.
            </P>
            <P className="mt-2.5 text-[9.8px]">
              La ligne <B accent="rouge">« Imprévus »</B> protège le projet contre une dépense inattendue, par exemple une réparation ou une hausse de prix.
            </P>
          </div>
        </div>
      </div>
    </Page>
  )
}
