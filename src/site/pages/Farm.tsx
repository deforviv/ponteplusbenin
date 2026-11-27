import {
  ArrowRight,
  Bird,
  Briefcase,
  CalendarDays,
  Columns3,
  Container as Tank500,
  DoorClosed,
  Droplet,
  Droplets,
  Fence,
  House,
  Layers,
  ShoppingBasket,
  Sparkles,
  Stethoscope,
  Waves,
} from 'lucide-react'
import { img } from '../../doc/assets'
import { Crossroads, FloorPlan, Tank } from '../../doc/illustrations'
import {
  A,
  Btn,
  ChartFrame,
  Container,
  Feature,
  IconChip,
  PageHero,
  Photo,
  Pill,
  Section,
  SectionTitle,
  StatCard,
  Strong,
  SubNav,
  Text,
  type Accent,
} from '../ui'

const OBJECTIVES: { v: string; u: string; t: string; a: Accent }[] = [
  { v: '150', u: 'poules', t: 'Installer un premier lot de 150 poules pondeuses dans un poulailler adapté au climat chaud de Parakou.', a: 'rouge' },
  { v: '85 %', u: 'de ponte', t: 'Atteindre un taux de ponte moyen de 85 % et produire 128 œufs chaque jour.', a: 'vert' },
  { v: '30', u: 'plateaux / semaine', t: 'Vendre 30 plateaux par semaine à des clients réguliers.', a: 'bleu' },
  { v: '80 500', u: 'FCFA / mois', t: "Dégager un bénéfice mensuel de 80 500 FCFA dès le quatrième mois après l'arrivée des poules.", a: 'rouge' },
  { v: '500', u: 'poules', t: "Financer, avec les premiers bénéfices, l'agrandissement du poulailler pour atteindre 500 poules.", a: 'vert' },
]

const BUILD: { e: string; r: string; icon: typeof Bird; a: Accent }[] = [
  { e: 'Sol en ciment, légèrement incliné', r: "Se nettoie facilement et évacue l'eau de lavage.", icon: Layers, a: 'bleu' },
  { e: 'Toiture en tôles', r: 'Protège de la pluie et du soleil.', icon: House, a: 'rouge' },
  { e: 'Poteaux solides', r: 'Portent la toiture pendant de nombreuses années.', icon: Columns3, a: 'vert' },
  { e: 'Muret bas et grillage sur les côtés', r: "Laissent l'air circuler et gardent les prédateurs à distance.", icon: Fence, a: 'bleu' },
  { e: "Caniveau d'évacuation", r: "Dirige l'eau loin du bâtiment.", icon: Waves, a: 'rouge' },
  { e: 'Porte sécurisée avec cadenas', r: 'Protège les poules et les œufs.', icon: DoorClosed, a: 'vert' },
]

const PLAN: { p: string; t: string; a: Accent }[] = [
  { p: 'Mois 1', t: 'Choix du fournisseur de poulettes, commande des matériaux, début de la construction, recherche des premiers clients.', a: 'rouge' },
  { p: 'Mois 2', t: 'Fin de la construction, installation du réservoir, des mangeoires, des abreuvoirs et des pondoirs, désinfection du bâtiment.', a: 'bleu' },
  { p: 'Mois 3', t: 'Arrivée des 150 poulettes, début de la vaccination, premiers œufs.', a: 'vert' },
  { p: 'Mois 4 à 6', t: "Montée de la ponte jusqu'à 85 %, début des livraisons régulières.", a: 'rouge' },
  { p: 'À partir du mois 7', t: "Production stable, vente de 30 plateaux par semaine, préparation de l'agrandissement.", a: 'bleu' },
]

