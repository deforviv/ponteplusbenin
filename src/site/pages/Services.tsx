import { CalendarCheck, Clock, Croissant, Egg, Handshake, Home as HomeIcon, MessageCircle, NotebookPen, Recycle, ShieldCheck, Sprout, Store, Truck, UtensilsCrossed, Wallet } from 'lucide-react'
import { WA_HELLO, whatsappUrl } from '../config'
import {
  Accent,
  AuroraHero,
  Badge,
  Btn,
  CheckList,
  Container,
  CtaBand,
  FloatChip,
  GlassCard,
  Glow,
  IconTile,
  Lead,
  Photo,
  PhotoCard,
  Section,
  SectionHead,
  Title,
  type TileTone,
} from '../ui'

const JUMP: { id: string; label: string; icon: typeof Egg }[] = [
  { id: 'oeufs', label: 'Œufs en plateaux', icon: Egg },
  { id: 'professionnels', label: 'Professionnels', icon: Store },
  { id: 'ferme', label: 'Vente à la ferme', icon: HomeIcon },
  { id: 'reguliere', label: 'Commande régulière', icon: CalendarCheck },
  { id: 'reforme', label: 'Poules de réforme', icon: Egg },
  { id: 'compost', label: 'Fientes et compost', icon: Sprout },
]

const PROS: { name: string; title: string; sub: string; icon: typeof Egg; pos: string }[] = [
  { name: 'shop', title: 'Boutiques et supérettes', sub: 'Livraison deux fois par semaine', icon: Store, pos: 'center 35%' },
  { name: 'maquis', title: 'Restaurants, maquis et hôtels', sub: 'Livraison selon votre commande', icon: UtensilsCrossed, pos: '42% center' },
  { name: 'bakery', title: 'Boulangeries et pâtisseries', sub: 'Livraison chaque semaine', icon: Croissant, pos: 'center 35%' },
]

const REGULAR: { icon: typeof Egg; t: string; d: string; tone: TileTone }[] = [
  { icon: NotebookPen, t: 'Vous nous indiquez vos besoins', d: 'Nous notons avec vous le nombre de plateaux qu’il vous faut chaque semaine.', tone: 'blue' },
  { icon: Handshake, t: 'Nous convenons d’une commande régulière', d: 'Vos plateaux vous sont réservés : plus besoin de recommander à chaque fois.', tone: 'pink' },
  { icon: Truck, t: 'Vous êtes livré au rythme choisi', d: 'Tôt le matin ou en fin de journée, selon ce qui vous arrange.', tone: 'peach' },
]

