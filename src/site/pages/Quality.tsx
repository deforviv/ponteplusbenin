import { ClipboardList, Footprints, Layers, Lock, MessageCircle, Rat, Stethoscope, Users } from 'lucide-react'
import { WA_HELLO, whatsappUrl } from '../config'
import { Banner, Btn, ColorCard, Container, CtaBand, Eyebrow, Facts, Heading, HeroSlider, Lead, Section, SectionHead, Split, Tile, type Slide, type Tone } from '../ui'

const SLIDES: Slide[] = [
  {
    image: 'sorting',
    alt: 'Des mains trient des œufs frais avant de les ranger en plateaux',
    pos: 'center 45%',
    mobilePos: '45% center',
    eyebrow: 'Notre engagement qualité',
    title: 'Un tri à la main, œuf par œuf.',
    text: 'Les œufs cassés ou sales sont mis de côté : vous ne recevez que des œufs propres et intacts.',
  },
  {
    image: 'eggshell',
    alt: 'Des œufs frais et une coquille ouverte sur un lit de paille',
    pos: 'center 55%',
    mobilePos: '62% center',
    eyebrow: 'Fraîcheur',
    title: 'Du nid à votre table en moins de 24 heures.',
    text: 'Trois ramassages par jour, un tri le jour même et un rangement au frais.',
  },
  {
    image: 'footbath',
    alt: 'Une botte passe dans le pédiluve à l’entrée du poulailler',
    pos: 'center 55%',
    eyebrow: 'Biosécurité',
    title: 'Des gestes simples, appliqués chaque jour.',
    text: 'Pédiluve, accès limité, litière sèche : nous protégeons nos poules des maladies.',
    cta: { label: 'Les six règles', href: '#biosecurite' },
  },
]

const RULES: { icon: typeof Lock; t: string; d: string; tone: Tone }[] = [
  {
    icon: Footprints,
    t: 'Un pédiluve à l’entrée',
    d: 'Un bac de désinfectant nettoie les chaussures avant chaque entrée dans le poulailler.',
    tone: 'nuit',
  },
  {
    icon: Users,
    t: 'Un accès limité',
    d: 'Seules les personnes qui s’occupent des poules entrent dans le bâtiment.',
    tone: 'sable',
  },
  {
    icon: Layers,
    t: 'Une litière toujours sèche',
    d: 'La litière humide est retirée tout de suite et remplacée par de la litière sèche.',
    tone: 'jaune',
  },
  {
    icon: Stethoscope,
    t: 'L’isolement des poules fatiguées',
    d: 'Une poule qui paraît fatiguée est placée à part et observée par la vétérinaire.',
    tone: 'foret',
  },
  {
    icon: ClipboardList,
    t: 'Un cahier de santé',
    d: 'Chaque vaccin, chaque soin et chaque observation y sont notés.',
    tone: 'pierre',
  },
  {
    icon: Rat,
    t: 'Les rongeurs à distance',
    d: 'Sacs d’aliment sur palettes et fermetures soignées les tiennent éloignés.',
    tone: 'carmin',
  },
]