export default function Farm() {
  return (
    <>
      <PageHero
        image="parakou"
        alt="Une rue animée de Parakou"
        eyebrow="La ferme"
        accent="vert"
        pos="center 60%"
        title="Une ferme moderne au cœur du Nord-Bénin."
        intro="PONTE PLUS BÉNIN démarre avec un premier lot de 150 poules, logées dans un poulailler de 35 m² sur un terrain déjà disponible, à Parakou."
      >
        <Btn to="/commander" icon={ShoppingBasket}>
          Commander
        </Btn>
        <Btn to="/le-projet" variant="ghost" icon={ArrowRight} iconRight>
          Le projet en chiffres
        </Btn>
      </PageHero>
      <SubNav
        items={[
          { id: 'mission', label: 'Mission' },
          { id: 'site', label: 'Le poulailler' },
          { id: 'poules', label: 'Les poules' },
          { id: 'aliment', label: "L'aliment" },
          { id: 'eau', label: "L'eau" },
          { id: 'equipe', label: "L'équipe" },
        ]}
      />

      <Section id="mission">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <SectionTitle num="01" eyebrow="Présentation et mission" accent="vert" title="Au plus près des clients de Parakou." />
              <Text className="mt-6">
                <Strong>L'œuf est l'aliment protéiné le plus accessible pour les familles du Nord-Bénin.</Strong> Parakou, grande ville de carrefour entre le
                Sud du pays, le Niger et le Nigéria, concentre des milliers de ménages, de commerces et de restaurants qui achètent des œufs toute l'année.
              </Text>
              <Text className="mt-4">
                PONTE PLUS BÉNIN s'installe au plus près de ces clients pour leur offrir des œufs frais, propres et disponibles à la même adresse tout au
                long de la semaine.
              </Text>
              <div className="mt-6 rounded-[20px] bg-vert p-6 text-white">
                <div className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/75">Notre mission</div>
                <p className="mt-2 font-display text-[21px] font-bold leading-snug">
                  Produire régulièrement des œufs de qualité, vendre à un prix juste et construire, étape par étape, une exploitation durable qui crée des
                  emplois locaux.
                </p>
              </div>
              <Text className="mt-5">
                Le promoteur dirige la ferme au quotidien, s'occupe des achats et des ventes, et s'appuie sur un aide d'élevage et sur un vétérinaire pour
                le suivi des animaux.
              </Text>
            </div>
            <div className="flex flex-col items-center justify-center rounded-[24px] bg-paper p-6">
              <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-vert">Une ville carrefour</div>
              <div className="mt-2 w-full max-w-[340px] [&_svg]:h-auto [&_svg]:w-full">
                <Crossroads width={300} />
              </div>
            </div>
          </div>

          <h3 className="mt-20 font-display text-[26px] font-bold tracking-[-0.02em]">Les objectifs du projet</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {OBJECTIVES.map((o, i) => (
              <div key={o.t} className="flex flex-col overflow-hidden rounded-[20px] border border-ink/10">
                <div className={`px-5 py-4 text-white ${A[o.a].bg}`}>
                  <div className="text-[12px] font-bold text-white/75">Objectif {i + 1}</div>
                  <div className="tnum mt-1 font-display text-[30px] font-extrabold leading-none tracking-[-0.03em]">{o.v}</div>
                  <div className="mt-1 text-[13px] font-semibold text-white/85">{o.u}</div>
                </div>
                <p className="p-5 text-[14px] leading-[1.6] text-ink/75">{o.t}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="site" tone="paper">
        <Container>
          <SectionTitle
            num="02"
            eyebrow="Le site et le poulailler"
            accent="bleu"
            title="Un terrain disponible, un bâtiment adapté au climat."
            intro="Le terrain est disponible et appartient au promoteur : aucun achat de terrain n'est nécessaire."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <Photo name="aerial" alt="Vue aérienne de la ferme et du poulailler" className="min-h-[340px]" caption="Le poulailler, sur la partie la plus haute du terrain" accent="bleu" />
            <div className="flex flex-col">
              <Text>
                Le poulailler est construit sur la partie la plus haute du terrain, ce qui protège les poules de l'humidité et permet à l'eau de pluie de
                s'écouler naturellement.
              </Text>
              <Text className="mt-4">
                Le bâtiment mesure <Strong>5 m de large sur 7 m de long</Strong>, soit 35 m². Chaque poule dispose ainsi d'environ 0,23 m² (35 m² ÷ 150
                poules) pour circuler, manger et pondre sans se gêner. Les poules vivent au sol sur une <Strong>litière</Strong> de copeaux de bois ou de
                paille sèche qui absorbe l'humidité et garde le sol propre.
              </Text>
              <div className="mt-6 grid grid-cols-3 gap-3">
                <StatCard compact value="35" unit="m²" label="5 m × 7 m" accent="bleu" />
                <StatCard compact value="0,23" unit="m²" label="par poule" accent="vert" variant="line" />
                <StatCard compact value="0" unit="FCFA" label="d'achat de terrain" accent="rouge" variant="line" />
              </div>
            </div>
          </div>

          <h3 className="mt-16 font-display text-[24px] font-bold tracking-[-0.02em]">Les éléments de construction</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BUILD.map((b) => (
              <Feature key={b.e} icon={b.icon} title={b.e} accent={b.a}>
                {b.r}
              </Feature>
            ))}
          </div>

          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="relative overflow-hidden rounded-[24px] bg-[#F7F3EA]" style={{ aspectRatio: '3 / 2' }}>
              <img src={img('iso-henhouse')} alt="Illustration en coupe du poulailler" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">Illustration</span>
            </div>
            <div>
              <h3 className="font-display text-[24px] font-bold tracking-[-0.02em]">Orienté est-ouest, ombragé, ventilé</h3>
              <Text className="mt-4">
                Le bâtiment est orienté dans le sens est-ouest : le soleil chauffe alors surtout le toit et très peu les côtés, ce qui garde l'intérieur plus
                frais. Des arbres plantés autour du poulailler offrent de l'ombre supplémentaire sans bloquer le passage du vent.
              </Text>
              <Text className="mt-4">
                À l'intérieur, la ferme installe des <Strong accent="rouge">pondoirs</Strong> (petites caisses garnies de paille), des{' '}
                <Strong accent="vert">mangeoires</Strong>, des <Strong accent="bleu">abreuvoirs</Strong> et des <Strong>perchoirs</Strong> sur lesquels les
                poules se reposent la nuit.
              </Text>
              <div className="mt-6 flex flex-wrap gap-2">
                <Pill accent="rouge">Pondoirs</Pill>
                <Pill accent="vert">Mangeoires</Pill>
                <Pill accent="bleu">Abreuvoirs</Pill>
                <Pill accent="ink">Perchoirs</Pill>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[24px] bg-white p-6">
              <div className="flex items-center justify-between">
                <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-bleu">Plan du poulailler</div>
                <Pill accent="bleu" solid>
                  Est-ouest
                </Pill>
              </div>
              <ChartFrame minWidth={320} className="mt-4">
                <FloorPlan width={360} />
              </ChartFrame>
              <div className="mt-4 grid grid-cols-2 gap-2 text-[13px] font-medium text-ink/75">
                {[
                  ['bg-rouge', 'Pondoirs garnis de paille'],
                  ['bg-vert', 'Mangeoires'],
                  ['bg-bleu', 'Abreuvoirs et réservoir'],
                  ['bg-ink', 'Perchoirs'],
                ].map(([c, l]) => (
                  <span key={l} className="flex items-center gap-2">
                    <span className={`size-3 rounded-[4px] ${c}`} />
                    {l}
                  </span>
                ))}
              </div>
            </div>
            <Photo name="interior" alt="Intérieur du poulailler avec litière, pondoirs et mangeoires" className="min-h-[360px]" caption="Litière de copeaux, pondoirs et mangeoires" accent="vert" pos="40% center" />
          </div>
        </Container>
      </Section>

      <Section id="poules">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-2 gap-4">
            <Photo name="pullet" alt="Une jeune poulette" className="aspect-[3/4]" caption="Une poulette" accent="vert" pos="center 40%" />
            <Photo name="hen-portrait" alt="Une poule pondeuse en pleine santé" className="mt-10 aspect-[3/4]" caption="Une pondeuse" accent="rouge" pos="center 30%" />
          </div>
          <div>
            <SectionTitle num="03" eyebrow="Les poules" accent="rouge" title="150 poulettes d'un éleveur reconnu." />
            <Text className="mt-6">
              Une <Strong>poulette</Strong> est une jeune poule, proche de l'âge de la ponte, qui n'a pas encore pondu. Les 150 poulettes proviennent d'un
              éleveur reconnu et arrivent avec leur carnet de vaccination, après un transport en caisses ventilées, tôt le matin, pour qu'elles évitent la
              chaleur.
            </Text>
            <div className="mt-6 flex flex-wrap gap-2">
              <Pill accent="vert">Éleveur reconnu</Pill>
              <Pill accent="bleu">Carnet de vaccination</Pill>
              <Pill accent="rouge">Caisses ventilées</Pill>
              <Pill accent="vert">Transport tôt le matin</Pill>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              <StatCard compact value="150" label="poulettes" accent="rouge" />
              <StatCard compact value="3 800" unit="FCFA" label="par poulette" accent="bleu" variant="soft" />
              <StatCard compact value="50 000" unit="FCFA" label="de transport" accent="vert" variant="soft" />
            </div>
          </div>
        </Container>
      </Section>

      <Section id="aliment" tone="paper">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <SectionTitle
                num="04"
                eyebrow="L'aliment"
                accent="vert"
                title="La provende, calculée au gramme près."
                intro="Les poules reçoivent de la provende, nom local de l'aliment complet pour volailles, fabriqué à partir de maïs, de soja, de son et de compléments minéraux."
              />
              <Text className="mt-5">
                Une poule pondeuse consomme en moyenne <Strong>110 g de provende par jour</Strong>. Les besoins de la ferme se calculent ainsi :
              </Text>
              <ol className="mt-6 space-y-3">
                {[
                  { c: '150 poules × 110 g par jour', r: '16,5 kg par jour', a: 'rouge' as Accent },
                  { c: '16,5 kg × 30 jours', r: '495 kg par mois', a: 'vert' as Accent },
                  { c: '495 kg ÷ sacs de 50 kg', r: '10 sacs par mois', a: 'bleu' as Accent },
                  { c: '10 sacs × 13 000 FCFA (prix retenu par sac)', r: '130 000 FCFA par mois', a: 'ink' as Accent },
                ].map((s, i) => (
                  <li key={s.c} className="flex items-stretch overflow-hidden rounded-[16px] bg-white">
                    <span className={`grid w-12 shrink-0 place-items-center font-display text-[17px] font-extrabold text-white ${A[s.a].bg}`}>{i + 1}</span>
                    <span className="flex flex-1 flex-col justify-center px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <span className="text-[14px] text-ink/70">{s.c}</span>
                      <span className={`tnum whitespace-nowrap font-display text-[18px] font-bold ${A[s.a].text}`}>{s.r}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="grid gap-4">
              <Photo name="feed" alt="Provende : maïs, soja, son et minéraux" className="aspect-[16/10]" caption="Maïs, soja, son et compléments minéraux" accent="vert" />
              <div className="grid gap-4 sm:grid-cols-[0.8fr_1fr]">
                <Photo name="storeroom" alt="Sacs d'aliment rangés sur des palettes" className="min-h-[260px]" />
                <div className="rounded-[22px] bg-white p-6">
                  <h3 className="font-display text-[19px] font-bold">Un stock qui ne s'épuise jamais</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-ink/70">
                    10 sacs commandés chaque mois chez un fournisseur régulier de Parakou, et 5 sacs de réserve en permanence, soit deux semaines d'avance.
                    Sacs sur palettes, dans un magasin sec et fermé ; les plus anciens sont utilisés en premier.
                  </p>
                  <div className="mt-4 flex gap-1">
                    {Array.from({ length: 15 }, (_, i) => (
                      <span key={i} className={`h-8 flex-1 rounded-[5px_5px_3px_3px] ${i < 10 ? 'bg-vert' : 'bg-rouge'}`} />
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between text-[12px] font-semibold">
                    <span className="text-vert">10 sacs / mois</span>
                    <span className="text-rouge">5 sacs de réserve</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="eau">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle
              num="05"
              eyebrow="L'eau"
              accent="bleu"
              title="Une eau propre et fraîche, chaque jour."
              intro="Une eau propre et fraîche est indispensable à une bonne ponte, surtout pendant la saison chaude."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Droplet, t: '250 à 300 ml', d: "d'eau par poule et par jour", a: 'bleu' as Accent },
                { icon: Droplets, t: '37,5 à 45 litres', d: 'par jour pour tout le lot', a: 'vert' as Accent },
                { icon: Tank500, t: 'Réservoir de 500 litres', d: "à l'ombre, sur un support surélevé", a: 'rouge' as Accent },
                { icon: CalendarDays, t: 'Rempli chaque semaine', d: 'et abreuvoirs nettoyés chaque jour', a: 'ink' as Accent },
              ].map((f) => (
                <div key={f.t} className="flex items-center gap-4 rounded-[18px] border border-ink/10 p-4">
                  <IconChip icon={f.icon} accent={f.a} />
                  <div>
                    <div className="font-display text-[17px] font-bold">{f.t}</div>
                    <div className="text-[13.5px] text-ink/65">{f.d}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-5 rounded-[20px] bg-bleu-soft p-5">
              <div className="w-[84px] shrink-0 [&_svg]:h-auto [&_svg]:w-full">
                <Tank width={84} />
              </div>
              <div>
                <div className="tnum font-display text-[40px] font-extrabold leading-none text-bleu">11 jours</div>
                <div className="mt-1 text-[14px] text-ink/70">de consommation couverts par le réservoir, et plus encore.</div>
              </div>
            </div>
          </div>
          <Photo name="water" alt="Des poules boivent à un abreuvoir propre" className="aspect-[4/5]" caption="Abreuvoirs nettoyés chaque jour" accent="bleu" />
        </Container>
      </Section>

      <Section id="equipe" tone="paper">
        <Container>
          <SectionTitle
            num="06"
            eyebrow="L'organisation"
            accent="rouge"
            title="Une équipe de trois, un calendrier clair."
            intro="Le promoteur-gérant, un aide d'élevage et un vétérinaire qui intervient sur rendez-vous."
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
            <Photo name="meeting" alt="Le promoteur, l'aide d'élevage et le vétérinaire devant le poulailler" className="min-h-[360px]" pos="center 30%" />
            <Photo name="assistant" alt="L'aide d'élevage collecte les œufs" className="min-h-[360px]" caption="L'aide d'élevage à la collecte" accent="vert" pos="center 25%" />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Feature icon={Briefcase} title="Promoteur-gérant" accent="rouge" variant="solid">
              Dirige la ferme, achète l'aliment, vend les œufs, tient les comptes.
            </Feature>
            <Feature icon={Bird} title="Aide d'élevage" accent="vert" variant="solid">
              Nourrit les poules, collecte et trie les œufs, nettoie le poulailler.
            </Feature>
            <Feature icon={Stethoscope} title="Vétérinaire" accent="bleu" variant="solid">
              Intervient sur rendez-vous : vaccine, contrôle la santé du lot, conseille.
            </Feature>
          </div>

          <div className="mt-16 grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h3 className="font-display text-[26px] font-bold tracking-[-0.02em]">Le calendrier de lancement</h3>
              <Text className="mt-3">Sept mois pour passer du terrain nu à une production stable de 30 plateaux par semaine.</Text>
              <Photo name="construction" alt="Construction du poulailler" className="mt-6 aspect-[4/3]" caption="Mois 1 et 2 : la construction" accent="bleu" />
            </div>
            <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[23px] before:top-6 before:w-[2px] before:bg-ink/10">
              {PLAN.map((r, i) => (
                <li key={r.p} className="relative flex gap-5">
                  <span className={`relative grid size-12 shrink-0 place-items-center rounded-full font-display text-[16px] font-extrabold text-white ${A[r.a].bg}`}>
                    {i + 1}
                  </span>
                  <div className="flex-1 rounded-[18px] bg-white p-5">
                    <div className={`font-display text-[18px] font-bold ${A[r.a].text}`}>{r.p}</div>
                    <p className="mt-1 text-[14.5px] leading-[1.6] text-ink/75">{r.t}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="ink">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[30px] font-bold leading-tight tracking-[-0.02em] sm:text-[38px]">Envie de goûter nos œufs ?</h2>
            <p className="mt-2 text-[16px] text-white/70">Découvrez notre offre, nos clients et la livraison.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Btn to="/nos-oeufs" variant="light" icon={ArrowRight} iconRight>
              Nos œufs
            </Btn>
            <Btn to="/commander" icon={Sparkles}>
              Commander
            </Btn>
          </div>
        </Container>
      </Section>
    </>
  )
}
