import { Briefcase, Egg, HeartHandshake, MapPin, Stethoscope, Users } from 'lucide-react'
import { img } from '../../doc/assets'
import { Banner, Btn, ColorCard, Container, CtaBand, Eyebrow, Heading, HeroSlider, Lead, Section, SectionHead, Split, Statement, Tile, type Slide, type Tone } from '../ui'

const SLIDES: Slide[] = [
  {
    image: 'hero-ferme',
    alt: 'Le poulailler de la ferme et des poules dans l’herbe, au coucher du soleil',
    pos: 'center 60%',
    mobilePos: '45% center',
    eyebrow: 'Notre ferme',
    title: 'Une ferme avicole à Parakou, au Nord-Bénin.',
    text: 'Un lieu pensé pour le bien-être de nos poules et la fraîcheur de vos œufs.',
  },
  {
    image: 'aerial',
    alt: 'Vue aérienne de la ferme, du poulailler et des cultures voisines',
    pos: 'center 45%',
    eyebrow: 'Le site',
    title: 'De l’ombre, de l’air et de l’espace.',
    text: 'Le poulailler profite de l’ombre des arbres et d’une bonne circulation de l’air.',
  },
  {
    image: 'sunset',
    alt: 'L’éleveur veille sur ses poules devant le poulailler au soleil couchant',
    pos: 'center 50%',
    mobilePos: '60% center',
    eyebrow: 'Chaque jour',
    title: 'Une équipe présente du lever au coucher du soleil.',
    text: 'Du premier ramassage à la fermeture du poulailler, nous veillons sur nos poules.',
    cta: { label: 'Une journée à la ferme', href: '#journee' },
  },
]

const VALUES: { icon: typeof Egg; t: string; d: string; tone: Tone }[] = [
  {
    icon: Egg,
    t: 'La qualité',
    d: 'Des œufs frais, propres et réguliers, tout au long de l’année.',
    tone: 'jaune',
  },
  {
    icon: HeartHandshake,
    t: 'Le prix juste',
    d: 'Vous achetez en direct à la ferme, sans intermédiaire.',
    tone: 'terre',
  },
  {
    icon: MapPin,
    t: 'L’ancrage local',
    d: 'Une ferme qui grandit étape par étape et crée des emplois à Parakou.',
    tone: 'nuit',
  },
]

const BUILDING = [
  {
    t: 'Orienté est-ouest',
    d: 'Le soleil chauffe surtout le toit et très peu les côtés : l’intérieur reste frais.',
  },
  {
    t: 'Des arbres d’ombrage',
    d: 'Ils apportent de l’ombre sans bloquer le passage du vent.',
  },
  {
    t: 'Muret et grillage',
    d: 'L’air circule librement et les prédateurs restent à distance.',
  },
  {
    t: 'Toiture en tôles',
    d: 'Les poules sont protégées de la pluie comme du soleil.',
  },
  {
    t: 'Sol en ciment incliné',
    d: 'Il se nettoie facilement et évacue l’eau de lavage.',
  },
  {
    t: 'Porte sécurisée',
    d: 'Fermée au cadenas chaque soir, pour protéger les poules et les œufs.',
  },
]

const CARE: {
  image: string
  alt: string
  pos?: string
  tone: Tone
  eyebrow: string
  title: string
  text: string
}[] = [
  {
    image: 'pullet',
    alt: 'Une poule rousse sur une litière de copeaux',
    pos: 'center 40%',
    tone: 'terre',
    eyebrow: 'Santé',
    title: 'Des poules bien choisies',
    text: 'Elles viennent d’un éleveur reconnu et arrivent avec leur carnet de vaccination.',
  },
  {
    image: 'feed',
    alt: 'Des mains plongées dans un sac de provende',
    tone: 'jaune',
    eyebrow: 'Alimentation',
    title: 'Une provende complète',
    text: 'Un aliment à base de maïs, de soja, de son et de compléments minéraux.',
  },
  {
    image: 'equipment',
    alt: 'Des mangeoires et des abreuvoirs neufs prêts à être installés',
    pos: '35% center',
    tone: 'bleu',
    eyebrow: 'Eau',
    title: 'Une eau propre et fraîche',
    text: 'Des abreuvoirs nettoyés chaque jour et un réservoir installé à l’ombre.',
  },
  {
    image: 'storeroom',
    alt: 'Des sacs d’aliment rangés sur des palettes, au sec',
    pos: 'center 40%',
    tone: 'sauge',
    eyebrow: 'Réserve',
    title: 'Un stock toujours prêt',
    text: 'Les sacs sont rangés sur palettes, au sec, avec une réserve permanente.',
  },
]

