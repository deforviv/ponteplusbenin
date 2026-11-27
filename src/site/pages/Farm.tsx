import { Bird, Briefcase, DoorClosed, Droplets, Fence, Heart, House, Layers, MapPin, Scale, Sprout, Stethoscope, Sun, Trees, Wheat } from 'lucide-react'
import { img } from '../../doc/assets'
import { Accent, Btn, Container, CtaBand, GlassCard, Glow, IconTile, Photo, PhotoCard, PhotoHero, Section, SectionHead, type TileTone } from '../ui'

const VALUES: { icon: typeof Bird; t: string; d: string; tone: TileTone }[] = [
  { icon: Heart, t: 'La qualité', d: 'Des œufs frais, propres et réguliers, tout au long de l’année.', tone: 'pink' },
  { icon: Scale, t: 'Le juste prix', d: 'Vous achetez en direct, sans marge d’intermédiaire.', tone: 'blue' },
  { icon: Sprout, t: 'L’emploi local', d: 'Une ferme qui grandit étape par étape et crée des emplois à Parakou.', tone: 'green' },
]

const BUILDING: { icon: typeof Bird; t: string; d: string; tone: TileTone }[] = [
  { icon: Sun, t: 'Orienté est-ouest', d: 'Le soleil chauffe surtout le toit et très peu les côtés : l’intérieur reste frais.', tone: 'peach' },
  { icon: Trees, t: 'Des arbres d’ombrage', d: 'Ils apportent de l’ombre sans bloquer le passage du vent.', tone: 'green' },
  { icon: Fence, t: 'Muret et grillage', d: 'L’air circule librement et les prédateurs restent à distance.', tone: 'blue' },
  { icon: House, t: 'Toiture en tôles', d: 'Les poules sont protégées de la pluie et du soleil.', tone: 'red' },
  { icon: Layers, t: 'Sol en ciment incliné', d: 'Il se nettoie facilement et évacue l’eau de lavage.', tone: 'pink' },
  { icon: DoorClosed, t: 'Porte sécurisée', d: 'Fermée au cadenas chaque soir, pour protéger les poules et les œufs.', tone: 'blue' },
]

const CARE: { name: string; alt: string; t: string; d: string; icon: typeof Bird; tone: TileTone; pos?: string }[] = [
  {
    name: 'pullet',
    alt: 'Une jeune poulette',
    t: 'Des poulettes bien choisies',
    d: 'Elles viennent d’un éleveur reconnu et arrivent avec leur carnet de vaccination, transportées tôt le matin dans des caisses ventilées.',
    icon: Bird,
    tone: 'red',
    pos: 'center 40%',
  },
  {
    name: 'feed',
    alt: 'Provende : maïs, soja, son et minéraux',
    t: 'Une alimentation complète',
    d: 'Nos poules reçoivent de la provende, un aliment complet à base de maïs, de soja, de son et de compléments minéraux.',
    icon: Wheat,
    tone: 'peach',
  },
  {
    name: 'water',
    alt: 'Des poules boivent à un abreuvoir propre',
    t: 'Une eau propre et fraîche',
    d: 'Le réservoir est installé à l’ombre, sur un support surélevé, et les abreuvoirs sont nettoyés chaque jour.',
    icon: Droplets,
    tone: 'blue',
  },
  {
    name: 'storeroom',
    alt: 'Sacs d’aliment rangés sur des palettes',
    t: 'Un stock toujours prêt',
    d: 'Les sacs sont rangés sur des palettes, au sec, avec une réserve permanente : nos poules ne manquent jamais de rien.',
    icon: Layers,
    tone: 'green',
  },
]

const DAY = [
  { h: '6 h 30', t: 'Distribution de l’aliment, eau fraîche et contrôle des poules' },
  { h: '8 h 00', t: 'Première collecte des œufs' },
  { h: '12 h 00', t: 'Deuxième collecte' },
  { h: '15 h 30', t: 'Troisième collecte et nettoyage des abreuvoirs' },
  { h: '16 h 30', t: 'Tri, comptage et rangement en plateaux de 30' },
  { h: '17 h 30', t: 'Registre du jour et fermeture du poulailler' },
]

