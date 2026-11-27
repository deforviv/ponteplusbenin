import { MessageCircle, Phone } from 'lucide-react'
import { CONTACT, WA_HELLO, whatsappUrl } from '../config'
import { SERVICES } from '../data'
import { Banner, Btn, ColorCard, Container, CtaBand, Eyebrow, Facts, Heading, HeroSlider, Lead, Section, SectionHead, Split, TextLink, Tile, type Slide } from '../ui'

const SLIDES: Slide[] = [
  {
    image: 'hero-home',
    alt: 'Une femme marche vers le poulailler au lever du soleil, un panier d’œufs à la main',
    pos: 'center 45%',
    mobilePos: '72% center',
    eyebrow: 'Ferme avicole · Parakou',
    title: 'Des œufs frais, de notre ferme à votre table.',
    text: 'Ramassés trois fois par jour, triés à la main et livrés chez vous en moins de 24 heures.',
    cta: { label: 'Commander', to: '/commander' },
  },
  {
    image: 'new-farm-morning',
    alt: 'Des poules en liberté devant le poulailler, dans la lumière du matin',
    pos: 'center 60%',
    mobilePos: '62% center',
    eyebrow: 'Notre ferme',
    title: 'Des poules élevées avec soin, au grand air du Nord.',
    text: 'Un poulailler pensé pour la chaleur, une alimentation équilibrée et un suivi vétérinaire régulier.',
    cta: { label: 'Découvrir la ferme', to: '/notre-ferme' },
  },
  {
    image: 'cover',
    alt: 'Des plateaux d’œufs frais posés sur de la paille',
    pos: 'center 40%',
    eyebrow: 'Nos œufs',
    title: 'Des plateaux de 30 œufs propres, intacts et triés.',
    text: 'Seuls les plus beaux œufs vous sont vendus : chaque œuf fêlé ou sale est mis de côté.',
    cta: { label: 'Nos services', to: '/services' },
  },
  {
    image: 'breakfast',
    alt: 'Une table de petit-déjeuner garnie d’œufs, de pain et de fruits',
    pos: 'center 55%',
    eyebrow: 'Pour vous',
    title: 'Pour votre famille, votre boutique ou votre restaurant.',
    text: 'Vente à la ferme, livraison au rythme de votre activité ou commande régulière : c’est vous qui choisissez.',
    cta: {
      label: 'Commander sur WhatsApp',
      href: whatsappUrl(WA_HELLO),
      external: true,
    },
  },
]

const AUDIENCES = [
  {
    image: 'family',
    alt: 'Une mère et sa fille écalent des œufs durs à la maison',
    pos: 'center 30%',
    tone: 'terre' as const,
    eyebrow: 'Vous êtes une famille',
    title: 'Vos œufs du quotidien',
    text: 'Des plateaux frais livrés chez vous, ou à retirer à la ferme.',
    to: '/services#oeufs',
  },
  {
    image: 'maquis',
    alt: 'Un cuisinier prépare des œufs au feu de bois dans un maquis',
    pos: '30% center',
    tone: 'noir' as const,
    eyebrow: 'Vous tenez un restaurant',
    title: 'Restaurants, maquis et hôtels',
    text: 'Une livraison sur commande, calée sur votre service.',
    to: '/services#professionnels',
  },
  {
    image: 'prospecting',
    alt: 'Poignée de main entre un livreur et une commerçante devant sa boutique',
    pos: '40% center',
    tone: 'sable' as const,
    eyebrow: 'Vous tenez une boutique',
    title: 'Boutiques et supérettes',
    text: 'Vos rayons réapprovisionnés deux fois par semaine.',
    to: '/services#professionnels',
  },
  {
    image: 'reseller',
    alt: 'Une revendeuse porte des plateaux d’œufs sur la tête au marché',
    pos: 'center 25%',
    tone: 'sauge-clair' as const,
    eyebrow: 'Vous êtes revendeuse',
    title: 'Achat direct à la ferme',
    text: 'Venez chercher vos plateaux chez nous, à Parakou.',
    to: '/services#ferme',
  },
]

