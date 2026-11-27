import { ClipboardList, Clock, DoorClosed, Fence, Footprints, Layers, Lock, NotebookPen, Rat, ShieldCheck, Sparkles, Stethoscope, Syringe, Users } from 'lucide-react'
import { img } from '../../doc/assets'
import { Accent, Btn, CheckList, Container, CtaBand, FloatChip, GlassCard, Glow, IconTile, Photo, PhotoCard, PhotoHero, Section, SectionHead, type TileTone } from '../ui'

const RULES: { icon: typeof Users; t: string; d: string; tone: TileTone }[] = [
  { icon: Footprints, t: 'Un pédiluve à l’entrée', d: 'Un bac de désinfectant nettoie les chaussures avant chaque entrée dans le poulailler.', tone: 'blue' },
  { icon: Users, t: 'Un accès limité', d: 'Seules les personnes qui s’occupent des poules entrent dans le bâtiment.', tone: 'pink' },
  { icon: Layers, t: 'Une litière toujours sèche', d: 'La litière humide est retirée tout de suite et remplacée par de la litière sèche.', tone: 'peach' },
  { icon: Stethoscope, t: 'L’isolement des poules fatiguées', d: 'Une poule qui paraît fatiguée est placée à part et observée par le vétérinaire.', tone: 'green' },
  { icon: NotebookPen, t: 'Un cahier de santé', d: 'Chaque vaccin, chaque soin et chaque observation y sont notés.', tone: 'blue' },
  { icon: Rat, t: 'Les rongeurs à distance', d: 'Sacs d’aliment sur palettes et fermetures soignées les tiennent éloignés.', tone: 'red' },
]

