import { ArrowRight, CalendarCheck, Check, Handshake, MessageCircle, NotebookPen, ShoppingBasket, Store, Truck, Wallet } from 'lucide-react'
import { DayArc } from '../../doc/illustrations'
import { whatsappUrl } from '../config'
import { A, Btn, ChartFrame, Container, Feature, IconChip, PageHero, Photo, Section, SectionTitle, StatCard, Strong, SubNav, Text, type Accent } from '../ui'

const SEGMENTS: { name: string; cat: string; mode: string; d: string; a: Accent; pos: string }[] = [
  { name: 'shop', cat: 'Boutiques et supérettes', mode: 'Livraison deux fois par semaine', d: 'Des plateaux toujours disponibles en rayon.', a: 'rouge', pos: 'center 35%' },
  { name: 'maquis', cat: 'Restaurants, maquis et hôtels', mode: 'Livraison selon commande', d: 'La quantité qu’il faut, au moment où il le faut.', a: 'bleu', pos: '40% center' },
  { name: 'bakery', cat: 'Boulangeries et pâtisseries', mode: 'Livraison hebdomadaire', d: 'Un volume régulier pour la production de la semaine.', a: 'vert', pos: 'center 35%' },
  { name: 'reseller', cat: 'Ménages et revendeuses', mode: 'Vente directe à la ferme', d: 'Des œufs frais à acheter directement sur place.', a: 'ink', pos: 'center 25%' },
]

const DAY: { h: string; t: string; a: Accent }[] = [
  { h: '6 h 30', t: "Distribution de l'aliment, remplissage des abreuvoirs, contrôle de l'état des poules", a: 'rouge' },
  { h: '8 h 00', t: 'Première collecte des œufs (environ 43 œufs)', a: 'vert' },
  { h: '12 h 00', t: 'Deuxième collecte (environ 43 œufs)', a: 'bleu' },
  { h: '15 h 30', t: 'Troisième collecte (environ 43 œufs) et nettoyage des abreuvoirs', a: 'vert' },
  { h: '16 h 30', t: 'Tri, comptage et rangement des œufs en plateaux de 30', a: 'rouge' },
  { h: '17 h 30', t: 'Remplissage du registre, fermeture du poulailler', a: 'bleu' },
]

