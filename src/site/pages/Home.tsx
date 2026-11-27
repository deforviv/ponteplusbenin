import { ArrowUpRight, Clock, Egg, Heart, MessageCircle, Phone, ShieldCheck, Sparkles, Stethoscope, Sun, Truck, Wallet } from 'lucide-react'
import { img } from '../../doc/assets'
import { CONTACT, WA_HELLO, whatsappUrl } from '../config'
import { SERVICES } from '../data'
import {
  Accent,
  Badge,
  Btn,
  Container,
  CtaBand,
  FloatChip,
  GlassCard,
  Glow,
  IconTile,
  Lead,
  Photo,
  PhotoHero,
  Section,
  SectionHead,
  ServiceCard,
  TextLink,
  Title,
  type TileTone,
} from '../ui'


const PROMISES: { icon: typeof Egg; t: string; d: string; tone: TileTone }[] = [
  { icon: Sparkles, t: 'Fraîcheur', d: 'Vos œufs sont ramassés trois fois par jour et vous sont livrés en moins de 24 heures.', tone: 'blue' },
  { icon: ShieldCheck, t: 'Hygiène', d: 'Pédiluve, accès limité, litière toujours sèche : nos règles de biosécurité s’appliquent chaque jour.', tone: 'pink' },
  { icon: Stethoscope, t: 'Santé des poules', d: 'Un vétérinaire suit nos poules et les vaccine contre les maladies les plus fréquentes.', tone: 'green' },
  { icon: Sun, t: 'Bien-être', d: 'Un poulailler aéré et ombragé, pensé pour le climat chaud de Parakou.', tone: 'peach' },
]

const STEPS = [
  { t: 'Choisissez vos plateaux', d: 'Indiquez le nombre de plateaux de 30 œufs et la fréquence qui vous conviennent.' },
  { t: 'Envoyez votre commande', d: 'Votre commande part sur WhatsApp en un clic. Vous préférez parler ? Appelez-nous.' },
  { t: 'Recevez vos œufs', d: 'Nous vous livrons tôt le matin ou en fin de journée, et vous payez à la livraison.' },
]