export default function Services() {
  return (
    <>
      <AuroraHero
        image="hero-services"
        badge="Nos services"
        title={
          <>
            Une offre pensée <Accent light>pour vous.</Accent>
          </>
        }
        lead="Que vous cuisiniez pour votre famille, teniez une boutique ou fassiez tourner un restaurant, nous vous apportons des œufs frais, au bon moment."
        actions={
          <>
            <Btn to="/commander" variant="light">
              Commander
            </Btn>
            <Btn href={whatsappUrl(WA_HELLO)} external variant="glass" icon={MessageCircle}>
              WhatsApp
            </Btn>
          </>
        }
      >
        <nav aria-label="Nos services" className="mt-14 flex flex-wrap gap-2">
          {JUMP.map((j) => (
            <a key={j.id} href={`#${j.id}`} className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/20">
              <j.icon size={16} />
              {j.label}
            </a>
          ))}
        </nav>
      </AuroraHero>

      <Section id="oeufs">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              badge="Œufs frais en plateaux"
              title={
                <>
                  Des plateaux de 30 œufs, <Accent>frais du jour.</Accent>
                </>
              }
              lead="Pour votre famille, vos pâtisseries ou votre commerce, vous recevez des œufs de consommation frais, propres et soigneusement triés."
            />
            <div className="mt-8">
              <CheckList
                items={[
                  'Ramassés trois fois par jour dans nos pondoirs',
                  'Triés avec soin : seuls les œufs propres et intacts vous sont vendus',
                  'Rangés dans une pièce fraîche et ombragée, à l’abri du soleil et de la poussière',
                  'Du nid à votre table en moins de 24 heures',
                ]}
              />
            </div>
            <div className="mt-9">
              <Btn to="/commander">Commander mes plateaux</Btn>
            </div>
          </div>
          <div className="relative min-h-[520px]">
            <Glow className="-right-10 top-10 size-[340px]" color="#c3b6ff" />
            <Photo name="nest" alt="Une poule dans un pondoir garni de paille, à côté de ses œufs" className="absolute inset-0 bottom-14 left-14" pos="center 40%" />
            <Photo
              name="trays-grid"
              alt="Plateaux d'œufs frais"
              className="absolute bottom-0 left-0 h-[200px] w-[240px] border-[6px] border-white shadow-[0_20px_40px_-20px_rgb(11_16_51/0.5)]"
              rounded="rounded-[24px]"
            />
            <FloatChip icon={Clock} tone="blue" title="Moins de 24 h" sub="du nid à votre table" className="right-4 top-6" />
          </div>
        </Container>
      </Section>

      <Section id="professionnels" tone="dawn">
        <Glow className="-left-32 top-0 size-[420px]" color="#a9b8ff" />
        <Container className="relative">
          <SectionHead
            badge="Livraison aux professionnels"
            title={
              <>
                Vous êtes commerçant ? <Accent>Nous vous livrons.</Accent>
              </>
            }
            lead="Nous adaptons nos livraisons au rythme de votre activité, pour que vos clients trouvent toujours des œufs frais chez vous."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PROS.map((p) => (
              <PhotoCard key={p.name} name={p.name} alt={p.title} title={p.title} sub={p.sub} pos={p.pos} className="aspect-[4/5]" />
            ))}
          </div>
          <GlassCard className="mt-6 grid items-center gap-6 p-4 sm:p-5 md:grid-cols-[0.9fr_1.1fr]">
            <Photo name="delivery" alt="Livraison d'œufs à moto, tôt le matin" className="aspect-[16/10]" rounded="rounded-[22px]" />
            <div className="p-2 sm:p-4">
              <IconTile icon={Truck} tone="peach" />
              <Title size="md" className="mt-5">
                Livrés quand il fait frais
              </Title>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-night/65">
                Nous vous livrons tôt le matin ou en fin de journée, quand il fait moins chaud, avec des plateaux bien calés dans des caisses pour qu’ils vous
                arrivent intacts.
              </p>
            </div>
          </GlassCard>
        </Container>
      </Section>

      <Section id="ferme">
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <div className="relative">
            <Glow className="-left-10 bottom-0 size-[320px]" color="#ffc9a8" />
            <PhotoCard
              name="reseller"
              alt="Une revendeuse porte des plateaux d'œufs au marché"
              title="Ménages et revendeuses"
              sub="Achat direct sur place"
              pos="center 25%"
              className="aspect-[4/5]"
            />
          </div>
          <div>
            <SectionHead
              badge="Vente directe à la ferme"
              title={
                <>
                  Venez chercher vos œufs <Accent>chez nous.</Accent>
                </>
              }
              lead="Familles et revendeuses, vous pouvez acheter vos œufs directement à la ferme, à Parakou. Sans intermédiaire, vous profitez d’œufs plus frais que ceux qui viennent de loin."
            />
            <div className="mt-8">
              <CheckList items={['Des œufs triés le jour même', 'Les quantités qui vous conviennent', 'Des œufs disponibles à la même adresse toute la semaine']} />
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Btn to="/commander">Réserver mes œufs</Btn>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="reguliere" tone="aurora">
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHead
              light
              badge="Commande régulière"
              title={
                <>
                  Vos plateaux, <Accent light>chaque semaine.</Accent>
                </>
              }
              lead="Vous avez besoin d’œufs toutes les semaines ? Mettons en place une commande régulière : vous n’avez plus à y penser."
            />
            <div className="mt-10 space-y-3">
              {REGULAR.map((r) => (
                <GlassCard key={r.t} dark className="flex gap-4 p-5">
                  <IconTile icon={r.icon} tone={r.tone} />
                  <div>
                    <div className="text-[17px] font-semibold tracking-[-0.01em]">{r.t}</div>
                    <p className="mt-1 text-[14.5px] leading-[1.6] text-white/75">{r.d}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
          <Photo name="prospecting" alt="Nous notons les besoins d'une restauratrice" className="aspect-[4/5] shadow-[0_40px_80px_-40px_rgb(11_16_51/0.7)]" pos="center 35%" />
        </Container>
      </Section>

      <Section tone="dawn">
        <Container className="relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <Photo name="mobile-money" alt="Un client règle sa commande d'œufs à la livraison" className="aspect-[4/5] lg:aspect-[4/4.4]" pos="center 40%" />
          <div>
            <SectionHead
              badge="Paiement"
              title={
                <>
                  Vous payez <Accent>à la livraison.</Accent>
                </>
              }
              lead="Pas d’avance à verser : vous réglez au moment où vous recevez vos œufs."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <GlassCard className="p-6">
                <IconTile icon={Wallet} tone="green" />
                <div className="mt-5 text-[18px] font-semibold tracking-[-0.01em]">À la livraison</div>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-night/65">Vous payez à la réception de vos plateaux.</p>
              </GlassCard>
              <GlassCard className="p-6">
                <IconTile icon={CalendarCheck} tone="blue" />
                <div className="mt-5 text-[18px] font-semibold tracking-[-0.01em]">Chaque semaine</div>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-night/65">Un règlement hebdomadaire est possible pour nos clients fidèles de longue date.</p>
              </GlassCard>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead
            center
            badge="Nos autres produits"
            title={
              <>
                Rien ne se perd <Accent>à la ferme.</Accent>
              </>
            }
            lead="En plus de nos œufs, nous vous proposons deux produits issus de l’élevage."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              {
                id: 'reforme',
                name: 'hen-portrait',
                alt: 'Une poule de la ferme',
                badge: 'Poules de réforme',
                title: 'Des poules pour votre table',
                text: 'Les poules qui terminent leur période de ponte sont vendues pour leur viande. Contactez-nous pour connaître les disponibilités.',
                icon: Egg,
                tone: 'red' as TileTone,
                msg: 'Bonjour PONTE PLUS BÉNIN, je suis intéressé(e) par vos poules de réforme.',
                pos: 'center 30%',
              },
              {
                id: 'compost',
                name: 'compost',
                alt: 'Une jardinière épand du compost dans son potager',
                badge: 'Fientes et compost',
                title: 'Un engrais naturel pour vos cultures',
                text: 'Séchées puis transformées en compost, les fientes de nos poules enrichissent les jardins et les champs. Jardiniers et agriculteurs, elles sont pour vous.',
                icon: Recycle,
                tone: 'green' as TileTone,
                msg: 'Bonjour PONTE PLUS BÉNIN, je suis intéressé(e) par vos fientes et votre compost.',
                pos: 'center 40%',
              },
            ].map((c) => (
              <article id={c.id} key={c.id} className="scroll-mt-28 overflow-hidden rounded-[32px] bg-white shadow-[0_30px_60px_-36px_rgb(11_16_51/0.45)] ring-1 ring-night/[0.06]">
                <Photo name={c.name} alt={c.alt} className="aspect-[16/10]" rounded="" pos={c.pos}>
                  <Badge className="absolute left-5 top-5">{c.badge}</Badge>
                </Photo>
                <div className="p-7 sm:p-8">
                  <div className="flex items-center gap-4">
                    <IconTile icon={c.icon} tone={c.tone} />
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{c.title}</h3>
                  </div>
                  <Lead className="mt-4 !text-[16px]">{c.text}</Lead>
                  <div className="mt-7">
                    <Btn href={whatsappUrl(c.msg)} external variant="outline" icon={MessageCircle}>
                      Nous contacter
                    </Btn>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <section className="pb-24">
        <Container>
          <CtaBand
            title={
              <>
                Une question sur <Accent light>nos services ?</Accent>
              </>
            }
            lead="Dites-nous ce dont vous avez besoin : nous vous répondons rapidement sur WhatsApp ou par téléphone."
            actions={
              <>
                <Btn to="/commander" variant="light" icon={ShieldCheck}>
                  Passer commande
                </Btn>
                <Btn href={whatsappUrl(WA_HELLO)} external variant="glass" icon={MessageCircle}>
                  WhatsApp
                </Btn>
              </>
            }
          />
        </Container>
      </section>
    </>
  )
}