export default function Quality() {
  return (
    <>
      <PhotoHero
        light
        image="hero-qualite"
        alt="Des mains déposent un œuf frais dans un plateau"
        pos="center"
        mobilePos="78% center"
        badge="Qualité et santé"
        title={
          <>
            La qualité, <Accent>à chaque œuf.</Accent>
          </>
        }
        lead="Nous protégeons nos poules par la prévention et appliquons chaque jour des règles d’hygiène strictes, pour vous garantir des œufs sains et frais."
        actions={
          <>
            <Btn to="/commander">Commander</Btn>
            <Btn to="/services" variant="outline">
              Nos services
            </Btn>
          </>
        }
        features={[
          { icon: Syringe, title: 'Vaccination', sub: 'Suivie par un vétérinaire' },
          { icon: ShieldCheck, title: 'Biosécurité', sub: 'Des gestes appliqués chaque jour' },
          { icon: Sparkles, title: 'Tri rigoureux', sub: 'Seuls les œufs intacts' },
          { icon: ClipboardList, title: 'Traçabilité', sub: 'Un registre tenu chaque jour' },
        ]}
      />

      <Section>
        <Glow className="-left-32 top-1/4 size-[420px]" color="#a9b8ff" />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative">
            <PhotoCard name="vet" alt="La vétérinaire vaccine une poule" title="Un suivi vétérinaire" sub="Dès l’arrivée des poules à la ferme" className="aspect-[4/5]" pos="center 30%" />
            <img
              src={img('icon-shield')}
              alt=""
              aria-hidden
              loading="lazy"
              className="animate-float absolute -right-6 -top-6 hidden size-[150px] rounded-[36px] object-cover shadow-[0_30px_60px_-30px_rgb(11_16_51/0.5)] sm:block"
            />
          </div>
          <div>
            <SectionHead
              badge="Prévention"
              title={
                <>
                  Mieux vaut prévenir <Accent>que guérir.</Accent>
                </>
              }
              lead="Un vétérinaire établit le calendrier de vaccination de nos poules dès leur arrivée, en fonction de leur âge et des vaccins déjà reçus."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { t: 'Maladie de Newcastle', tone: 'blue' as TileTone },
                { t: 'Maladie de Gumboro', tone: 'pink' as TileTone },
              ].map((v) => (
                <GlassCard key={v.t} className="p-6">
                  <IconTile icon={Syringe} tone={v.tone} />
                  <div className="mt-5 text-[18px] font-semibold tracking-[-0.01em]">{v.t}</div>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-night/65">Une maladie fréquente chez les volailles, dont le vaccin protège efficacement nos poules.</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="dawn">
        <Glow className="-right-40 top-0 size-[460px]" color="#ffc9a8" />
        <Container className="relative">
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.8fr]">
            <SectionHead
              badge="Biosécurité"
              title={
                <>
                  Six gestes qui protègent <Accent>vos œufs.</Accent>
                </>
              }
              lead="Chaque jour, nous appliquons des règles de propreté qui empêchent les microbes d’entrer dans le poulailler. Un nettoyage complet au désinfectant a lieu avant l’arrivée des poules, puis à intervalles réguliers."
            />
            <Photo name="footbath" alt="Des bottes dans le pédiluve à l'entrée du poulailler" className="aspect-[16/10]" />
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RULES.map((r, i) => (
              <GlassCard key={r.t} className="relative p-6">
                <span className="serif-accent absolute right-6 top-5 text-[30px] leading-none text-night/20">0{i + 1}</span>
                <IconTile icon={r.icon} tone={r.tone} />
                <div className="mt-5 text-[17.5px] font-semibold tracking-[-0.01em]">{r.t}</div>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-night/65">{r.d}</p>
              </GlassCard>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              badge="Fraîcheur et tri"
              title={
                <>
                  Seuls les œufs parfaits <Accent>arrivent chez vous.</Accent>
                </>
              }
              lead="Les œufs cassés ou souillés sont mis de côté : vous ne recevez que des œufs propres et intacts."
            />
            <div className="mt-8">
              <CheckList
                items={[
                  'Trois collectes par jour, pour des œufs ramassés rapidement',
                  'Tri, comptage et rangement en plateaux de 30 chaque après-midi',
                  'Stockage dans une pièce fraîche et ombragée',
                  'Du nid à votre table en moins de 24 heures',
                ]}
              />
            </div>
          </div>
          <div className="relative min-h-[500px]">
            <Photo name="hands-eggs" alt="Des mains tiennent trois œufs frais" className="absolute inset-0 bottom-20 right-16" />
            <Photo
              name="eggshell"
              alt="Œufs frais sur de la paille"
              className="absolute bottom-0 right-0 h-[200px] w-[260px] border-[6px] border-white shadow-[0_20px_40px_-20px_rgb(11_16_51/0.5)]"
              rounded="rounded-[24px]"
            />
            <FloatChip icon={Clock} tone="peach" title="Moins de 24 h" sub="du nid à votre table" className="left-4 top-6" />
          </div>
        </Container>
      </Section>

      <Section tone="aurora">
        <Container className="relative">
          <SectionHead
            light
            badge="Sécurité et traçabilité"
            title={
              <>
                Un poulailler protégé, <Accent light>un suivi écrit.</Accent>
              </>
            }
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                name: 'padlock',
                alt: 'La porte du poulailler fermée par un cadenas',
                t: 'Protégé jour et nuit',
                items: [
                  { icon: Fence, l: 'Grillage solide' },
                  { icon: Lock, l: 'Porte avec cadenas' },
                  { icon: DoorClosed, l: 'Fermeture chaque soir' },
                ],
                pos: 'center 40%',
              },
              {
                name: 'clipboard',
                alt: 'Le registre journalier accroché dans le poulailler',
                t: 'Tout est noté, chaque jour',
                items: [
                  { icon: ClipboardList, l: 'Œufs ramassés et écartés' },
                  { icon: Layers, l: 'Aliment utilisé' },
                  { icon: NotebookPen, l: 'Vaccins, soins et observations' },
                ],
              },
            ].map((c) => (
              <GlassCard key={c.t} dark className="overflow-hidden p-3">
                <Photo name={c.name} alt={c.alt} className="aspect-[16/10]" rounded="rounded-[22px]" pos={c.pos} />
                <div className="p-5">
                  <div className="text-[21px] font-semibold tracking-[-0.02em]">{c.t}</div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.items.map((it) => (
                      <li key={it.l} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-2 text-[14px]">
                        <it.icon size={15} />
                        {it.l}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            ))}
          </div>
        </Container>
      </Section>

      <section className="py-24">
        <Container>
          <CtaBand
            title={
              <>
                Des œufs sains, <Accent light>livrés chez vous.</Accent>
              </>
            }
            lead="Passez commande en quelques secondes : nous préparons vos plateaux et vous les livrons."
            actions={
              <>
                <Btn to="/commander" variant="light">
                  Commander
                </Btn>
                <Btn to="/notre-ferme" variant="glass">
                  Notre ferme
                </Btn>
              </>
            }
          />
        </Container>
      </section>
    </>
  )
}