export default function Home() {
  return (
    <>
      <HeroSlider size="home" label="Ponte Plus Bénin · Œufs frais à Parakou" slides={SLIDES} />

      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Eyebrow className="opacity-70">Bienvenue</Eyebrow>
            <Heading className="mt-4">Une ferme avicole au service de Parakou et de ses habitants.</Heading>
          </div>
          <div className="lg:pt-10">
            <Lead>
              Chez Ponte Plus Bénin, nous élevons nos poules pondeuses avec soin et vous proposons des œufs frais, propres et triés. Que vous cuisiniez pour votre famille ou pour
              vos clients, nous vous livrons aux heures fraîches, ou vous accueillons directement à la ferme.
            </Lead>
            <TextLink to="/notre-ferme" className="mt-9">
              Découvrir notre ferme
            </TextLink>
          </div>
        </Container>
      </Section>

      <Section tone="pierre">
        <Container>
          <SectionHead eyebrow="Pour chacun" title="Une offre adaptée à vos besoins." action={<TextLink to="/services">Tous nos services</TextLink>} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((a) => (
              <ColorCard key={a.title} {...a} ratio="aspect-[4/5]" />
            ))}
          </div>
        </Container>
      </Section>

      <Banner image="henhouse" alt="Le poulailler de la ferme, à l’ombre des arbres" pos="center 55%">
        <Eyebrow className="opacity-70">Notre ferme</Eyebrow>
        <Heading size="md" as="h2" className="mt-4">
          Un poulailler pensé pour le climat du Nord-Bénin.
        </Heading>
        <Lead className="mt-5">Orienté est-ouest, ombragé par les arbres, aéré par un grillage et couvert de tôles : vos poules y pondent au calme, à l’abri de la chaleur.</Lead>
        <TextLink to="/notre-ferme" className="mt-8">
          Visiter la ferme
        </TextLink>
      </Banner>

      <Split image="hands-eggs" alt="Des mains tiennent trois œufs frais ramassés au nid" pos="center 40%" tone="blanc">
        <Eyebrow className="opacity-70">Qualité</Eyebrow>
        <Heading className="mt-4">La fraîcheur, ça se garantit.</Heading>
        <Lead className="mt-5">Chaque jour, nous suivons les mêmes gestes pour que vous receviez des œufs du jour, propres et intacts.</Lead>
        <Facts className="mt-9" items={['Trois ramassages par jour', 'Du nid à votre table en moins de 24 heures', 'Seuls les œufs propres et intacts sont vendus']} />
        <Btn to="/qualite" variant="outline" className="mt-10">
          Notre engagement qualité
        </Btn>
      </Split>

      <Section>
        <Container>
          <SectionHead
            eyebrow="Nos services"
            title="Tout ce que la ferme vous propose."
            text="Des œufs en plateaux, une livraison adaptée aux professionnels et des produits de la ferme pour vos jardins et vos cuisines."
            action={<TextLink to="/services">Voir le détail</TextLink>}
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Tile key={s.id} icon={s.icon} tone={s.tone} title={s.title} text={s.text} to={`/services#${s.id}`} />
            ))}
          </div>
        </Container>
      </Section>

      <Split image="mobile-money" alt="Une commerçante montre son téléphone en tenant un plateau d’œufs" pos="center 35%" tone="nuit" reverse>
        <Eyebrow className="opacity-70">Commander</Eyebrow>
        <Heading className="mt-4">Commander, c’est simple.</Heading>
        <ol className="mt-10 space-y-8">
          {[
            {
              t: 'Vous choisissez',
              d: 'Le nombre de plateaux, votre rythme et le moment de livraison, sur notre page de commande.',
            },
            {
              t: 'Vous envoyez',
              d: 'WhatsApp s’ouvre avec votre message déjà prêt : il ne vous reste qu’à l’envoyer.',
            },
            {
              t: 'Vous recevez',
              d: 'Nous vous livrons tôt le matin ou en fin de journée. Vous payez à la livraison.',
            },
          ].map((s, i) => (
            <li key={s.t} className="grid grid-cols-[48px_1fr] gap-4 border-t border-white/20 pt-6">
              <span className="tnum text-[13px] font-semibold tracking-[0.16em] text-white/60">0{i + 1}</span>
              <div>
                <h3 className="text-[21px] font-light tracking-[-0.01em]">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-white/75">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Btn to="/commander" variant="light">
            Commander
          </Btn>
          <TextLink href={`tel:${CONTACT.phones[0].tel}`}>Appeler la ferme</TextLink>
        </div>
      </Split>

      <CtaBand
        eyebrow="Une envie d’œufs frais ?"
        title="Écrivez-nous, nous vous répondons rapidement."
        text="Une question, une commande, un passage à la ferme : nous sommes joignables par téléphone et sur WhatsApp."
      >
        <Btn href={whatsappUrl(WA_HELLO)} external variant="dark" icon={MessageCircle}>
          WhatsApp
        </Btn>
        <Btn href={`tel:${CONTACT.phones[0].tel}`} variant="outline" icon={Phone}>
          Appeler
        </Btn>
      </CtaBand>
    </>
  )
}
