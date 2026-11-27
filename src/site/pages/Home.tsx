import {
  ArrowRight,
  Check,
  Croissant,
  Download,
  Footprints,
  House,
  MessageCircle,
  NotebookPen,
  Phone,
  Scale,
  ShoppingBasket,
  Sprout,
  Store,
  Syringe,
  Egg,
  UtensilsCrossed,
} from 'lucide-react'
import { BreakEvenChart } from '../../doc/charts'
import { CONTACT, PDF_URL, whatsappUrl } from '../config'
import { A, Btn, ChartFrame, Container, Eyebrow, Feature, IconChip, Photo, Section, SectionTitle, StatCard, Strong, Text, TriBar, type Accent } from '../ui'

const DAY: { h: string; t: string; a: Accent }[] = [
  { h: '6 h 30', t: "Distribution de l'aliment, remplissage des abreuvoirs, contrôle des poules", a: 'rouge' },
  { h: '8 h 00', t: 'Première collecte des œufs', a: 'vert' },
  { h: '12 h 00', t: 'Deuxième collecte', a: 'bleu' },
  { h: '15 h 30', t: 'Troisième collecte et nettoyage des abreuvoirs', a: 'vert' },
  { h: '16 h 30', t: 'Tri, comptage et rangement en plateaux de 30', a: 'rouge' },
  { h: '17 h 30', t: 'Remplissage du registre, fermeture du poulailler', a: 'bleu' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper">
        <Container className="grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <Eyebrow accent="rouge">Ferme avicole · Parakou, Nord-Bénin</Eyebrow>
            <h1 className="mt-5 font-display text-[44px] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-[64px] lg:text-[74px]">
              Des œufs frais, du nid à votre table <span className="text-rouge">en moins de 24 h.</span>
            </h1>
            <TriBar className="mt-7 h-[6px] w-40 rounded-full" />
            <p className="mt-7 max-w-[540px] text-[17px] leading-[1.7] text-ink/70">
              PONTE PLUS BÉNIN est une ferme moderne de poules pondeuses installée à Parakou. Chaque semaine, elle livre des œufs frais, propres et triés
              aux ménages, aux boutiques, aux restaurants et aux boulangeries de la ville.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to="/commander" icon={ShoppingBasket}>
                Commander mes plateaux
              </Btn>
              <Btn to="/la-ferme" variant="outline" icon={ArrowRight} iconRight>
                Découvrir la ferme
              </Btn>
            </div>
            <ul className="mt-10 grid gap-3 text-[14.5px] text-ink/75 sm:grid-cols-3">
              {['Seuls les œufs propres et intacts sont vendus', 'Livraison tôt le matin ou en fin de journée', 'Paiement à la livraison'].map((t, i) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white ${[A.vert.bg, A.bleu.bg, A.rouge.bg][i]}`}>
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <Photo name="cover" alt="Plateaux d'œufs frais dans la lumière du matin" className="aspect-[4/5] lg:aspect-[5/6]" rounded="rounded-[28px]" pos="60% center" eager />
            <div className="absolute -left-3 top-8 rounded-[18px] bg-bleu px-5 py-4 text-white shadow-[0_14px_40px_rgb(35_64_255/0.35)] sm:-left-8">
              <div className="tnum font-display text-[34px] font-extrabold leading-none">150</div>
              <div className="mt-1 text-[13px] font-medium text-white/85">poules pondeuses</div>
            </div>
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-[18px] bg-white px-5 py-4 shadow-[0_14px_40px_rgb(12_16_32/0.18)] sm:right-8">
              <IconChip icon={Egg} accent="vert" size={42} />
              <div>
                <div className="tnum font-display text-[24px] font-extrabold leading-none">3 825 œufs</div>
                <div className="mt-1 text-[13px] text-ink/60">produits chaque mois</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Key figures */}
      <section className="bg-ink text-white">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-8 py-12 md:grid-cols-5">
          {[
            ['150', 'poules pondeuses', 'text-[#FF8A98]'],
            ['128', 'œufs pondus chaque jour', 'text-[#7CF5B4]'],
            ['30', 'plateaux livrés par semaine', 'text-[#8F9DFF]'],
            ['2 200', 'FCFA, prix moyen du plateau', 'text-white'],
            ['3', 'collectes par jour', 'text-[#7CF5B4]'],
          ].map(([v, l, c]) => (
            <div key={l}>
              <div className={`tnum font-display text-[40px] font-extrabold leading-none tracking-[-0.04em] ${c}`}>{v}</div>
              <div className="mt-2 text-[14px] text-white/65">{l}</div>
            </div>
          ))}
        </Container>
      </section>

      {/* Mission */}
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Photo name="farmer" alt="Le promoteur de la ferme tenant un plateau d'œufs" className="aspect-[4/5]" caption="Le promoteur dirige la ferme au quotidien" accent="rouge" pos="center 25%" />
          <div>
            <SectionTitle
              eyebrow="Notre mission"
              accent="vert"
              title="Des œufs de qualité, à un prix juste, pour les familles de Parakou."
              intro="L'œuf est l'aliment protéiné le plus accessible pour les familles du Nord-Bénin. Parakou, grande ville de carrefour entre le Sud du pays, le Niger et le Nigéria, concentre des milliers de ménages, de commerces et de restaurants qui achètent des œufs toute l'année."
            />
            <Text className="mt-5">
              PONTE PLUS BÉNIN s'installe au plus près de ces clients. Sa mission : <Strong>produire régulièrement des œufs de qualité</Strong>, vendre à un
              prix juste et construire, étape par étape, une exploitation durable qui crée des emplois locaux.
            </Text>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Egg, t: 'Qualité', d: 'Des œufs frais, propres, réguliers', a: 'rouge' as Accent },
                { icon: Scale, t: 'Prix juste', d: 'Vente directe, sans intermédiaire', a: 'bleu' as Accent },
                { icon: Sprout, t: 'Durabilité', d: 'Une croissance pas à pas', a: 'vert' as Accent },
              ].map((p) => (
                <div key={p.t} className={`rounded-[18px] p-4 ${A[p.a].soft}`}>
                  <IconChip icon={p.icon} accent={p.a} size={38} />
                  <div className={`mt-3 font-display text-[16px] font-bold ${A[p.a].text}`}>{p.t}</div>
                  <div className="mt-1 text-[13.5px] leading-snug text-ink/70">{p.d}</div>
                </div>
              ))}
            </div>
            <Btn to="/la-ferme" variant="dark" icon={ArrowRight} iconRight className="mt-8">
              Découvrir la ferme
            </Btn>
          </div>
        </Container>
      </Section>

      {/* Clients */}
      <Section tone="paper">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              eyebrow="Nos clients"
              accent="rouge"
              title="Des œufs pour toute la ville, chaque jour de la semaine."
              intro="La production est répartie entre quatre catégories de clients : aucun acheteur unique, des ventes tous les jours."
            />
            <Btn to="/nos-oeufs" variant="outline" icon={ArrowRight} iconRight>
              Nos œufs et la livraison
            </Btn>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
            <Photo name="breakfast" alt="Petit déjeuner familial avec des œufs" className="min-h-[320px]" caption="L'œuf, protéine du quotidien" accent="vert" />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Store, t: 'Boutiques et supérettes', d: 'Livraison deux fois par semaine', a: 'rouge' as Accent },
                { icon: UtensilsCrossed, t: 'Restaurants, maquis et hôtels', d: 'Livraison selon commande', a: 'bleu' as Accent },
                { icon: Croissant, t: 'Boulangeries et pâtisseries', d: 'Livraison hebdomadaire', a: 'vert' as Accent },
                { icon: House, t: 'Ménages et revendeuses', d: 'Vente directe à la ferme', a: 'ink' as Accent },
              ].map((c) => (
                <div key={c.t} className="flex flex-col rounded-[20px] bg-white p-5">
                  <IconChip icon={c.icon} accent={c.a} />
                  <div className="mt-auto pt-6">
                    <div className="font-display text-[18px] font-bold leading-snug">{c.t}</div>
                    <div className={`mt-1.5 text-[14px] font-medium ${A[c.a].text}`}>{c.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Freshness */}
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle
              eyebrow="Fraîcheur"
              accent="bleu"
              title="Une journée réglée comme une horloge."
              intro="Les œufs sont fragiles et se vendent mieux lorsqu'ils sont frais. Chaque journée est organisée de la même façon pour que les œufs passent du nid à la livraison en moins de 24 heures."
            />
            <ol className="mt-8 space-y-3">
              {DAY.map((d, i) => (
                <li key={d.h} className="flex items-center gap-4 rounded-[16px] border border-ink/[0.08] px-4 py-3">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-extrabold text-white ${A[d.a].bg}`}>{i + 1}</span>
                  <span className={`tnum w-[68px] shrink-0 font-display text-[16px] font-bold ${A[d.a].text}`}>{d.h}</span>
                  <span className="text-[14.5px] text-ink/75">{d.t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative">
            <Photo name="sorting" alt="Tri des œufs frais en plateaux de 30" className="aspect-[4/5]" />
            <div className="absolute -bottom-5 left-5 rounded-[18px] bg-vert px-5 py-4 text-white shadow-[0_14px_40px_rgb(0_166_86/0.35)]">
              <div className="font-display text-[32px] font-extrabold leading-none">&lt; 24 h</div>
              <div className="mt-1 text-[13px] text-white/85">du nid à la livraison</div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Henhouse */}
      <Section tone="bleu">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Photo name="henhouse" alt="Le poulailler à toiture en tôles, à l'ombre des arbres" className="aspect-[4/3]" />
          <div>
            <SectionTitle
              eyebrow="Le poulailler"
              accent="ink"
              light
              title="Un bâtiment pensé pour le climat chaud de Parakou."
              intro="Construit sur la partie la plus haute du terrain, le poulailler protège les poules de l'humidité et reste frais même pendant la saison sèche."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'Orientation est-ouest : le soleil chauffe surtout le toit',
                "Arbres d'ombrage qui laissent passer le vent",
                "Muret bas et grillage pour faire circuler l'air",
                'Eau fraîche et propre en permanence',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 rounded-[16px] bg-white/10 p-4 text-[14.5px] leading-snug text-white/90">
                  <Check size={18} className="mt-0.5 shrink-0 text-[#7CF5B4]" strokeWidth={2.6} />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div>
                <div className="tnum font-display text-[32px] font-extrabold leading-none">35 m²</div>
                <div className="mt-1 text-[13px] text-white/70">5 m × 7 m</div>
              </div>
              <div>
                <div className="tnum font-display text-[32px] font-extrabold leading-none">0,23 m²</div>
                <div className="mt-1 text-[13px] text-white/70">d'espace par poule</div>
              </div>
              <Btn to="/la-ferme#site" variant="light" icon={ArrowRight} iconRight>
                Visiter le poulailler
              </Btn>
            </div>
          </div>
        </Container>
      </Section>

      {/* Health */}
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionTitle
              eyebrow="Qualité et santé"
              accent="rouge"
              title="La prévention avant tout."
              intro="Mieux vaut empêcher les maladies que les soigner. Un vétérinaire suit le lot dès l'arrivée des poules, et des règles de biosécurité s'appliquent chaque jour."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <Feature icon={Syringe} title="Vaccination" accent="rouge" variant="soft">
                Contre les maladies de Newcastle et de Gumboro.
              </Feature>
              <Feature icon={Footprints} title="Pédiluve" accent="vert" variant="soft">
                Chaussures désinfectées avant chaque entrée.
              </Feature>
              <Feature icon={NotebookPen} title="Cahier de santé" accent="bleu" variant="soft">
                Chaque vaccin, soin et observation consigné.
              </Feature>
            </div>
            <Btn to="/qualite" variant="dark" icon={ArrowRight} iconRight className="mt-8">
              Notre démarche qualité
            </Btn>
          </div>
          <Photo name="hands-eggs" alt="Mains tenant des œufs frais" className="aspect-square" caption="Des œufs propres et intacts" accent="vert" />
        </Container>
      </Section>

      {/* Project */}
      <Section tone="ink">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle
              eyebrow="Le projet"
              accent="vert"
              light
              title="Un projet chiffré, rentable dès le quatrième mois."
              intro="Investissement, production, charges et trésorerie : le plan d'affaires détaille chaque étape, du premier sac d'aliment jusqu'à la livraison."
            />
            <div className="flex flex-wrap gap-3">
              <Btn to="/le-projet" variant="light" icon={ArrowRight} iconRight>
                Voir le projet
              </Btn>
              <Btn href={PDF_URL} download variant="ghost" icon={Download}>
                Plan d'affaires (PDF)
              </Btn>
            </div>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard value="2 500 000" unit="FCFA" label="Investissement de départ" accent="bleu" variant="dark" />
            <StatCard value="80 500" unit="FCFA" label="Bénéfice mensuel" accent="vert" variant="dark" />
            <StatCard value="91" unit="plateaux" label="Seuil de rentabilité par mois" accent="rouge" variant="dark" />
            <StatCard value="22" unit="mois" label="Pour récupérer l'investissement" accent="vert" variant="dark" />
          </div>
          <div className="mt-6 rounded-[24px] bg-white p-5 text-ink sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-[18px] font-bold">Recettes et charges selon les plateaux vendus chaque mois</h3>
              <span className="text-[13px] text-ink/55">Objectif : 127,5 plateaux, bien au-delà du seuil de 91</span>
            </div>
            <ChartFrame className="mt-4">
              <BreakEvenChart width={690} height={270} />
            </ChartFrame>
          </div>
        </Container>
      </Section>

      {/* Call to action */}
      <section className="relative overflow-hidden bg-ink text-white">
        <Photo name="sunset" alt="Coucher de soleil sur la ferme" className="absolute inset-0" rounded="" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(12_16_32/0.9)_0%,rgb(12_16_32/0.55)_60%,rgb(12_16_32/0.2)_100%)]" />
        <Container className="relative py-24 sm:py-32">
          <Eyebrow accent="rouge" light>
            Commander
          </Eyebrow>
          <h2 className="mt-4 max-w-[640px] font-display text-[38px] font-extrabold leading-[1.0] tracking-[-0.035em] sm:text-[56px]">
            Réservez vos plateaux de la semaine.
          </h2>
          <p className="mt-5 max-w-[540px] text-[17px] leading-[1.7] text-white/80">
            Boutique, restaurant, boulangerie ou famille : indiquez vos besoins hebdomadaires, la ferme organise la livraison.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn href={whatsappUrl('Bonjour PONTE PLUS BÉNIN, je souhaite réserver des plateaux d’œufs.')} external variant="green" icon={MessageCircle}>
              Commander sur WhatsApp
            </Btn>
            <Btn href={`tel:${CONTACT.phones[0].tel}`} variant="ghost" icon={Phone}>
              {CONTACT.phones[0].label}
            </Btn>
          </div>
        </Container>
      </section>
    </>
  )
}
