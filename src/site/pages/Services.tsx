import { CalendarCheck, Clock, HandCoins, MessageCircle, UtensilsCrossed, Wallet } from 'lucide-react'
import { WA_HELLO, whatsappUrl } from '../config'
import { Banner, Btn, ColorCard, Container, CtaBand, Eyebrow, Facts, Heading, HeroSlider, InPageNav, Lead, Section, SectionHead, Split, Tile, type Slide } from '../ui'

const SLIDES: Slide[] = [
  {
    image: 'new-kitchen',
    alt: 'Une femme casse un œuf dans un bol, dans une cuisine lumineuse',
    pos: 'center 35%',
    mobilePos: '62% center',
    eyebrow: 'Pour les familles',
    title: 'Des œufs frais pour toute votre famille.',
    text: 'Des plateaux de 30 œufs, livrés chez vous ou à retirer à la ferme.',
    cta: { label: 'Commander', to: '/commander' },
  },
  {
    image: 'new-restaurant',
    alt: 'Un chef bat des œufs dans la cuisine d’un restaurant, à côté de plateaux d’œufs',
    pos: 'center 35%',
    mobilePos: '70% center',
    eyebrow: 'Pour les professionnels',
    title: 'Un approvisionnement fiable pour votre cuisine.',
    text: 'Restaurants, maquis, hôtels, boulangeries : nous vous livrons au rythme de votre activité.',
    cta: { label: 'L’offre professionnels', href: '#professionnels' },
  },
  {
    image: 'delivery',
    alt: 'Un livreur à moto transporte des caisses d’œufs sur une piste au coucher du soleil',
    pos: 'center 60%',
    mobilePos: '55% center',
    eyebrow: 'Livraison',
    title: 'Livrés aux heures fraîches, payés à la livraison.',
    text: 'Tôt le matin ou en fin de journée, pour que vos œufs arrivent en parfait état.',
    cta: { label: 'Commander', to: '/commander' },
  },
]

const SECTIONS = [
  { id: 'oeufs', label: 'Œufs frais' },
  { id: 'professionnels', label: 'Professionnels' },
  { id: 'ferme', label: 'Vente à la ferme' },
  { id: 'reguliere', label: 'Commande régulière' },
  { id: 'autres', label: 'Autres produits' },
]

