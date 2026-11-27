import { ArrowRight, Check, ClipboardList, Clock, DoorClosed, Fence, Footprints, Layers, Lock, NotebookPen, Rat, ShoppingBasket, Stethoscope, Syringe, Users } from 'lucide-react'
import { A, Btn, Container, Feature, IconChip, PageHero, Photo, Section, SectionTitle, StatCard, Strong, Text, type Accent } from '../ui'

const RULES: { icon: typeof Users; t: string; d: string; a: Accent }[] = [
  { icon: Footprints, t: "Pédiluve à l'entrée", d: 'Un bac peu profond rempli de désinfectant nettoie les chaussures avant chaque entrée.', a: 'rouge' },
  { icon: Users, t: 'Accès limité', d: "Seuls le promoteur et l'aide d'élevage pénètrent dans le bâtiment.", a: 'vert' },
  { icon: Layers, t: 'Litière toujours sèche', d: 'La litière humide est retirée tout de suite et remplacée par de la litière sèche.', a: 'bleu' },
  { icon: Stethoscope, t: 'Isolement', d: 'Une poule qui paraît fatiguée est placée à part, dans une petite cage, et observée par le vétérinaire.', a: 'rouge' },
  { icon: NotebookPen, t: 'Cahier de santé', d: 'Chaque vaccin, chaque soin et chaque observation y sont consignés.', a: 'vert' },
  { icon: Rat, t: 'Rongeurs éloignés', d: 'Grâce aux sacs sur palettes et aux fermetures soignées.', a: 'bleu' },
]