export default function Quality() {
  return (
    <>
      <HeroSlider label="Qualité" slides={SLIDES} />

      <Split image="hero-qualite" alt="Des mains déposent des œufs frais dans un plateau" pos="70% center" tone="blanc" reverse>
        <Eyebrow className="opacity-70">Notre engagement</Eyebrow>
        <Heading className="mt-4">La qualité commence au nid.</Heading>
        <Lead className="mt-5">Des œufs frais, ce sont d’abord des gestes réguliers : ramasser souvent, trier avec attention, ranger au frais et livrer vite.</Lead>
        <Facts
          className="mt-9"
          items={[
            'Trois ramassages par jour, pour des œufs ramassés rapidement',
            'Tri et rangement en plateaux de 30 chaque après-midi',
            'Stockage dans une pièce fraîche et ombragée',
            'Du nid à votre table en moins de 24 heures',
          ]}
        />
      </Split>

      <Split image="vet" alt="La vétérinaire vaccine une poule à la ferme" pos="center 30%" tone="foret">
        <Eyebrow className="opacity-75">Suivi vétérinaire</Eyebrow>
        <Heading className="mt-4">Des poules vaccinées et suivies.</Heading>
        <Lead className="mt-5">Dès leur arrivée à la ferme, nos poules sont suivies par une vétérinaire qui les vaccine, contrôle leur santé et nous conseille.</Lead>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {['Maladie de Newcastle', 'Maladie de Gumboro'].map((m) => (
            <div key={m} className="border border-white/25 p-6">
              <Eyebrow className="opacity-70">Vaccination</Eyebrow>
              <p className="mt-3 text-[20px] font-light leading-[1.3]">{m}</p>
              <p className="mt-2 text-[14px] leading-[1.6] text-white/70">Une maladie fréquente chez les volailles, dont le vaccin protège nos poules.</p>
            </div>
          ))}
        </div>
      </Split>

      <Section id="biosecurite" tone="blanc">
        <Container>
          <SectionHead
            eyebrow="Biosécurité"
            title="Six règles, appliquées sans exception."
            text="Pour garder nos poules en bonne santé, nous empêchons les maladies d’entrer dans le poulailler et de s’y installer."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RULES.map((r, i) => (
              <Tile key={r.t} icon={r.icon} tone={r.tone} kicker={`0${i + 1}`} title={r.t} text={r.d} />
            ))}
          </div>
        </Container>
      </Section>

      <Banner image="harmattan" alt="Des arbres d’ombrage dans la savane, sous le ciel voilé de l’harmattan" pos="center 50%" tone="sable" align="right">
        <Eyebrow className="opacity-70">Ombre et ventilation</Eyebrow>
        <Heading size="md" className="mt-4">
          Des poules au frais, même pendant l’harmattan.
        </Heading>
        <Lead className="mt-5">
          Arbres d’ombrage, grillage et orientation est-ouest : l’air circule et la chaleur reste dehors. Des poules à l’aise pondent des œufs réguliers.
        </Lead>
      </Banner>

      <Section tone="pierre">
        <Container>
          <SectionHead eyebrow="Sécurité et traçabilité" title="Un poulailler protégé, un suivi écrit." />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <ColorCard
              image="padlock"
              alt="La porte du poulailler fermée par un cadenas"
              pos="center 40%"
              tone="noir"
              eyebrow="Protégé jour et nuit"
              title="Grillage solide et porte au cadenas"
              text="Le poulailler est fermé chaque soir : les poules et les œufs restent à l’abri."
              ratio="aspect-[4/5]"
            />
            <ColorCard
              image="clipboard"
              alt="Le registre journalier accroché à l’entrée du poulailler"
              pos="center 40%"
              tone="nuit"
              eyebrow="Tout est noté"
              title="Un registre tenu chaque jour"
              text="Œufs ramassés et écartés, aliment utilisé, vaccins, soins et observations."
              ratio="aspect-[4/5]"
            />
            <ColorCard
              image="water"
              alt="Des poules boivent à un abreuvoir propre"
              pos="center 45%"
              tone="bleu"
              eyebrow="Eau propre"
              title="Des abreuvoirs nettoyés chaque jour"
              text="Une eau claire, gardée à l’ombre, pour des poules en pleine forme."
              ratio="aspect-[4/5]"
            />
          </div>
        </Container>
      </Section>

      <CtaBand
        tone="jaune"
        eyebrow="Goûtez la différence"
        title="Des œufs frais et contrôlés, livrés chez vous."
        text="Commandez vos plateaux en quelques secondes, nous vous livrons aux heures fraîches."
      >
        <Btn to="/commander" variant="dark">
          Commander
        </Btn>
        <Btn href={whatsappUrl(WA_HELLO)} external variant="outline" icon={MessageCircle}>
          WhatsApp
        </Btn>
      </CtaBand>
    </>
  )
}