const DAY = [
  {
    h: '6 h 30',
    t: 'Distribution de l’aliment, eau fraîche et contrôle des poules',
  },
  { h: '8 h', t: 'Premier ramassage des œufs' },
  { h: '12 h', t: 'Deuxième ramassage' },
  { h: '15 h 30', t: 'Troisième ramassage et nettoyage des abreuvoirs' },
  { h: '16 h 30', t: 'Tri, comptage et rangement en plateaux de 30' },
  { h: '17 h 30', t: 'Registre du jour et fermeture du poulailler' },
]

const TEAM: { icon: typeof Egg; t: string; d: string; tone: Tone }[] = [
  {
    icon: Briefcase,
    t: 'Le promoteur-gérant',
    d: 'Il dirige la ferme au quotidien, s’occupe des achats et des ventes, et organise vos livraisons.',
    tone: 'noir',
  },
  {
    icon: Users,
    t: 'L’aide d’élevage',
    d: 'Au quotidien : nourrir les poules, ramasser et trier les œufs, nettoyer le poulailler.',
    tone: 'sable',
  },
  {
    icon: Stethoscope,
    t: 'La vétérinaire',
    d: 'Elle vaccine les poules, contrôle leur santé et nous conseille.',
    tone: 'foret',
  },
]

export default function Farm() {
  return (
    <>
      <HeroSlider label="Notre ferme" slides={SLIDES} />

      <Statement eyebrow="Notre vision">Produire des œufs frais, propres et accessibles, au plus près de celles et ceux qui les cuisinent.</Statement>

      <section className="grid md:grid-cols-3">
        {VALUES.map((v) => (
          <Tile key={v.t} icon={v.icon} tone={v.tone} title={v.t} text={v.d} className="min-h-[320px] lg:p-12" />
        ))}
      </section>

      <Banner image="parakou" alt="Une rue animée de Parakou, avec des motos et des commerces" pos="center 55%" tone="blanc">
        <Eyebrow className="opacity-70">Parakou</Eyebrow>
        <Heading size="md" className="mt-4">
          Une ferme de proximité, au service de votre ville.
        </Heading>
        <Lead className="mt-5">Nous livrons les familles, les boutiques et les restaurants de Parakou aux heures les plus fraîches, ou vous accueillons à la ferme.</Lead>
      </Banner>

      <Split image="interior" alt="L’intérieur du poulailler, avec ses abreuvoirs et ses pondoirs" pos="center 50%" tone="nuit">
        <Eyebrow className="opacity-70">Le poulailler</Eyebrow>
        <Heading className="mt-4">Un bâtiment pensé pour la chaleur du Nord.</Heading>
        <Lead className="mt-5">
          Chaleur, harmattan, saison des pluies : chaque choix de construction protège nos poules et, avec elles, la qualité de vos œufs. Litière sèche, pondoirs propres et
          abreuvoirs à portée : elles y pondent au calme.
        </Lead>
      </Split>

      <Section>
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <figure className="bg-pierre px-6 py-10 sm:px-12">
            <img
              src={img('iso-henhouse')}
              alt="Schéma du poulailler : toiture en tôles, muret, grillage, arbres d’ombrage et réservoir d’eau"
              loading="lazy"
              className="mx-auto w-full max-w-[560px]"
            />
            <figcaption className="mt-6 text-center text-[12px] font-semibold uppercase tracking-[0.2em] text-noir/55">Vue d’ensemble du poulailler</figcaption>
          </figure>
          <div>
            <Eyebrow className="opacity-70">La construction</Eyebrow>
            <Heading className="mt-4">Six choix qui font la différence.</Heading>
            <ol className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {BUILDING.map((b, i) => (
                <li key={b.t} className="border-t border-noir/15 py-6">
                  <span className="tnum text-[12px] font-semibold tracking-[0.16em] text-noir/50">0{i + 1}</span>
                  <h3 className="mt-3 text-[19px] font-normal tracking-[-0.01em]">{b.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-noir/65">{b.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="pierre">
        <Container>
          <SectionHead
            eyebrow="Les soins"
            title="Bien nourries, bien abreuvées, bien suivies."
            text="Des poules en bonne santé pondent des œufs de qualité : nous leur apportons chaque jour ce dont elles ont besoin."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CARE.map((c) => (
              <ColorCard key={c.image} {...c} ratio="aspect-[4/5]" />
            ))}
          </div>
        </Container>
      </Section>

      <Split id="journee" image="assistant" alt="L’aide d’élevage ramasse les œufs dans les pondoirs" pos="center 25%" tone="blanc" reverse>
        <Eyebrow className="opacity-70">Une journée à la ferme</Eyebrow>
        <Heading className="mt-4">Du lever du jour à la fermeture.</Heading>
        <ol className="mt-10 border-t border-noir/15">
          {DAY.map((d) => (
            <li key={d.h} className="grid grid-cols-[88px_1fr] items-baseline gap-4 border-b border-noir/15 py-4">
              <span className="tnum whitespace-nowrap text-[15px] font-semibold">{d.h}</span>
              <span className="text-[15.5px] leading-[1.55] text-noir/75">{d.t}</span>
            </li>
          ))}
        </ol>
      </Split>

      <Banner image="meeting" alt="Le promoteur, l’aide d’élevage et la vétérinaire échangent devant le poulailler" pos="center 30%" tone="terre">
        <Eyebrow className="opacity-75">Notre équipe</Eyebrow>
        <Heading size="md" className="mt-4">
          Des personnes à votre service.
        </Heading>
        <Lead className="mt-5">Une petite équipe, présente chaque jour, qui veille sur les poules et connaît ses clients.</Lead>
      </Banner>

      <section className="grid md:grid-cols-3">
        {TEAM.map((r) => (
          <Tile key={r.t} icon={r.icon} tone={r.tone} title={r.t} text={r.d} className="min-h-[300px] lg:p-12" />
        ))}
      </section>

      <Section>
        <Container>
          <SectionHead eyebrow="Notre engagement local" title="Une ferme qui fait vivre Parakou." />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <ColorCard
              image="team"
              alt="De jeunes employés en tenue verte devant le poulailler"
              pos="center 35%"
              tone="foret"
              eyebrow="Emplois"
              title="Des emplois locaux"
              text="Une équipe recrutée à Parakou, formée aux gestes de l’élevage."
            />
            <ColorCard
              image="supplier"
              alt="Chargement de sacs d’aliment chez un fournisseur"
              pos="center 40%"
              tone="sable"
              eyebrow="Fournisseurs"
              title="Des partenaires de la région"
              text="Aliment, emballages et services : nous achetons autant que possible près de chez nous."
            />
            <Tile
              icon={Egg}
              tone="carmin"
              kicker="Familles"
              title="Des protéines accessibles"
              text="Des œufs frais à portée de toutes les familles de la ville, vendus en direct."
              className="md:min-h-0"
            />
          </div>
        </Container>
      </Section>

      <CtaBand
        tone="sauge"
        eyebrow="Goûtez la différence"
        title="Les œufs de notre ferme, livrés chez vous."
        text="Commandez vos plateaux en quelques secondes : nous vous livrons à Parakou."
      >
        <Btn to="/commander" variant="light">
          Commander
        </Btn>
        <Btn to="/qualite" variant="outline-light">
          Notre qualité
        </Btn>
      </CtaBand>
    </>
  )
}