export default function Quality() {
  return (
    <>
      <PageHero
        image="vet"
        alt="La vétérinaire vaccine une poule"
        eyebrow="Qualité et santé"
        accent="rouge"
        pos="center 30%"
        title="La santé des poules, notre priorité."
        intro="La ferme protège ses poules par la prévention : mieux vaut empêcher les maladies que les soigner."
      >
        <Btn to="/commander" icon={ShoppingBasket}>
          Commander
        </Btn>
      </PageHero>

      <Section>
        <Container className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionTitle num="01" eyebrow="Vaccination" accent="rouge" title="Un vétérinaire dès l'arrivée du lot." />
            <Text className="mt-6">
              Un vétérinaire établit le calendrier de vaccination dès l'arrivée du lot, en fonction de l'âge des poules et des vaccins déjà reçus. Il vaccine
              notamment contre la <Strong accent="rouge">maladie de Newcastle</Strong> et la <Strong accent="bleu">maladie de Gumboro</Strong>, deux maladies
              fréquentes chez les volailles qui se transmettent très vite d'une poule à l'autre ; le vaccin les protège efficacement.
            </Text>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Feature icon={Syringe} title="Maladie de Newcastle" accent="rouge" variant="solid">
                Prévenue par la vaccination, selon le calendrier du vétérinaire.
              </Feature>
              <Feature icon={Syringe} title="Maladie de Gumboro" accent="bleu" variant="solid">
                Prévenue par la vaccination, selon le calendrier du vétérinaire.
              </Feature>
            </div>
          </div>
          <div className="grid gap-4">
            <StatCard value="100 000" unit="FCFA" label="pour les vaccins et le suivi vétérinaire au démarrage" accent="rouge" variant="soft" />
            <StatCard value="30 000" unit="FCFA" label="pour la désinfection et le nettoyage" accent="vert" variant="soft" />
            <StatCard value="150" unit="poulettes" label="arrivées avec leur carnet de vaccination" accent="bleu" variant="soft" />
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <SectionTitle
            num="02"
            eyebrow="Biosécurité"
            accent="vert"
            title="Six gestes qui empêchent les microbes d'entrer."
            intro="La ferme applique chaque jour des règles de propreté, appelées règles de biosécurité. Un nettoyage complet avec désinfectant a lieu avant l'arrivée des poules, puis à intervalles réguliers."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Photo name="footbath" alt="Bottes dans le pédiluve à l'entrée du poulailler" className="min-h-[360px]" caption="Le pédiluve, passage obligé" accent="vert" />
            <div className="grid gap-4 sm:grid-cols-2">
              {RULES.map((r, i) => (
                <div key={r.t} className="rounded-[20px] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <IconChip icon={r.icon} accent={r.a} size={40} />
                    <span className={`font-display text-[13px] font-extrabold ${A[r.a].text}`}>0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-bold">{r.t}</h3>
                  <p className="mt-1 text-[14px] leading-[1.6] text-ink/70">{r.d}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Photo name="eggshell" alt="Œufs frais posés sur de la paille" className="aspect-[4/3]" />
          <div>
            <SectionTitle
              num="03"
              eyebrow="Des œufs irréprochables"
              accent="bleu"
              title="Triés, comptés et rangés au frais."
              intro="Les œufs cassés ou souillés sont mis de côté pour la consommation de la famille du promoteur : seuls les œufs propres et intacts sont vendus."
            />
            <ul className="mt-8 space-y-3">
              {[
                { icon: Check, t: 'Trois collectes par jour pour des œufs ramassés rapidement', a: 'vert' as Accent },
                { icon: ClipboardList, t: 'Tri, comptage et rangement en plateaux de 30 chaque après-midi', a: 'bleu' as Accent },
                { icon: Clock, t: 'Du nid à la livraison en moins de 24 heures', a: 'rouge' as Accent },
              ].map((f) => (
                <li key={f.t} className="flex items-center gap-4 rounded-[18px] border border-ink/10 p-4 text-[15px]">
                  <IconChip icon={f.icon} accent={f.a} size={40} />
                  {f.t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="ink">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionTitle
              num="04"
              eyebrow="Sécurité"
              accent="rouge"
              light
              title="Un poulailler fermé et protégé."
              intro="Les poules et les œufs sont protégés des voleurs, des prédateurs et des rongeurs."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Fence, t: 'Grillage solide', a: 'vert' as Accent },
                { icon: Lock, t: 'Porte avec cadenas', a: 'rouge' as Accent },
                { icon: DoorClosed, t: 'Fermeture chaque soir', a: 'bleu' as Accent },
              ].map((f) => (
                <div key={f.t} className="rounded-[18px] bg-white/[0.07] p-5 ring-1 ring-white/10">
                  <IconChip icon={f.icon} accent={f.a} size={40} />
                  <div className="mt-4 font-display text-[17px] font-bold">{f.t}</div>
                </div>
              ))}
            </div>
          </div>
          <Photo name="padlock" alt="Porte du poulailler fermée par un cadenas" className="aspect-[4/5]" pos="center 40%" />
        </Container>
      </Section>

      <Section tone="paper">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Photo name="clipboard" alt="Le registre accroché au mur du poulailler" className="aspect-[4/3]" caption="Le registre journalier" accent="bleu" />
          <div>
            <SectionTitle
              num="05"
              eyebrow="Traçabilité"
              accent="vert"
              title="Tout est noté, chaque jour."
              intro="Le registre journalier permet au promoteur de calculer son bénéfice chaque mois et de repérer immédiatement un problème."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {['Poules vivantes', 'Œufs ramassés', 'Œufs écartés', 'Aliment utilisé', 'Plateaux vendus'].map((t, i) => (
                <span key={t} className={`rounded-full px-4 py-2 text-[14px] font-semibold text-white ${[A.bleu.bg, A.vert.bg, A.rouge.bg, A.ink.bg, A.bleu.bg][i]}`}>
                  {t}
                </span>
              ))}
            </div>
            <Text className="mt-6">
              En plus du registre, le <Strong>cahier de santé</Strong> consigne chaque vaccin, chaque soin et chaque observation faite sur le lot.
            </Text>
            <Btn to="/nos-oeufs" variant="dark" icon={ArrowRight} iconRight className="mt-8">
              Découvrir nos œufs
            </Btn>
          </div>
        </Container>
      </Section>
    </>
  )
}