export default function Services() {
  return (
    <>
      <HeroSlider label="Nos services" slides={SLIDES} />
      <InPageNav items={SECTIONS} />

      <Split id="oeufs" image="nest" alt="Une poule couve dans son nid de paille, à côté de ses œufs" pos="center 45%">
        <Eyebrow className="opacity-70">01 · Œufs frais en plateaux</Eyebrow>
        <Heading className="mt-4">Des plateaux de 30 œufs, frais et triés.</Heading>
        <Lead className="mt-5">
          Nos œufs sont vendus en plateaux de 30, pour votre cuisine de tous les jours comme pour vos grandes occasions. Ils sont ramassés au nid, triés à la main et rangés au
          frais le jour même.
        </Lead>
        <Facts className="mt-9" items={['Trois ramassages par jour', 'Triés le jour même et rangés au frais', 'Propres et intacts, sans exception']} />
        <Btn to="/commander" className="mt-10">
          Commander des plateaux
        </Btn>
      </Split>

      <Banner image="trays-grid" alt="Des plateaux d’œufs alignés, vus du dessus" tone="jaune" align="right">
        <Eyebrow className="opacity-75">Fraîcheur</Eyebrow>
        <Heading size="md" className="mt-4">
          Du nid à votre table en moins de 24 heures.
        </Heading>
        <Lead className="mt-5">Nous ramassons, trions et rangeons vos œufs le jour même : ils vous parviennent frais, prêts à cuisiner.</Lead>
      </Banner>

      <Section id="professionnels" tone="pierre">
        <Container>
          <SectionHead
            eyebrow="02 · Professionnels"
            title="Une livraison adaptée à votre activité."
            text="Vous tenez un commerce, une cuisine ou une boulangerie ? Nous organisons vos livraisons selon votre activité, pour que vous ne manquiez jamais d’œufs."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <ColorCard
              image="shop"
              alt="Une commerçante souriante derrière son comptoir, à côté de plateaux d’œufs"
              pos="center 30%"
              tone="nuit"
              eyebrow="Deux fois par semaine"
              title="Boutiques et supérettes"
              text="Vos rayons sont réapprovisionnés deux fois par semaine, avec des œufs du jour."
              ratio="aspect-[4/3] md:aspect-[4/5]"
            />
            <ColorCard
              image="bakery"
              alt="Un boulanger casse des œufs au-dessus d’un pétrin"
              pos="center 30%"
              tone="terre"
              eyebrow="Chaque semaine"
              title="Boulangeries et pâtisseries"
              text="Une livraison hebdomadaire, prévue à l’avance pour vos fournées."
              ratio="aspect-[4/3] md:aspect-[4/5]"
            />
            <Tile
              icon={UtensilsCrossed}
              tone="foret"
              kicker="Sur commande"
              title="Restaurants, maquis et hôtels"
              text="Vous nous indiquez vos besoins, nous vous livrons au moment qui convient à votre service, tôt le matin ou en fin de journée."
              className="md:min-h-0"
            />
          </div>
          <ul className="mt-12 grid gap-px bg-noir/10 sm:grid-cols-3">
            {[
              { icon: Clock, t: 'Livraison tôt le matin ou en fin de journée' },
              { icon: Wallet, t: 'Paiement à la livraison' },
              {
                icon: HandCoins,
                t: 'Règlement chaque semaine possible pour nos clients fidèles de longue date',
              },
            ].map((x) => (
              <li key={x.t} className="flex items-start gap-4 bg-pierre py-6 sm:px-6 sm:first:pl-0">
                <x.icon size={22} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden />
                <span className="text-[15px] leading-[1.55]">{x.t}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Split id="ferme" image="farmer" alt="L’éleveur présente un plateau d’œufs devant le poulailler" pos="center 25%" tone="sauge" reverse>
        <Eyebrow className="opacity-75">03 · Vente à la ferme</Eyebrow>
        <Heading className="mt-4">Venez chercher vos œufs chez nous.</Heading>
        <Lead className="mt-5">
          Familles et revendeuses, vous êtes les bienvenues à la ferme, à Parakou. Vous choisissez vos plateaux et repartez avec des œufs ramassés le jour même.
        </Lead>
        <Facts className="mt-9" items={['Pour les ménages', 'Pour les revendeuses', 'Des œufs du jour, triés devant vous']} />
        <Btn href={whatsappUrl('Bonjour PONTE PLUS BÉNIN, je souhaite passer à la ferme chercher des œufs.')} external variant="light" icon={MessageCircle} className="mt-10">
          Prévenir de votre passage
        </Btn>
      </Split>

      <Split id="reguliere" image="new-storage" alt="Des plateaux d’œufs rangés sur des étagères dans une réserve fraîche" pos="center 40%">
        <Eyebrow className="opacity-70">04 · Commande régulière</Eyebrow>
        <Heading className="mt-4">Vos plateaux réservés, chaque semaine.</Heading>
        <Lead className="mt-5">
          Indiquez-nous vos besoins de la semaine : nous mettons vos plateaux de côté et vous les livrons au rythme choisi, sans que vous ayez à y penser.
        </Lead>
        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          <div className="bg-pierre p-6">
            <Wallet size={24} strokeWidth={1.5} aria-hidden />
            <p className="mt-6 text-[17px] font-light leading-[1.35]">Paiement à la livraison</p>
          </div>
          <div className="bg-sable p-6">
            <CalendarCheck size={24} strokeWidth={1.5} aria-hidden />
            <p className="mt-6 text-[17px] font-light leading-[1.35]">Règlement hebdomadaire pour nos clients fidèles</p>
          </div>
        </div>
        <Btn to="/commander" className="mt-10">
          Mettre en place ma commande
        </Btn>
      </Split>

      <Section id="autres">
        <Container>
          <SectionHead eyebrow="05 · Autres produits" title="La ferme vous propose aussi…" />
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <ColorCard
              id="reforme"
              image="hen-portrait"
              alt="Portrait d’une poule rousse"
              pos="center 30%"
              tone="carmin"
              eyebrow="Poules de réforme"
              title="Des poules vendues pour leur viande."
              text="En fin de période de ponte, nos poules sont proposées pour votre cuisine, vos fêtes et vos repas de famille."
              href={whatsappUrl('Bonjour PONTE PLUS BÉNIN, je souhaite me renseigner sur vos poules de réforme.')}
              external
              link="Se renseigner"
              ratio="aspect-[16/10]"
            />
            <ColorCard
              id="compost"
              image="compost"
              alt="Une maraîchère étale du compost au pied de ses plants"
              pos="center 40%"
              tone="sauge-clair"
              eyebrow="Fientes et compost"
              title="Un engrais naturel pour vos cultures."
              text="Jardiniers et agriculteurs : enrichissez vos jardins et vos champs avec les fientes et le compost de la ferme."
              href={whatsappUrl('Bonjour PONTE PLUS BÉNIN, je souhaite me renseigner sur vos fientes et votre compost.')}
              external
              link="Se renseigner"
              ratio="aspect-[16/10]"
            />
          </div>
        </Container>
      </Section>

      <CtaBand
        tone="bleu"
        eyebrow="Parlons de vos besoins"
        title="Une commande, une question ? Nous sommes là."
        text="Dites-nous ce qu’il vous faut : nous vous proposons la formule la plus pratique pour vous."
      >
        <Btn to="/commander" variant="light">
          Commander
        </Btn>
        <Btn href={whatsappUrl(WA_HELLO)} external variant="outline-light" icon={MessageCircle}>
          WhatsApp
        </Btn>
      </CtaBand>
    </>
  )
}
