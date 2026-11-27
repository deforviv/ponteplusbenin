import {
  Bird,
  Briefcase,
  ClipboardList,
  Clock,
  Droplets,
  Footprints,
  Layers,
  NotebookPen,
  Rat,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Users,
  Wheat,
} from 'lucide-react'
import { DotMatrix, Donut, RampChart, StackBar } from './charts'
import { DayArc, Tank } from './illustrations'
import { A, B, ContHead, H3, HEX, IconChip, N, P, Page, Photo, Pill, SectionHead, Stat, Table, fcfa, type Accent } from './ui'

export function Hens() {
  return (
    <Page n={11} label="05 · Poules, aliment et eau" accent="vert">
      <SectionHead num="05" kicker="Chapitre 05 · Élevage" title="Les poules, l'aliment et l'eau" accent="vert" />
      <div className="flex shrink-0 gap-5">
        <Photo name="pullet" className="h-[330px] w-[225px] shrink-0" caption="Une poulette, proche de l'âge de la ponte" accent="vert" pos="center 40%" />
        <div className="flex flex-1 flex-col">
          <H3 accent="vert">Les poules</H3>
          <P className="mt-2">
            La ferme achète <N accent="vert">150 poulettes</N>. Une <B>poulette</B> est une jeune poule, proche de l'âge de la ponte, qui n'a pas
            encore pondu. Elles proviennent d'un éleveur reconnu et arrivent avec leur carnet de vaccination, après un transport en caisses ventilées,
            tôt le matin, pour qu'elles évitent la chaleur. Le prix d'achat est de <N>3 800 FCFA par poulette</N> (570 000 FCFA ÷ 150), auquel
            s'ajoutent <N>50 000 FCFA</N> de transport.
          </P>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Pill accent="vert">Éleveur reconnu</Pill>
            <Pill accent="bleu">Carnet de vaccination</Pill>
            <Pill accent="rouge">Caisses ventilées</Pill>
            <Pill accent="vert">Transport tôt le matin</Pill>
          </div>
          <div className="mt-auto grid grid-cols-3 gap-2">
            <Stat value="150" label="poulettes achetées" accent="vert" />
            <Stat value="3 800" unit="FCFA" label="prix d'une poulette" accent="bleu" variant="soft" />
            <Stat value="570 000" unit="FCFA" label="pour le lot, + 50 000 FCFA de transport" accent="rouge" variant="soft" />
          </div>
        </div>
      </div>

      <div className="mt-5 flex min-h-0 flex-1 gap-5">
        <div className="flex w-[225px] shrink-0 flex-col gap-3">
          <Photo name="feed" className="flex-1" caption="La provende : maïs, soja, son, minéraux" accent="vert" />
          <div className="grid grid-cols-2 gap-1.5">
            {[
              ['Maïs', 'rouge'],
              ['Soja', 'vert'],
              ['Son', 'bleu'],
              ['Minéraux', 'ink'],
            ].map(([t, a]) => (
              <span key={t} className={`rounded-[8px] px-2 py-1.5 text-center text-[9px] font-bold ${A[a as Accent].soft} ${A[a as Accent].text}`}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col">
          <H3 accent="vert">L'aliment</H3>
          <P className="mt-2">
            Les poules reçoivent de la <B accent="vert">provende</B>, nom local de l'aliment complet pour volailles, fabriqué à partir de maïs, de soja,
            de son et de compléments minéraux. Une poule pondeuse consomme en moyenne <N>110 g de provende par jour</N>. Les besoins de la ferme se
            calculent ainsi :
          </P>
          <div className="mt-3 flex flex-col gap-1.5">
            {[
              { c: '150 poules × 110 g par jour', r: '16,5 kg', u: 'par jour', a: 'rouge' as Accent },
              { c: '16,5 kg × 30 jours', r: '495 kg', u: 'par mois', a: 'vert' as Accent },
              { c: '495 kg ÷ sacs de 50 kg', r: '10 sacs', u: 'par mois', a: 'bleu' as Accent },
              { c: '10 sacs × 13 000 FCFA (prix retenu par sac)', r: '130 000 FCFA', u: 'par mois', a: 'ink' as Accent },
            ].map((s, i) => (
              <div key={s.c} className="flex items-stretch overflow-hidden rounded-[10px] bg-paper">
                <span className={`grid w-[28px] shrink-0 place-items-center font-display text-[12px] font-extrabold text-white ${A[s.a].bg}`}>{i + 1}</span>
                <span className="flex flex-1 items-center px-3 py-2 text-[9.8px] font-medium text-ink/80">{s.c}</span>
                <span className="flex w-[160px] shrink-0 items-baseline justify-end gap-1 whitespace-nowrap bg-white px-3 py-2">
                  <span className={`tnum font-display text-[15px] font-extrabold ${A[s.a].text}`}>{s.r}</span>
                  <span className="text-[8.5px] text-ink/55">{s.u}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center gap-3 rounded-[12px] bg-vert px-4 py-3 text-white">
            <IconChip icon={Wheat} accent="ink" size={30} />
            <div className="text-[9.8px] font-medium leading-snug">
              Budget aliment : <span className="font-display text-[15px] font-extrabold">130 000 FCFA par mois</span>, le premier poste de dépense de la
              ferme.
            </div>
          </div>
        </div>
      </div>
    </Page>
  )
}

export function FeedWater() {
  return (
    <Page n={12} label="05 · Poules, aliment et eau" accent="vert">
      <ContHead num="05" kicker="Chapitre 05 · suite" title="Un stock sûr et une eau toujours propre" accent="vert" />
      <div className="flex shrink-0 gap-5">
        <div className="flex flex-1 flex-col">
          <H3 accent="vert">Le stock d'aliment</H3>
          <P className="mt-2">
            Le promoteur commande <N accent="vert">10 sacs par mois</N> chez un fournisseur régulier de Parakou et conserve en permanence{' '}
            <N accent="rouge">5 sacs de réserve</N>, ce qui représente deux semaines d'avance. Les sacs sont rangés sur des palettes en bois, dans un
            petit magasin sec et fermé, et les plus anciens sont utilisés en premier. Cette organisation garantit que les poules ne manquent jamais de
            nourriture.
          </P>
          <div className="mt-4 rounded-[14px] bg-paper p-4">
            <div className="flex items-center justify-between text-[8.5px] font-bold uppercase tracking-[0.18em]">
              <span className="text-vert">Commande mensuelle · 10 sacs</span>
              <span className="text-rouge">Réserve · 5 sacs</span>
            </div>
            <div className="mt-2.5 flex gap-1.5">
              {Array.from({ length: 15 }, (_, i) => (
                <div key={i} className={`flex h-[44px] flex-1 flex-col items-center justify-end rounded-[6px_6px_4px_4px] pb-1 ${i < 10 ? 'bg-vert' : 'bg-rouge'}`}>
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
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {['Palettes en bois', 'Magasin sec et fermé', 'Les plus anciens en premier'].map((t, i) => (
              <span key={t} className={`rounded-[8px] px-2 py-1.5 text-center text-[8.6px] font-bold ${[A.vert, A.bleu, A.rouge][i].soft} ${[A.vert, A.bleu, A.rouge][i].text}`}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <Photo name="hen-portrait" className="h-[330px] w-[230px] shrink-0" caption="Une pondeuse en pleine santé" accent="rouge" pos="center 30%" />
      </div>

      <div className="mt-5 shrink-0">
        <H3 accent="bleu">L'eau</H3>
        <P className="mt-2">
          Une poule boit entre <N>250 et 300 ml par jour</N>, ce qui donne entre <N accent="bleu">37,5 et 45 litres</N> pour tout le lot. Le réservoir
          de 500 litres, installé à l'ombre sur un support surélevé, couvre donc <B accent="bleu">plus de 11 jours</B> de consommation. Il est rempli une
          fois par semaine et les abreuvoirs sont nettoyés chaque jour, car une eau propre et fraîche est indispensable à une bonne ponte, surtout
          pendant la saison chaude.
        </P>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 gap-4">
        <Photo name="water" className="flex-1" caption="Abreuvoir propre et réservoir surélevé à l'ombre" accent="bleu" />
        <div className="flex w-[250px] shrink-0 flex-col rounded-[16px] bg-bleu-soft p-4">
          <div className="flex items-center gap-3">
            <Tank width={96} />
            <div>
              <div className="tnum font-display text-[38px] font-extrabold leading-none text-bleu">11+</div>
              <div className="text-[9px] font-semibold leading-tight text-ink/70">jours d'autonomie en eau</div>
            </div>
          </div>
          <div className="mt-3 flex gap-[3px]">
            {Array.from({ length: 11 }, (_, i) => (
              <span key={i} className="flex flex-1 justify-center rounded-[4px] bg-bleu py-1 text-white">
                <Droplets size={10} />
              </span>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-1.5 pt-3">
            {[
              ['250–300 ml', 'par poule et par jour'],
              ['37,5–45 L', 'par jour pour le lot'],
              ['1 fois', 'par semaine : remplissage'],
              ['Chaque jour', 'nettoyage des abreuvoirs'],
            ].map(([v, l]) => (
              <div key={v} className="flex items-baseline justify-between border-b border-bleu/15 pb-1">
                <span className="tnum font-display text-[12.5px] font-extrabold text-bleu">{v}</span>
                <span className="text-[8.8px] text-ink/70">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  )
}

const RULES: { icon: typeof Bird; t: string; d: string; a: Accent }[] = [
  { icon: Footprints, t: 'Pédiluve à l\'entrée', d: 'Bac peu profond rempli de désinfectant, il nettoie les chaussures avant chaque entrée.', a: 'rouge' },
  { icon: Users, t: 'Accès limité', d: "Seuls le promoteur et l'aide d'élevage pénètrent dans le bâtiment.", a: 'vert' },
  { icon: Layers, t: 'Litière sèche', d: 'La litière humide est retirée tout de suite et remplacée par de la litière sèche.', a: 'bleu' },
  { icon: Stethoscope, t: 'Isolement', d: 'Une poule qui paraît fatiguée est placée à part, dans une petite cage, et observée par le vétérinaire.', a: 'rouge' },
  { icon: NotebookPen, t: 'Cahier de santé', d: 'Il consigne chaque vaccin, chaque soin et chaque observation.', a: 'vert' },
  { icon: Rat, t: 'Rongeurs éloignés', d: 'Grâce aux sacs sur palettes et aux fermetures soignées.', a: 'bleu' },
]

export function Health() {
  return (
    <Page n={13} label="06 · Santé et hygiène" accent="rouge">
      <SectionHead num="06" kicker="Chapitre 06 · Prévention" title="La santé des poules et l'hygiène" accent="rouge" />
      <div className="flex shrink-0 gap-5">
        <Photo name="vet" className="h-[290px] w-[210px] shrink-0" caption="Vaccination par le vétérinaire" accent="bleu" pos="center 30%" />
        <div className="flex flex-1 flex-col">
          <p className="font-display text-[16px] font-bold leading-[1.28] tracking-[-0.01em] text-ink">
            La ferme protège ses poules par la prévention : <span className="text-rouge">mieux vaut empêcher les maladies que les soigner.</span>
          </p>
          <P className="mt-2.5">
            Un vétérinaire établit le calendrier de vaccination dès l'arrivée du lot, en fonction de l'âge des poules et des vaccins déjà reçus. Il
            vaccine notamment contre la maladie de Newcastle et la maladie de Gumboro, deux maladies fréquentes chez les volailles qui se transmettent
            très vite d'une poule à l'autre ; le vaccin les protège efficacement.
          </P>
          <div className="mt-auto grid grid-cols-2 gap-2">
            {[
              { t: 'Maladie de Newcastle', a: 'rouge' as const },
              { t: 'Maladie de Gumboro', a: 'bleu' as const },
            ].map((v) => (
              <div key={v.t} className={`flex items-center gap-2.5 rounded-[12px] p-3 ${A[v.a].soft}`}>
                <IconChip icon={Syringe} accent={v.a} size={30} />
                <div>
                  <div className={`text-[8px] font-bold uppercase tracking-[0.16em] ${A[v.a].text}`}>Vaccin</div>
                  <div className="text-[10.5px] font-bold text-ink">{v.t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex shrink-0 items-end justify-between gap-4">
        <div>
          <H3 accent="rouge">Les règles de biosécurité</H3>
          <P className="mt-1.5">
            La ferme applique chaque jour des règles de propreté, appelées <B accent="rouge">règles de biosécurité</B>, c'est-à-dire l'ensemble des
            gestes qui empêchent les microbes d'entrer dans le poulailler :
          </P>
        </div>
      </div>
      <div className="mt-3 grid shrink-0 grid-cols-3 gap-2.5">
        {RULES.map((r) => (
          <div key={r.t} className="flex flex-col rounded-[12px] border border-ink/10 bg-white p-3">
            <div className="flex items-center gap-2">
              <IconChip icon={r.icon} accent={r.a} size={26} />
              <span className="font-display text-[12px] font-bold text-ink">{r.t}</span>
            </div>
            <div className="mt-1.5 text-[9.2px] leading-[1.45] text-ink/75">{r.d}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex min-h-0 flex-1 gap-4">
        <Photo name="footbath" className="flex-1" caption="Le pédiluve : un passage obligé avant chaque entrée" accent="bleu" />
        <div className="flex w-[255px] shrink-0 flex-col rounded-[16px] bg-ink p-4 text-white">
          <div className="flex items-center gap-2 text-[8.5px] font-bold uppercase tracking-[0.18em] text-white/70">
            <ShieldCheck size={13} /> Budget santé au démarrage
          </div>
          <div className="mt-3 flex flex-col gap-3">
            {[
              { l: 'Vaccins et suivi vétérinaire', v: 100000, c: HEX.rouge },
              { l: 'Désinfection et nettoyage', v: 30000, c: HEX.vert },
            ].map((b) => (
              <div key={b.l}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[9px] text-white/80">{b.l}</span>
                  <span className="tnum font-display text-[14px] font-extrabold">{fcfa(b.v)}</span>
                </div>
                <div className="mt-1 h-[10px] rounded-full bg-white/10">
                  <div className="h-full rounded-full" style={{ width: `${(b.v / 100000) * 100}%`, background: b.c }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-auto pt-3 text-[9.2px] leading-[1.5] text-white/80">
            Un nettoyage complet avec désinfectant a lieu avant l'arrivée des poules, puis à intervalles réguliers. Ces{' '}
            <span className="font-bold text-white">130 000 FCFA</span> couvrent les besoins du démarrage.
          </p>
        </div>
      </div>
    </Page>
  )
}

export function Production() {
  return (
    <Page n={14} label="07 · Production" accent="bleu">
      <SectionHead num="07" kicker="Chapitre 07 · Rendement" title="La production" accent="bleu" />
      <div className="flex shrink-0 gap-5">
        <div className="flex flex-1 flex-col">
          <p className="font-display text-[16px] font-bold leading-[1.28] tracking-[-0.01em] text-ink">
            Le <span className="text-bleu">taux de ponte</span> désigne la part des poules qui pondent un œuf chaque jour.
          </p>
          <P className="mt-2.5">
            Avec un taux de <N accent="bleu">85 %</N>, 85 poules sur 100 pondent chaque jour. Les calculs de la ferme sont les suivants :
          </P>
          <Table
            className="mt-3"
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
        </div>
        <div className="flex w-[205px] shrink-0 flex-col items-center rounded-[16px] bg-bleu-soft p-4">
          <div className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-bleu">Chaque jour, sur 100 poules</div>
          <div className="mt-3">
            <DotMatrix value={85} size={13} gap={4} />
          </div>
          <div className="mt-3 flex w-full items-center justify-between text-[9px] font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2 rounded-full bg-bleu" />
              85 pondent
            </span>
            <span className="flex items-center gap-1.5 text-ink/60">
              <span className="h-2.5 w-2 rounded-full bg-[#E9E6DF]" />
              15 au repos
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid shrink-0 grid-cols-4 gap-2">
        <Stat value="128" label="œufs par jour" accent="bleu" />
        <Stat value="892,5" label="œufs par semaine" accent="vert" />
        <Stat value="3 825" label="œufs par mois" accent="rouge" />
        <Stat value="45 900" label="œufs par année de production" accent="ink" />
      </div>

      <div className="mt-5 flex min-h-0 flex-1 gap-4">
        <Photo name="nest" className="w-[200px] shrink-0" caption="Ponte au pondoir, sur la paille" accent="rouge" pos="center 40%" />
        <div className="flex flex-1 flex-col gap-4">
          <div className="rounded-[16px] bg-paper p-4">
            <div className="flex items-baseline justify-between">
              <div className="font-display text-[13px] font-bold">Montée de la ponte après l'arrivée des poules</div>
              <span className="text-[8.5px] font-semibold text-ink/55">taux de ponte, mois 1 à 6</span>
            </div>
            <RampChart width={430} height={160} />
            <P className="mt-1 text-[9.6px]">
              Ces résultats sont ceux d'une ferme en pleine production, à partir du <B accent="bleu">quatrième mois</B> après l'arrivée des poules.
              Pendant les trois premiers mois, la ponte monte progressivement jusqu'à 85 % (voir le plan de trésorerie).
            </P>
          </div>
          <Photo name="trays-grid" className="min-h-[80px] flex-1" caption="127,5 plateaux de 30 œufs chaque mois" accent="bleu" />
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
    <Page n={15} label="08 · Logistique" accent="vert">
      <SectionHead num="08" kicker="Chapitre 08 · Une journée type" title={<>Du poulailler au client :<br />la logistique d'une journée</>} accent="vert" compact />
      <div className="flex shrink-0 items-center gap-5">
        <P className="flex-1">
          Les œufs sont fragiles et se vendent mieux lorsqu'ils sont frais. La ferme organise donc chaque journée de la même façon, afin que les œufs
          passent du nid à la livraison en <B accent="vert">moins de 24 heures</B>.
        </P>
        <div className="flex shrink-0 items-center gap-3 rounded-[14px] bg-vert px-4 py-2.5 text-white">
          <Clock size={24} />
          <div>
            <div className="font-display text-[24px] font-extrabold leading-none">&lt; 24 h</div>
            <div className="text-[8.5px] font-semibold text-white/85">du nid à la livraison</div>
          </div>
        </div>
      </div>

      <div className="mt-3 shrink-0">
        <DayArc width={688} />
      </div>
      <div className="grid shrink-0 grid-cols-6 gap-2">
        {DAY.map((d, i) => (
          <div key={d.h} className={`rounded-[12px] p-2.5 ${A[d.a].soft}`}>
            <div className="flex items-center justify-between">
              <span className={`tnum font-display text-[12px] font-extrabold ${A[d.a].text}`}>{d.h}</span>
              <span className={`grid size-[17px] place-items-center rounded-full text-[8.5px] font-extrabold text-white ${A[d.a].bg}`}>{i + 1}</span>
            </div>
            <div className="mt-1.5 text-[8.6px] font-medium leading-[1.38] text-ink/85">{d.t}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-3">
        <Photo name="sorting" caption="Tri : seuls les œufs propres et intacts sont vendus" accent="vert" />
        <Photo name="delivery" caption="Livraison tôt le matin, plateaux calés dans des caisses" accent="rouge" />
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-2 gap-5">
        <div>
          <H3 accent="vert">Tri, stockage et livraison</H3>
          <P className="mt-1.5 text-[10px]">
            Les œufs cassés ou souillés sont mis de côté pour la consommation de la famille du promoteur ; seuls les œufs propres et intacts sont
            vendus. Les plateaux sont rangés dans une pièce fraîche et ombragée, à l'abri du soleil et de la poussière. Les livraisons de boutiques, de
            restaurants et de boulangeries se font tôt le matin ou en fin de journée, quand il fait moins chaud, avec des plateaux calés dans des
            caisses.
          </P>
        </div>
        <div className="flex flex-col">
          <H3 accent="bleu">Le registre journalier</H3>
          <P className="mt-1.5 text-[10px]">
            C'est le carnet où le promoteur note chaque jour les chiffres clés de la ferme. Ces notes lui permettent de calculer son bénéfice chaque
            mois et de repérer immédiatement un problème.
          </P>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['Poules vivantes', 'Œufs ramassés', 'Œufs écartés', 'Aliment utilisé', 'Plateaux vendus'].map((t, i) => (
              <Pill key={t} accent={(['bleu', 'vert', 'rouge', 'bleu', 'vert'] as Accent[])[i]}>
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
      <SectionHead num="09" kicker="Chapitre 09 · Équipe et planning" title="L'organisation et le calendrier" accent="rouge" />
      <div className="flex h-[255px] shrink-0 gap-3">
        <Photo name="meeting" className="flex-1" caption="Promoteur, aide d'élevage et vétérinaire : une équipe de trois" accent="rouge" pos="center 30%" />
        <Photo name="assistant" className="w-[190px] shrink-0" caption="L'aide d'élevage à la collecte" accent="vert" pos="center 25%" />
      </div>

      <div className="mt-4 grid shrink-0 grid-cols-3 gap-2.5">
        {[
          { icon: Briefcase, p: 'Promoteur-gérant', m: 'Dirige la ferme, achète l\'aliment, vend les œufs, tient les comptes', a: 'rouge' as Accent },
          { icon: Bird, p: "Aide d'élevage", m: 'Nourrit les poules, collecte et trie les œufs, nettoie le poulailler', a: 'vert' as Accent },
          { icon: Stethoscope, p: 'Vétérinaire', m: 'Intervient sur rendez-vous : vaccine, contrôle la santé du lot, conseille', a: 'bleu' as Accent },
        ].map((r) => (
          <div key={r.p} className={`rounded-[14px] p-3.5 ${A[r.a].soft}`}>
            <div className="flex items-center gap-2">
              <IconChip icon={r.icon} accent={r.a} size={28} />
              <span className={`font-display text-[13px] font-bold ${A[r.a].text}`}>{r.p}</span>
            </div>
            <div className="mt-2 text-[9.4px] leading-[1.45] text-ink/80">{r.m}</div>
          </div>
        ))}
      </div>

      <H3 accent="rouge" className="mt-5 shrink-0">
        Le calendrier de lancement
      </H3>
      <div className="mt-3 flex min-h-0 flex-1 flex-col rounded-[16px] bg-paper p-4">
        <div className="flex items-center pb-2 text-[8.5px] font-bold uppercase tracking-[0.12em] text-ink/50">
          <div className="w-[300px] shrink-0">Période et activités</div>
          <div className="grid flex-1 grid-cols-7 text-center">
            {['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7 +'].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-between">
          {PLAN.map((r) => (
            <div key={r.p} className="flex items-center border-t border-ink/[0.08] py-2">
              <div className="w-[300px] shrink-0 pr-4">
                <div className={`text-[10.5px] font-extrabold ${A[r.a].text}`}>{r.p}</div>
                <div className="mt-0.5 text-[9px] leading-[1.4] text-ink/75">{r.t}</div>
              </div>
              <div className="relative grid h-[26px] flex-1 grid-cols-7">
                {Array.from({ length: 7 }, (_, i) => (
                  <span key={i} className="border-l border-dashed border-ink/10" />
                ))}
                <div
                  className={`absolute inset-y-0 flex items-center rounded-full px-2 text-[8px] font-bold text-white ${A[r.a].bg}`}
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
  { k: 'eq', l: 'Équipements durables (poulailler, matériel, eau)', v: 760000, p: '30,4 %', c: HEX.bleu },
  { k: 'po', l: 'Poules et transport', v: 620000, p: '24,8 %', c: HEX.rouge },
  { k: 'de', l: "Démarrage de l'exploitation (aliment, vaccins, hygiène, plateaux)", v: 420000, p: '16,8 %', c: HEX.vert },
  { k: 're', l: 'Réserves de sécurité (fonds de roulement et imprévus)', v: 700000, p: '28,0 %', c: HEX.ink },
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
    <Page n={17} label="10 · Investissement" accent="bleu">
      <SectionHead num="10" kicker="Chapitre 10 · Budget de départ" title="L'investissement de départ" accent="bleu" />
      <div className="flex shrink-0 items-stretch gap-4">
        <div className="flex flex-1 items-center">
          <P className="text-[11.5px]">
            L'investissement total est de <N accent="bleu">2 500 000 FCFA</N>. Le terrain est déjà disponible : cette somme est{' '}
            <B>entièrement consacrée à la construction et à l'exploitation</B>.
          </P>
        </div>
        <div className="w-[230px] shrink-0 rounded-[14px] bg-bleu px-4 py-3 text-white">
          <div className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-white/75">Investissement total</div>
          <div className="tnum font-display text-[30px] font-extrabold leading-none tracking-[-0.03em]">
            2 500 000 <span className="text-[12px]">FCFA</span>
          </div>
        </div>
      </div>
      <Photo name="construction" className="mt-4 min-h-[200px] flex-1" caption="Construction du poulailler : 500 000 FCFA, soit 20 % du budget" accent="bleu" />
      <Table
        className="mt-4 shrink-0"
        accent="bleu"
        dense
        cols={[{ label: 'Désignation' }, { label: 'Montant (FCFA)', align: 'right' }, { label: 'Part du budget', align: 'right' }, { label: '', className: 'w-[150px]' }]}
        rows={LINES.map((r) => [
          <span className="flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full" style={{ background: groupColor(r.g) }} />
            {r.l}
          </span>,
          <b className="text-ink">{fcfa(r.v)}</b>,
          r.p,
          <div className="mt-[3px] h-[8px] w-full rounded-full bg-ink/[0.06]">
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
      <ContHead num="10" kicker="Chapitre 10 · suite" title="Comment se répartit le budget" accent="bleu" />
      <div className="flex shrink-0 gap-5 rounded-[16px] bg-paper p-5">
        <Donut data={GROUPS.map((g) => ({ label: g.l, value: g.v, color: g.c }))} size={200} stroke={36}>
          <div>
            <div className="tnum font-display text-[30px] font-extrabold leading-none tracking-[-0.04em]">2,5 M</div>
            <div className="text-[9px] font-semibold text-ink/60">FCFA investis</div>
          </div>
        </Donut>
        <div className="flex flex-1 flex-col justify-center gap-3">
          {GROUPS.map((g) => (
            <div key={g.k} className="flex items-center gap-3">
              <span className="h-[32px] w-[6px] shrink-0 rounded-full" style={{ background: g.c }} />
              <div className="flex-1 text-[10px] font-semibold leading-snug text-ink">{g.l}</div>
              <div className="w-[86px] shrink-0 text-right">
                <div className="tnum font-display text-[16px] font-extrabold leading-none" style={{ color: g.c }}>
                  {g.p}
                </div>
                <div className="tnum text-[8.5px] text-ink/60">{fcfa(g.v)} FCFA</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 shrink-0">
        <div className="mb-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-ink/55">Les 11 postes du budget, à l'échelle</div>
        <StackBar height={30} data={LINES.map((l) => ({ label: l.l, value: l.v, color: groupColor(l.g) }))} />
      </div>

      <Table
        className="mt-4 shrink-0"
        accent="ink"
        cols={[{ label: 'Regroupement du budget' }, { label: 'Montant (FCFA)', align: 'right' }, { label: 'Part', align: 'right' }]}
        rows={GROUPS.map((g) => [
          <span className="flex items-center gap-2">
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: g.c }} />
            {g.l}
          </span>,
          <b className="text-ink">{fcfa(g.v)}</b>,
          <b style={{ color: g.c }}>{g.p}</b>,
        ])}
        foot={['Total', '2 500 000', '100 %']}
      />

      <div className="mt-5 flex min-h-0 flex-1 gap-4">
        <Photo name="equipment" className="flex-1" caption="Matériel neuf : mangeoires, abreuvoirs, pondoirs et grillage" accent="rouge" />
        <div className="flex w-[270px] shrink-0 flex-col gap-3">
          <div className="rounded-[14px] bg-rouge p-4 text-white">
            <div className="tnum font-display text-[44px] font-extrabold leading-none tracking-[-0.04em]">28 %</div>
            <div className="mt-1 text-[9.6px] font-medium leading-snug text-white/90">
              Plus du quart du budget sert de réserve de sécurité : une base financière solide pour traverser les premiers mois.
            </div>
          </div>
          <P className="text-[9.8px]">
            Le <B accent="bleu">fonds de roulement</B> est la somme mise de côté pour payer les dépenses courantes (aliment, salaire, soins) pendant que
            la ferme attend ses premières ventes. La ligne <B accent="rouge">« Imprévus »</B> protège le projet contre une dépense inattendue, par
            exemple une réparation ou une hausse de prix.
          </P>
        </div>
      </div>
    </Page>
  )
}
