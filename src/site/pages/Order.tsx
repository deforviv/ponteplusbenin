import { useState, type FormEvent, type ReactNode } from 'react'
import { Clock, MapPin, MessageCircle, Minus, Phone, Plus, Truck, Wallet } from 'lucide-react'
import { CONTACT, whatsappUrl } from '../config'
import { Btn, Container, Eyebrow, Faq, Heading, HeroSlider, Lead, Section, type Slide } from '../ui'

const SLIDES: Slide[] = [
  {
    image: 'new-market',
    alt: 'Une marchande vend des plateaux d’œufs à une cliente au marché, au coucher du soleil',
    pos: 'center 50%',
    mobilePos: '35% center',
    eyebrow: 'Commander',
    title: 'Vos œufs frais, en quelques secondes.',
    text: 'Indiquez vos besoins : nous préparons votre message, vous l’envoyez sur WhatsApp.',
  },
  {
    image: 'new-order',
    alt: 'Un homme commande sur son téléphone, assis dans son salon, un plateau d’œufs sur la table',
    pos: 'center 40%',
    mobilePos: '65% center',
    eyebrow: 'Sur WhatsApp',
    title: 'Votre commande, prête à envoyer.',
    text: 'Pas de compte à créer : un message WhatsApp suffit pour commander.',
  },
  {
    image: 'new-handover',
    alt: 'Un livreur remet une caisse de plateaux d’œufs à une commerçante devant sa boutique',
    pos: 'center 40%',
    mobilePos: '60% center',
    eyebrow: 'Livraison',
    title: 'Livrée chez vous, payée à la livraison.',
    text: 'Tôt le matin ou en fin de journée, ou à retirer directement à la ferme.',
  },
]

const CLIENTS = ['Particulier', 'Boutique ou supérette', 'Restaurant, maquis ou hôtel', 'Boulangerie ou pâtisserie', 'Revendeuse']
const FREQUENCIES = ['Une seule fois', 'Chaque semaine', 'Deux fois par semaine', 'Selon mes besoins']
const MOMENTS = ['Tôt le matin', 'En fin de journée']

type Form = {
  client: string
  plateaux: number
  frequence: string
  mode: 'livraison' | 'retrait'
  moment: string
  nom: string
  telephone: string
  quartier: string
  message: string
}

function buildMessage(f: Form) {
  const lines: (string | null)[] = [
    'Bonjour PONTE PLUS BÉNIN,',
    'Je souhaite commander des œufs.',
    '',
    `• Je suis : ${f.client}`,
    `• Quantité : ${f.plateaux} plateau${f.plateaux > 1 ? 'x' : ''} de 30 œufs`,
    `• Fréquence : ${f.frequence}`,
    f.mode === 'livraison' ? `• Livraison ${f.moment.toLowerCase()} : ${f.quartier.trim()}` : '• Je viens chercher ma commande à la ferme',
    `• Nom : ${f.nom.trim()}`,
    f.telephone.trim() ? `• Téléphone : ${f.telephone.trim()}` : null,
    f.message.trim() ? `\n${f.message.trim()}` : null,
  ]
  return lines.filter((l) => l !== null).join('\n')
}