export default function Eggs() {
  return (
    <>
      <PageHero
        image="trays-grid"
        alt="Plateaux d'œufs frais vus de dessus"
        eyebrow="Nos œufs"
        accent="rouge"
        title="Des œufs frais, triés et livrés chaque semaine."
        intro="Des œufs propres et disponibles à la même adresse tout au long de la semaine, vendus en plateaux de 30 aux familles, aux commerces et aux restaurants de Parakou."
      >
        <Btn to="/commander" icon={ShoppingBasket}>
          Commander mes plateaux
        </Btn>
      </PageHero>
      <SubNav
        items={[
          { id: 'offre', label: "L'offre" },
          { id: 'clients', label: 'Pour qui ?' },
          { id: 'journee', label: 'Une journée à la ferme' },
          { id: 'livraison', label: 'Livraison et paiement' },
          { id: 'client-regulier', label: 'Devenir client régulier' },
        ]}
      />

      <Section id="offre">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Photo name="nest" alt="Une poule dans un pondoir garni de paille, à côté d'œufs frais" className="aspect-[4/5]" caption="Ponte au pondoir, sur la paille" accent="rouge" pos="center 40%" />
          <div>
            <SectionTitle
              eyebrow="L'offre"
              accent="rouge"
              title="Le plateau de 30 œufs frais."
              intro="La ferme vend en direct : des œufs plus frais que ceux qui arrivent de loin, sans marge d'intermédiaire."
            />
            <div className="mt-8 rounded-[24px] bg-rouge p-6 text-white sm:p-8">
              <div className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/75">Prix moyen du plateau</div>
              <div className="tnum mt-2 font-display text-[56px] font-extrabold leading-none tracking-[-0.04em]">
                2 200 <span className="text-[20px] tracking-normal">FCFA</span>
              </div>
              <div className="mt-2 text-[14px] text-white/80">pour 30 œufs frais de consommation</div>
            </div>
            <ul className="mt-6 space-y-3">
              {[
                '128 œufs pondus chaque jour par 150 poules',
                'Trois collectes par jour, à 8 h, 12 h et 15 h 30',
                'Seuls les œufs propres et intacts sont vendus',
                "Plateaux rangés dans une pièce fraîche et ombragée, à l'abri du soleil et de la poussière",
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-3 text-[15px] text-ink/80">
                  <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-white ${[A.vert.bg, A.bleu.bg, A.rouge.bg, A.ink.bg][i]}`}>
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section id="clients" tone="paper">
        <Container>
          <SectionTitle
            eyebrow="Pour qui ?"
            accent="vert"
            title="Quatre types de clients, une livraison adaptée à chacun."
            intro="La production est répartie entre quatre catégories de clients, pour des ventes chaque jour de la semaine."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SEGMENTS.map((s) => (
              <article key={s.name} className="flex flex-col overflow-hidden rounded-[22px] bg-white">
                <Photo name={s.name} alt={s.cat} className="aspect-[4/5]" rounded="" pos={s.pos} />
                <div className="flex flex-1 flex-col p-5">
                  <span className={`self-start rounded-full px-3 py-1 text-[12px] font-bold text-white ${A[s.a].bg}`}>{s.mode}</span>
                  <h3 className="mt-3 font-display text-[19px] font-bold leading-snug">{s.cat}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-ink/65">{s.d}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="journee">
        <Container>
          <SectionTitle
            eyebrow="Une journée à la ferme"
            accent="bleu"
            title="Du nid à la livraison en moins de 24 heures."
            intro="Les œufs sont fragiles et se vendent mieux lorsqu'ils sont frais. La ferme organise donc chaque journée de la même façon."
          />
          <ChartFrame className="mt-10" minWidth={620}>
            <DayArc width={690} />
          </ChartFrame>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {DAY.map((d, i) => (
              <div key={d.h} className={`rounded-[18px] p-4 ${A[d.a].soft}`}>
                <div className="flex items-center justify-between">
                  <span className={`tnum font-display text-[17px] font-bold ${A[d.a].text}`}>{d.h}</span>
                  <span className={`grid size-6 place-items-center rounded-full text-[12px] font-extrabold text-white ${A[d.a].bg}`}>{i + 1}</span>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-ink/80">{d.t}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-[22px] border border-ink/10 p-6">
              <h3 className="font-display text-[19px] font-bold">Un tri rigoureux</h3>
              <Text className="mt-2">
                Les œufs cassés ou souillés sont mis de côté pour la consommation de la famille du promoteur ;{' '}
                <Strong>seuls les œufs propres et intacts sont vendus</Strong>.
              </Text>
            </div>
            <div className="rounded-[22px] border border-ink/10 p-6">
              <h3 className="font-display text-[19px] font-bold">Un registre tenu chaque jour</h3>
              <Text className="mt-2">
                Poules vivantes, œufs ramassés, œufs écartés, aliment utilisé et plateaux vendus : tout est noté pour repérer immédiatement un problème.
              </Text>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="livraison" tone="paper">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle
              eyebrow="Livraison et paiement"
              accent="rouge"
              title="Livrés quand il fait frais, payés à la livraison."
              intro="Les livraisons de boutiques, de restaurants et de boulangeries se font tôt le matin ou en fin de journée, quand il fait moins chaud, avec des plateaux calés dans des caisses."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Feature icon={Truck} title="Tôt le matin ou en fin de journée" accent="bleu">
                Des plateaux calés dans des caisses pour arriver intacts.
              </Feature>
              <Feature icon={Store} title="Vente directe à la ferme" accent="vert">
                Pour les ménages et les revendeuses.
              </Feature>
              <Feature icon={Wallet} title="Paiement à la livraison" accent="rouge" variant="solid">
                Vous payez au moment où vous recevez vos œufs.
              </Feature>
              <Feature icon={CalendarCheck} title="Règlement hebdomadaire" accent="ink" variant="solid">
                Possible pour les clients réguliers de longue date.
              </Feature>
            </div>
          </div>
          <Photo name="delivery" alt="Livraison d'œufs à moto au lever du jour" className="aspect-[4/5]" caption="Livraison tôt le matin" accent="rouge" />
        </Container>
      </Section>

      <Section id="client-regulier">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Photo name="prospecting" alt="Le promoteur note les besoins d'une restauratrice" className="aspect-[4/3]" caption="Vos besoins notés chaque semaine" accent="vert" pos="center 35%" />
          <div>
            <SectionTitle
              eyebrow="Devenir client régulier"
              accent="vert"
              title="Chaque plateau a déjà son acheteur."
              intro="Le promoteur visite les points de vente, note leurs besoins hebdomadaires et obtient un engagement de commande régulière. Ainsi, dès les premiers œufs, chaque plateau trouve son acheteur."
            />
            <ol className="mt-8 space-y-3">
              {[
                { icon: NotebookPen, t: 'Vous indiquez vos besoins de la semaine', a: 'rouge' as Accent },
                { icon: Handshake, t: 'Nous convenons ensemble d’une commande régulière', a: 'vert' as Accent },
                { icon: Truck, t: 'Vos plateaux sont livrés selon le rythme choisi', a: 'bleu' as Accent },
              ].map((s, i) => (
                <li key={s.t} className="flex items-center gap-4 rounded-[18px] border border-ink/10 p-4">
                  <IconChip icon={s.icon} accent={s.a} />
                  <span className="text-[15.5px] font-medium">
                    <span className={`mr-1.5 font-display font-extrabold ${A[s.a].text}`}>{i + 1}.</span>
                    {s.t}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <StatCard value="30" unit="plateaux" label="livrés chaque semaine à des clients réguliers" accent="vert" />
              <StatCard value="4" unit="catégories" label="de clients, pour vendre chaque jour" accent="bleu" variant="soft" />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to="/commander" icon={ShoppingBasket}>
                Passer commande
              </Btn>
              <Btn href={whatsappUrl('Bonjour PONTE PLUS BÉNIN, je souhaite devenir client régulier.')} external variant="green" icon={MessageCircle}>
                Écrire sur WhatsApp
              </Btn>
              <Btn to="/qualite" variant="outline" icon={ArrowRight} iconRight>
                Notre qualité
              </Btn>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
