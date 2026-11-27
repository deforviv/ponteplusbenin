import { useState, type FormEvent, type ReactNode } from 'react'
import { Clock, MapPin, MessageCircle, Minus, Phone, Plus, Truck, Wallet } from 'lucide-react'
import { CONTACT, whatsappUrl } from '../config'
import { Accent, AuroraHero, Badge, Container, FloatChip, GlassCard, Glow, IconTile, Photo, Section, Title, type TileTone } from '../ui'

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
      <label htmlFor={htmlFor} className="block text-[14.5px] font-semibold text-night">
        {label}
        {hint && <span className="ml-1.5 font-normal text-night/45">{hint}</span>}
      </label>
      <div className="mt-2.5">{children}</div>
      {error && (
        <p className="mt-1.5 text-[13px] font-medium text-rouge" role="alert">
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
            className={`rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors ${
              on ? 'bg-night text-white shadow-[0_8px_20px_-8px_rgb(11_16_51/0.6)]' : 'bg-white/80 text-night/75 ring-1 ring-night/10 hover:ring-night/25'
            }`}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

const input =
  'w-full rounded-[16px] border border-night/10 bg-white/85 px-4 py-3.5 text-[15px] text-night outline-none transition placeholder:text-night/35 focus:border-bleu focus:ring-4 focus:ring-bleu/15'

const FAQ = [
  {
    q: 'Comment vos œufs me sont-ils livrés ?',
    a: 'Nous vous livrons tôt le matin ou en fin de journée, quand il fait moins chaud, avec des plateaux calés dans des caisses. Vous pouvez aussi venir les chercher directement à la ferme.',
  },
  { q: 'Quand dois-je payer ?', a: 'Vous payez à la livraison. Si vous êtes un client fidèle de longue date, un règlement chaque semaine est possible.' },
  {
    q: 'Vos œufs sont-ils vraiment frais ?',
    a: 'Oui. Nous les ramassons trois fois par jour, les trions le jour même et les rangeons au frais. Ils passent du nid à votre table en moins de 24 heures, et seuls les œufs propres et intacts vous sont vendus.',
  },
  {
    q: 'Je tiens une boutique ou un restaurant : puis-je commander chaque semaine ?',
    a: 'Bien sûr. Indiquez-nous vos besoins de la semaine et nous mettons en place une commande régulière : vos plateaux vous sont réservés et livrés au rythme choisi.',
  },
  { q: 'Proposez-vous d’autres produits que les œufs ?', a: 'Oui : des poules de réforme, vendues pour leur viande, ainsi que des fientes et du compost pour vos jardins et vos champs.' },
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

  return (
    <>
      <AuroraHero
        badge="Commander"
        title={
          <>
            Commandez <Accent light>en quelques secondes.</Accent>
          </>
        }
        lead="Indiquez vos besoins : nous préparons votre message et vous l’envoyez par WhatsApp. Vous préférez parler ? Appelez-nous."
      />

      <Section tone="dawn" className="!pt-0">
        <Glow className="-left-40 top-40 size-[460px]" color="#a9b8ff" />
        <Glow className="-right-40 bottom-40 size-[460px]" color="#ffc9a8" />
        <Container className="relative -mt-14 grid items-start gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <GlassCard className="p-6 sm:p-9">
            <form onSubmit={onSubmit} noValidate className="space-y-8">
              <Field label="Vous êtes">
                <Choice name="Type de client" options={CLIENTS} value={f.client} onChange={(v) => set('client', v)} />
              </Field>

              <div className="grid gap-8 sm:grid-cols-[auto_1fr]">
                <Field label="Nombre de plateaux" htmlFor="plateaux" hint="(30 œufs)">
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => clampPlateaux(f.plateaux - 1)} aria-label="Retirer un plateau" className="grid size-12 place-items-center rounded-full bg-white ring-1 ring-night/10 hover:ring-night/25">
                      <Minus size={18} />
                    </button>
                    <input
                      id="plateaux"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={100}
                      value={f.plateaux}
                      onChange={(e) => clampPlateaux(Number(e.target.value))}
                      className={`${input} tnum w-20 text-center text-[20px] font-semibold`}
                    />
                    <button type="button" onClick={() => clampPlateaux(f.plateaux + 1)} aria-label="Ajouter un plateau" className="grid size-12 place-items-center rounded-full bg-white ring-1 ring-night/10 hover:ring-night/25">
                      <Plus size={18} />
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
                    { v: 'livraison' as const, t: 'Livraison', d: 'Tôt le matin ou en fin de journée', icon: Truck, tone: 'peach' as TileTone },
                    { v: 'retrait' as const, t: 'À la ferme', d: 'Vous venez chercher vos œufs', icon: MapPin, tone: 'green' as TileTone },
                  ].map((o) => {
                    const on = f.mode === o.v
                    return (
                      <button
                        key={o.v}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => set('mode', o.v)}
                        className={`flex items-center gap-3.5 rounded-[20px] p-4 text-left transition ${on ? 'bg-white shadow-[0_14px_30px_-18px_rgb(35_64_255/0.55)] ring-2 ring-bleu' : 'bg-white/60 ring-1 ring-night/10 hover:ring-night/25'}`}
                      >
                        <IconTile icon={o.icon} tone={o.tone} size={42} />
                        <span>
                          <span className="block text-[16px] font-semibold">{o.t}</span>
                          <span className="block text-[13px] text-night/55">{o.d}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </Field>

              {f.mode === 'livraison' && (
                <div className="grid gap-6 sm:grid-cols-2">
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

              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Votre nom" htmlFor="nom" error={submitted ? errors.nom : ''}>
                  <input id="nom" value={f.nom} onChange={(e) => set('nom', e.target.value)} autoComplete="name" aria-invalid={submitted && !!errors.nom} className={input} />
                </Field>
                <Field label="Votre téléphone" htmlFor="telephone" hint="(facultatif)">
                  <input id="telephone" type="tel" value={f.telephone} onChange={(e) => set('telephone', e.target.value)} autoComplete="tel" placeholder="+229 …" className={input} />
                </Field>
              </div>

              <Field label="Votre message" htmlFor="message" hint="(facultatif)">
                <textarea id="message" rows={3} value={f.message} onChange={(e) => set('message', e.target.value)} placeholder="Une précision sur votre commande ?" className={`${input} resize-y`} />
              </Field>

              <div className="flex flex-col gap-4 border-t border-night/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[340px] text-[13.5px] leading-snug text-night/55">WhatsApp s’ouvre avec votre commande prête à envoyer au {CONTACT.whatsappLabel}.</p>
                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-vert py-1.5 pl-6 pr-1.5 text-[15px] font-semibold text-white transition-colors hover:bg-vert-deep"
                >
                  <span className="py-2">Envoyer sur WhatsApp</span>
                  <span className="grid size-10 place-items-center rounded-full bg-white/20">
                    <MessageCircle size={18} />
                  </span>
                </button>
              </div>
            </form>
          </GlassCard>

          <aside className="space-y-5 lg:sticky lg:top-[100px]">
            <div className="bg-aurora relative overflow-hidden rounded-[28px] p-6 text-white shadow-[0_30px_60px_-30px_rgb(74_53_255/0.7)]">
              <div className="text-[13px] font-medium text-white/75">Votre commande</div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="tnum text-[52px] font-semibold leading-none tracking-[-0.04em]">{f.plateaux}</span>
                <span className="text-[15px] text-white/80">plateau{f.plateaux > 1 ? 'x' : ''} de 30 œufs</span>
              </div>
              <ul className="mt-5 space-y-2">
                {[f.client, f.frequence, f.mode === 'livraison' ? `Livraison ${f.moment.toLowerCase()}` : 'À la ferme'].map((t) => (
                  <li key={t} className="glass-dark rounded-full px-4 py-2 text-[14px]">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <GlassCard className="p-6">
              <div className="text-[13px] font-medium text-night/55">Vous préférez nous appeler ?</div>
              <ul className="mt-4 space-y-3">
                {CONTACT.phones.map((p, i) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="flex items-center gap-3 rounded-[18px] bg-white/80 p-3 ring-1 ring-night/[0.06] transition hover:ring-bleu/40">
                      <IconTile icon={Phone} tone={i ? 'pink' : 'blue'} size={40} />
                      <span className="tnum whitespace-nowrap text-[16.5px] font-semibold">{p.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-2 text-[14px] text-night/60">
                <MapPin size={16} className="text-rouge" />
                {CONTACT.city}
              </div>
            </GlassCard>

            <div className="relative">
              <Photo name="cover" alt="Plateaux d'œufs frais" className="aspect-[4/3]" pos="60% center" />
              <FloatChip icon={Wallet} tone="green" title="Paiement à la livraison" className="bottom-3 left-3" />
            </div>
          </aside>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge>Questions fréquentes</Badge>
            <Title className="mt-5">
              Bon à savoir <Accent>avant de commander.</Accent>
            </Title>
            <div className="mt-8 grid gap-3">
              <div className="flex items-center gap-3 rounded-[20px] bg-mist p-4 text-[15px] font-medium">
                <IconTile icon={Clock} tone="peach" size={40} />
                Livraison tôt le matin ou en fin de journée
              </div>
              <div className="flex items-center gap-3 rounded-[20px] bg-mist p-4 text-[15px] font-medium">
                <IconTile icon={Wallet} tone="green" size={40} />
                Paiement à la livraison
              </div>
            </div>
          </div>
          <div className="space-y-3">
            {FAQ.map((x) => (
              <details key={x.q} className="group rounded-[22px] bg-mist p-5 transition open:bg-white open:shadow-[0_20px_44px_-28px_rgb(11_16_51/0.4)] open:ring-1 open:ring-night/[0.06]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                  {x.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-bleu transition-transform group-open:rotate-45">
                    <Plus size={17} />
                  </span>
                </summary>
                <p className="mt-3 pr-10 text-[15px] leading-[1.7] text-night/65">{x.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