export default function Home() {
  return (
    <>
      <PhotoHero
        image="hero-home"
        alt="Une fermière porte un panier d'œufs frais au lever du soleil, devant le poulailler"
        pos="center"
        mobilePos="74% center"
        badge="Ferme avicole à Parakou, Nord-Bénin"
        title={
          <>
            Des œufs frais, <Accent light>livrés chez vous.</Accent>
          </>
        }
        lead="Nous élevons nos poules à Parakou et vous apportons des œufs frais, propres et triés : chez vous, dans votre boutique, votre restaurant ou votre boulangerie."
        actions={
          <>
            <Btn to="/commander" variant="light">
              Commander mes œufs
            </Btn>
            <Btn to="/services" variant="glass">
              Nos services
            </Btn>
          </>
        }
        aside={
          <div className="glass-dark flex w-[300px] items-center gap-3 rounded-[24px] p-3.5">
            <span className="grid size-12 shrink-0 place-items-center rounded-[16px] bg-white/20">
              <Clock size={22} />
            </span>
            <div className="flex-1">
              <div className="text-[15px] font-semibold">Du nid à votre table</div>
              <div className="text-[13px] text-white/75">en moins de 24 heures</div>
            </div>
            <ArrowUpRight size={18} className="text-white/70" />
          </div>
        }
        features={[
          { icon: Sparkles, title: 'Fraîcheur garantie', sub: 'Ramassés trois fois par jour' },
          { icon: ShieldCheck, title: 'Tri rigoureux', sub: 'Seuls les œufs intacts' },
          { icon: Truck, title: 'Livraison', sub: 'Tôt le matin ou en fin de journée' },
          { icon: Wallet, title: 'Paiement', sub: 'À la livraison' },
        ]}
      />

      <Section tone="dawn">
        <Glow className="-left-40 top-10 size-[420px]" color="#9db0ff" />
        <Glow className="-right-40 bottom-0 size-[420px]" color="#ffc9a8" />
        <Container className="relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              badge="Nos services"
              title={
                <>
                  Tout ce qu'il vous faut, <Accent>du nid à votre table.</Accent>
                </>
              }
              lead="Que vous soyez une famille, un commerçant, un restaurateur ou un jardinier, nous avons une offre pensée pour vous."
            />
            <Btn to="/services" variant="outline">
              Tous nos services
            </Btn>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <ServiceCard key={s.id} image={s.image} title={s.title} to={`/services#${s.id}`}>
                {s.text}
              </ServiceCard>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Glow className="left-1/3 top-1/3 size-[520px]" color="#c3b6ff" />
        <Container className="relative">
          <GlassCard className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14">
            <div>
              <Badge>Notre engagement</Badge>
              <Title className="mt-5">
                Des œufs <Accent>irréprochables</Accent>, chaque jour.
              </Title>
              <Lead className="mt-5">Vous méritez des œufs frais, propres et sains. Voici ce que nous faisons pour vous les garantir.</Lead>
              <ul className="mt-9 space-y-5">
                {PROMISES.map((p) => (
                  <li key={p.t} className="flex gap-4">
                    <IconTile icon={p.icon} tone={p.tone} />
                    <div>
                      <div className="text-[16.5px] font-semibold tracking-[-0.01em]">{p.t}</div>
                      <p className="mt-1 text-[14.5px] leading-[1.6] text-night/65">{p.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <TextLink to="/qualite">Découvrir notre démarche qualité</TextLink>
              </div>
            </div>
            <div className="relative min-h-[460px]">
              <Photo name="sorting" alt="Tri des œufs frais en plateaux" className="absolute inset-0 bottom-16 right-10" />
              <Photo
                name="breakfast"
                alt="Une famille partage un petit déjeuner aux œufs"
                className="absolute bottom-0 right-0 h-[180px] w-[220px] border-[6px] border-white shadow-[0_20px_40px_-20px_rgb(11_16_51/0.5)]"
                rounded="rounded-[24px]"
              />
              <FloatChip icon={ShieldCheck} tone="green" title="Œufs propres et intacts" sub="Les seuls que nous vendons" className="left-4 top-6" />
              <FloatChip icon={Heart} tone="pink" title="Pour toute la famille" sub="Une protéine du quotidien" className="bottom-24 left-6 hidden sm:flex" />
            </div>
          </GlassCard>
        </Container>
      </Section>

      <Section tone="aurora">
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <SectionHead
              light
              badge="Commander"
              title={
                <>
                  Commander, <Accent light>c'est simple.</Accent>
                </>
              }
              lead="Trois étapes suffisent pour recevoir vos œufs frais."
            />
            <img
              src={img('icon-chat')}
              alt=""
              aria-hidden
              loading="lazy"
              className="animate-float hidden size-[200px] rounded-[44px] object-cover shadow-[0_30px_60px_-30px_rgb(11_16_51/0.6)] lg:block"
            />
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <GlassCard key={s.t} dark className="p-7">
                <div className="serif-accent text-[56px] leading-none text-white/90">0{i + 1}</div>
                <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em]">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-white/75">{s.d}</p>
              </GlassCard>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Btn to="/commander" variant="light">
              Commander maintenant
            </Btn>
            <Btn href={whatsappUrl(WA_HELLO)} external variant="glass" icon={MessageCircle}>
              Écrire sur WhatsApp
            </Btn>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="relative overflow-hidden rounded-[32px]">
            <Photo
              name="farmer"
              alt="Le promoteur de la ferme tient un plateau d'œufs frais devant le poulailler"
              className="aspect-[4/5] sm:aspect-[16/9]"
              rounded="rounded-[32px]"
              pos="center 28%"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-night/10 to-transparent sm:bg-gradient-to-r sm:from-night/55 sm:via-transparent" />
            <GlassCard dark className="absolute inset-x-4 bottom-4 p-6 text-white sm:inset-x-auto sm:bottom-8 sm:left-8 sm:max-w-[460px] sm:p-8">
              <Badge light>Notre ferme</Badge>
              <Title size="md" className="mt-4">
                Une ferme moderne, <Accent light>à Parakou.</Accent>
              </Title>
              <p className="mt-3 text-[15px] leading-[1.65] text-white/80">
                Un poulailler adapté au climat, une alimentation complète, une eau toujours propre et une équipe attentive : découvrez où naissent vos œufs.
              </p>
              <div className="mt-6">
                <Btn to="/notre-ferme" variant="light">
                  Visiter notre ferme
                </Btn>
              </div>
            </GlassCard>
          </div>
        </Container>
      </Section>

      <section className="pb-24">
        <Container>
          <CtaBand
            image="cta-nest"
            title={
              <>
                Prêt à goûter <Accent light>la différence ?</Accent>
              </>
            }
            lead="Commandez vos œufs frais en quelques secondes sur WhatsApp, ou appelez-nous directement."
            actions={
              <>
                <Btn to="/commander" variant="light">
                  Commander
                </Btn>
                <Btn href={`tel:${CONTACT.phones[0].tel}`} variant="glass" icon={Phone}>
                  Nous appeler
                </Btn>
              </>
            }
          />
        </Container>
      </section>
    </>
  )
}