function Field({ label, htmlFor, hint, error, children }: { label: string; htmlFor?: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-[12px] font-semibold uppercase tracking-[0.16em]">
        {label}
        {hint && <span className="ml-2 font-medium normal-case tracking-normal text-noir/45">{hint}</span>}
      </label>
      <div className="mt-3">{children}</div>
      {error && (
        <p className="mt-2 text-[13px] font-medium text-carmin" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function Choice({ options, value, onChange, name }: { options: string[]; value: string; onChange: (v: string) => void; name: string }) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = o === value
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o)}
            className={`h-11 border px-4 text-[14px] transition-colors ${on ? 'border-noir bg-noir text-white' : 'border-noir/20 bg-white text-noir/80 hover:border-noir'}`}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

const control =
  'h-12 border border-noir/20 bg-white px-4 text-[15px] text-noir outline-none transition-colors placeholder:text-noir/35 focus:border-noir focus:ring-1 focus:ring-noir'
const input = `${control} w-full`

const FAQ = [
  {
    q: 'Comment vos œufs me sont-ils livrés ?',
    a: 'Nous vous livrons tôt le matin ou en fin de journée, quand il fait moins chaud, avec des plateaux calés dans des caisses. Vous pouvez aussi venir les chercher directement à la ferme.',
  },
  {
    q: 'Quand dois-je payer ?',
    a: 'Vous payez à la livraison. Si vous êtes un client fidèle de longue date, un règlement chaque semaine est possible.',
  },
  {
    q: 'Vos œufs sont-ils vraiment frais ?',
    a: 'Oui. Nous les ramassons trois fois par jour, les trions le jour même et les rangeons au frais. Ils passent du nid à votre table en moins de 24 heures, et seuls les œufs propres et intacts vous sont vendus.',
  },
  {
    q: 'Je tiens une boutique ou un restaurant : puis-je commander chaque semaine ?',
    a: 'Bien sûr. Indiquez-nous vos besoins de la semaine et nous mettons en place une commande régulière : vos plateaux vous sont réservés et livrés au rythme choisi.',
  },
  {
    q: 'Proposez-vous d’autres produits que les œufs ?',
    a: 'Oui : des poules de réforme, vendues pour leur viande, ainsi que des fientes et du compost pour vos jardins et vos champs.',
  },
]

export default function Order() {
  const [f, setF] = useState<Form>({
    client: CLIENTS[0],
    plateaux: 2,
    frequence: FREQUENCIES[1],
    mode: 'livraison',
    moment: MOMENTS[0],
    nom: '',
    telephone: '',
    quartier: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }))

  const errors = {
    nom: f.nom.trim() ? '' : 'Merci d’indiquer votre nom.',
    quartier: f.mode === 'livraison' && !f.quartier.trim() ? 'Merci d’indiquer votre quartier ou votre adresse de livraison.' : '',
  }
  const valid = !errors.nom && !errors.quartier

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    if (!valid) return
    window.open(whatsappUrl(buildMessage(f)), '_blank', 'noopener,noreferrer')
  }

  const clampPlateaux = (n: number) => set('plateaux', Math.max(1, Math.min(100, Number.isFinite(n) ? Math.round(n) : 1)))
  const step = 'grid size-12 place-items-center border border-noir/20 bg-white transition-colors hover:border-noir'

  return (
    <>
      <HeroSlider size="short" label="Commander" slides={SLIDES} />

      <Section tone="pierre" id="formulaire">
        <Container>
          <div className="max-w-[760px]">
            <Eyebrow className="opacity-70">Votre commande</Eyebrow>
            <Heading className="mt-4">Dites-nous ce qu’il vous faut.</Heading>
            <Lead className="mt-5">Remplissez ce formulaire : WhatsApp s’ouvre avec votre commande prête à envoyer. Vous préférez parler ? Appelez-nous.</Lead>
          </div>

          <div className="mt-14 grid items-start gap-5 lg:grid-cols-[1.35fr_0.65fr]">
            <form onSubmit={onSubmit} noValidate className="space-y-9 bg-white p-6 sm:p-10">
              <Field label="Vous êtes">
                <Choice name="Type de client" options={CLIENTS} value={f.client} onChange={(v) => set('client', v)} />
              </Field>

              <div className="grid gap-9 sm:grid-cols-[auto_1fr]">
                <Field label="Nombre de plateaux" htmlFor="plateaux" hint="(30 œufs)">
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => clampPlateaux(f.plateaux - 1)} aria-label="Retirer un plateau" className={step}>
                      <Minus size={18} strokeWidth={1.5} />
                    </button>
                    <input
                      id="plateaux"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={100}
                      value={f.plateaux}
                      onChange={(e) => clampPlateaux(Number(e.target.value))}
                      className={`${control} tnum w-20 text-center text-[20px]`}
                    />
                    <button type="button" onClick={() => clampPlateaux(f.plateaux + 1)} aria-label="Ajouter un plateau" className={step}>
                      <Plus size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                </Field>
                <Field label="Fréquence">
                  <Choice name="Fréquence" options={FREQUENCIES} value={f.frequence} onChange={(v) => set('frequence', v)} />
                </Field>
              </div>

              <Field label="Réception">
                <div role="radiogroup" aria-label="Réception" className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      v: 'livraison' as const,
                      t: 'Livraison',
                      d: 'Tôt le matin ou en fin de journée',
                      icon: Truck,
                    },
                    {
                      v: 'retrait' as const,
                      t: 'À la ferme',
                      d: 'Vous venez chercher vos œufs',
                      icon: MapPin,
                    },
                  ].map((o) => {
                    const on = f.mode === o.v
                    return (
                      <button
                        key={o.v}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => set('mode', o.v)}
                        className={`flex items-center gap-4 border p-5 text-left transition-colors ${
                          on ? 'border-noir bg-noir text-white' : 'border-noir/20 bg-white hover:border-noir'
                        }`}
                      >
                        <o.icon size={24} strokeWidth={1.5} aria-hidden className="shrink-0" />
                        <span>
                          <span className="block text-[17px]">{o.t}</span>
                          <span className={`block text-[13.5px] ${on ? 'text-white/70' : 'text-noir/55'}`}>{o.d}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </Field>

              {f.mode === 'livraison' && (
                <div className="grid gap-9 sm:grid-cols-2">
                  <Field label="Quartier ou adresse" htmlFor="quartier" error={submitted ? errors.quartier : ''}>
                    <input
                      id="quartier"
                      value={f.quartier}
                      onChange={(e) => set('quartier', e.target.value)}
                      placeholder="Quartier, rue, point de repère"
                      aria-invalid={submitted && !!errors.quartier}
                      className={input}
                    />
                  </Field>
                  <Field label="Moment de livraison">
                    <Choice name="Moment de livraison" options={MOMENTS} value={f.moment} onChange={(v) => set('moment', v)} />
                  </Field>
                </div>
              )}

              <div className="grid gap-9 sm:grid-cols-2">
                <Field label="Votre nom" htmlFor="nom" error={submitted ? errors.nom : ''}>
                  <input id="nom" value={f.nom} onChange={(e) => set('nom', e.target.value)} autoComplete="name" aria-invalid={submitted && !!errors.nom} className={input} />
                </Field>
                <Field label="Votre téléphone" htmlFor="telephone" hint="(facultatif)">
                  <input
                    id="telephone"
                    type="tel"
                    value={f.telephone}
                    onChange={(e) => set('telephone', e.target.value)}
                    autoComplete="tel"
                    placeholder="+229 …"
                    className={input}
                  />
                </Field>
              </div>

              <Field label="Votre message" htmlFor="message" hint="(facultatif)">
                <textarea
                  id="message"
                  rows={3}
                  value={f.message}
                  onChange={(e) => set('message', e.target.value)}
                  placeholder="Une précision sur votre commande ?"
                  className={`${input} h-auto resize-y py-3`}
                />
              </Field>

              <div className="flex flex-col gap-5 border-t border-noir/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[340px] text-[13.5px] leading-snug text-noir/55">WhatsApp s’ouvre avec votre commande prête à envoyer au {CONTACT.whatsappLabel}.</p>
                <Btn type="submit" variant="whatsapp" icon={MessageCircle}>
                  Envoyer sur WhatsApp
                </Btn>
              </div>
            </form>

            <aside className="grid gap-5 lg:sticky lg:top-24">
              <div className="bg-nuit p-7 text-white sm:p-8">
                <Eyebrow className="text-white/65">Récapitulatif</Eyebrow>
                <div className="mt-5 flex items-baseline gap-3">
                  <span className="tnum text-[60px] font-light leading-none tracking-[-0.04em]">{f.plateaux}</span>
                  <span className="text-[15px] text-white/75">plateau{f.plateaux > 1 ? 'x' : ''} de 30 œufs</span>
                </div>
                <ul className="mt-7 border-t border-white/20">
                  {[f.client, f.frequence, f.mode === 'livraison' ? `Livraison ${f.moment.toLowerCase()}` : 'À retirer à la ferme'].map((t) => (
                    <li key={t} className="border-b border-white/20 py-3 text-[15px]">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-7 sm:p-8">
                <Eyebrow className="text-noir/55">Vous préférez nous appeler ?</Eyebrow>
                <ul className="mt-5 border-t border-noir/15">
                  {CONTACT.phones.map((p) => (
                    <li key={p.tel}>
                      <a href={`tel:${p.tel}`} className="group flex items-center justify-between gap-4 border-b border-noir/15 py-4">
                        <span className="tnum whitespace-nowrap text-[19px] font-light">{p.label}</span>
                        <Phone size={18} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:-rotate-12" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-center gap-2.5 text-[14px] text-noir/60">
                  <MapPin size={16} strokeWidth={1.5} aria-hidden />
                  {CONTACT.city}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="bg-jaune p-6">
                  <Clock size={24} strokeWidth={1.5} aria-hidden />
                  <p className="mt-8 text-[15px] leading-[1.4]">Livraison tôt le matin ou en fin de journée</p>
                </div>
                <div className="bg-sauge p-6 text-white">
                  <Wallet size={24} strokeWidth={1.5} aria-hidden />
                  <p className="mt-8 text-[15px] leading-[1.4]">Paiement à la livraison</p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow className="opacity-70">Questions fréquentes</Eyebrow>
            <Heading className="mt-4">Bon à savoir avant de commander.</Heading>
          </div>
          <Faq items={FAQ} />
        </Container>
      </Section>
    </>
  )
}