export default function Farm() {
  return (
    <>
      <PhotoHero
        image="hero-ferme"
        alt="Le poulailler de la ferme à l'heure dorée, des poules dans l'herbe"
        pos="center"
        mobilePos="70% center"
        badge="Notre ferme"
        title={
          <>
            Une ferme moderne, <Accent light>au cœur du Nord-Bénin.</Accent>
          </>
        }
        lead="À Parakou, nous élevons nos poules pondeuses avec soin, pour vous offrir chaque jour des œufs frais de qualité."
        actions={
          <>
            <Btn to="/commander" variant="light">
              Commander
            </Btn>
            <Btn to="/services" variant="glass">
              Nos services
            </Btn>
          </>
        }
        features={[
          { icon: Sun, title: 'Poulailler ventilé', sub: 'Pensé pour le climat chaud' },
          { icon: Wheat, title: 'Alimentation complète', sub: 'Maïs, soja, son, minéraux' },
          { icon: Droplets, title: 'Eau propre', sub: 'Abreuvoirs nettoyés chaque jour' },
          { icon: Stethoscope, title: 'Suivi vétérinaire', sub: 'Vaccination des poules' },
        ]}
      />

      <Section>
        <Glow className="-right-32 top-20 size-[420px]" color="#ffc9a8" />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHead
              badge="Notre mission"
              title={
                <>
                  Des œufs de qualité, <Accent>à un prix juste.</Accent>
                </>
              }
              lead="L’œuf est l’aliment protéiné le plus accessible pour les familles du Nord-Bénin. Nous nous sommes installés au plus près de vous, à Parakou, pour vous offrir des œufs frais, propres et disponibles à la même adresse toute la semaine."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {VALUES.map((v) => (
                <GlassCard key={v.t} className="p-5">
                  <IconTile icon={v.icon} tone={v.tone} size={42} />
                  <div className="mt-4 text-[17px] font-semibold tracking-[-0.01em]">{v.t}</div>
                  <p className="mt-1 text-[14px] leading-[1.55] text-night/65">{v.d}</p>
                </GlassCard>
              ))}
            </div>
          </div>
          <div className="relative">
            <PhotoCard name="parakou" alt="Une rue animée de Parakou" title="Parakou" sub="Ville carrefour entre le Sud du Bénin, le Niger et le Nigéria" className="aspect-[4/5]" pos="center 60%" />
            <div className="glass absolute -left-4 top-8 hidden items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-semibold sm:flex">
              <MapPin size={16} className="text-rouge" />
              Nord-Bénin
            </div>
          </div>
        </Container>
      </Section>

      <Section id="poulailler" tone="dawn">
        <Glow className="-left-40 top-1/3 size-[460px]" color="#a9b8ff" />
        <Container className="relative">
          <SectionHead
            badge="Le poulailler"
            title={
              <>
                Un bâtiment pensé <Accent>pour le climat de Parakou.</Accent>
              </>
            }
            lead="Construit sur la partie la plus haute du terrain, notre poulailler protège les poules de l’humidité. À l’intérieur, une litière de copeaux toujours sèche, des pondoirs garnis de paille, des mangeoires, des abreuvoirs et des perchoirs pour la nuit."
          />
          <GlassCard className="mt-12 grid items-center gap-8 p-4 sm:p-6 lg:grid-cols-[1.1fr_1fr] lg:p-8">
            <div className="relative overflow-hidden rounded-[24px] bg-[#F7F3EA]" style={{ aspectRatio: '3 / 2' }}>
              <img src={img('iso-henhouse')} alt="Illustration en coupe du poulailler" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
              {BUILDING.map((b) => (
                <div key={b.t} className="flex gap-3.5">
                  <IconTile icon={b.icon} tone={b.tone} size={42} />
                  <div>
                    <div className="text-[16px] font-semibold tracking-[-0.01em]">{b.t}</div>
                    <p className="mt-0.5 text-[14px] leading-[1.55] text-night/65">{b.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
          <div className="mt-6 grid gap-5 md:grid-cols-[1.3fr_1fr]">
            <PhotoCard name="aerial" alt="Vue aérienne de la ferme" title="Sur la partie haute du terrain" sub="L’eau de pluie s’écoule naturellement" className="aspect-[16/10]" />
            <PhotoCard name="interior" alt="Intérieur du poulailler" title="Une litière toujours sèche" sub="Pondoirs, mangeoires et abreuvoirs" className="aspect-[16/10] md:aspect-auto" pos="40% center" />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead
            center
            badge="Nos poules"
            title={
              <>
                Bien nourries, bien soignées, <Accent>bien logées.</Accent>
              </>
            }
            lead="Des poules en bonne santé pondent de bons œufs. Voici comment nous en prenons soin."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CARE.map((c) => (
              <article key={c.t} className="flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_24px_50px_-30px_rgb(11_16_51/0.4)] ring-1 ring-night/[0.06]">
                <Photo name={c.name} alt={c.alt} className="aspect-[4/3.4]" rounded="" pos={c.pos} />
                <div className="relative flex-1 p-6 pt-9">
                  <span className="absolute -top-6 left-6">
                    <IconTile icon={c.icon} tone={c.tone} size={48} />
                  </span>
                  <h3 className="text-[18px] font-semibold tracking-[-0.015em]">{c.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-night/65">{c.d}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="aurora">
        <Container className="relative grid items-start gap-14 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHead
              light
              badge="Une journée chez nous"
              title={
                <>
                  Chaque jour, <Accent light>le même soin.</Accent>
                </>
              }
              lead="Nos journées suivent un rythme précis, pour que vos œufs passent du nid à la livraison en moins de 24 heures."
            />
            <ol className="mt-10 grid gap-3 sm:grid-cols-2">
              {DAY.map((d, i) => (
                <li key={d.h}>
                  <GlassCard dark className="flex h-full gap-4 p-5">
                    <span className="serif-accent text-[34px] leading-none text-white/85">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <div className="text-[16px] font-semibold">{d.h}</div>
                      <p className="mt-1 text-[14px] leading-[1.55] text-white/75">{d.t}</p>
                    </div>
                  </GlassCard>
                </li>
              ))}
            </ol>
          </div>
          <Photo name="assistant" alt="Collecte des œufs dans les pondoirs" className="aspect-[4/5] shadow-[0_40px_80px_-40px_rgb(11_16_51/0.7)] lg:mt-8" pos="center 25%" />
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <Photo name="meeting" alt="Le promoteur, l'aide d'élevage et le vétérinaire devant le poulailler" className="aspect-[4/3]" pos="center 30%" />
            <div>
              <SectionHead
                badge="Notre équipe"
                title={
                  <>
                    Des personnes <Accent>à votre service.</Accent>
                  </>
                }
              />
              <div className="mt-8 space-y-4">
                {[
                  { icon: Briefcase, t: 'Le promoteur-gérant', d: 'Il dirige la ferme au quotidien, s’occupe des achats et des ventes, et organise vos livraisons.', tone: 'blue' as TileTone },
                  { icon: Bird, t: 'L’aide d’élevage', d: 'Il nourrit les poules, collecte et trie les œufs, et nettoie le poulailler.', tone: 'peach' as TileTone },
                  { icon: Stethoscope, t: 'Le vétérinaire', d: 'Il vaccine les poules, contrôle leur santé et nous conseille.', tone: 'green' as TileTone },
                ].map((r) => (
                  <GlassCard key={r.t} className="flex gap-4 p-5">
                    <IconTile icon={r.icon} tone={r.tone} />
                    <div>
                      <div className="text-[17px] font-semibold tracking-[-0.01em]">{r.t}</div>
                      <p className="mt-1 text-[14.5px] leading-[1.6] text-night/65">{r.d}</p>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="dawn">
        <Container className="relative">
          <SectionHead
            badge="Notre engagement local"
            title={
              <>
                Une ferme qui fait <Accent>vivre Parakou.</Accent>
              </>
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <PhotoCard name="team" alt="De jeunes employés devant le poulailler" title="Des emplois locaux" sub="Une équipe de Parakou" className="aspect-[4/5]" pos="center 35%" />
            <PhotoCard name="family" alt="Une mère épluche un œuf pour sa fille" title="Des protéines accessibles" sub="Pour les familles de la ville" className="aspect-[4/5]" pos="center 35%" />
            <PhotoCard name="supplier" alt="Chargement de sacs d'aliment chez un fournisseur" title="Des fournisseurs de la région" sub="Aliment, emballages et services" className="aspect-[4/5]" />
          </div>
        </Container>
      </Section>

      <section className="py-24">
        <Container>
          <CtaBand
            image="sunset"
            title={
              <>
                Goûtez les œufs <Accent light>de notre ferme.</Accent>
              </>
            }
            lead="Commandez vos plateaux en quelques secondes, nous vous livrons à Parakou."
            actions={
              <>
                <Btn to="/commander" variant="light">
                  Commander
                </Btn>
                <Btn to="/qualite" variant="glass">
                  Notre qualité
                </Btn>
              </>
            }
          />
        </Container>
      </section>
    </>
  )
}
