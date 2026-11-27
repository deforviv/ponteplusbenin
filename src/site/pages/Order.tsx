import { useState, type FormEvent, type ReactNode } from 'react'
import { Clock, MapPin, MessageCircle, Minus, Phone, Plus, Truck, Wallet } from 'lucide-react'
import { CONTACT, PLATEAU_PRICE, whatsappUrl } from '../config'
import { A, Container, Eyebrow, IconChip, Photo, Section, TriBar, fcfa, type Accent } from '../ui'

const CLIENTS = ['Ménage', 'Boutique ou supérette', 'Restaurant, maquis ou hôtel', 'Boulangerie ou pâtisserie', 'Revendeuse']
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

function buildMessage(f: Form, total: number) {
  const lines: (string | null)[] = [
    'Bonjour PONTE PLUS BÉNIN,',
    'Je souhaite commander des œufs.',
    '',
    `• Client : ${f.client}`,
    `• Quantité : ${f.plateaux} plateau${f.plateaux > 1 ? 'x' : ''} de 30 œufs (${f.plateaux * 30} œufs)`,
    `• Fréquence : ${f.frequence}`,
    f.mode === 'livraison' ? `• Livraison : ${f.moment.toLowerCase()}, ${f.quartier.trim()}` : '• Retrait à la ferme',
    `• Nom : ${f.nom.trim()}`,
    f.telephone.trim() ? `• Téléphone : ${f.telephone.trim()}` : null,
    `• Estimation : ${fcfa(total)} FCFA par commande (prix moyen de ${fcfa(PLATEAU_PRICE)} FCFA le plateau)`,
    f.message.trim() ? `\n${f.message.trim()}` : null,
  ]
  return lines.filter((l) => l !== null).join('\n')
}

function Field({ label, htmlFor, hint, error, children }: { label: string; htmlFor?: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-[14px] font-semibold text-ink">
        {label}
        {hint && <span className="ml-1.5 font-normal text-ink/50">{hint}</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p className="mt-1.5 text-[13px] font-medium text-rouge" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function Choice({ options, value, onChange, name, accent }: { options: string[]; value: string; onChange: (v: string) => void; name: string; accent: Accent }) {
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
            className={`rounded-full border px-4 py-2.5 text-[14px] font-medium transition-colors ${
              on ? `${A[accent].bg} border-transparent text-white` : 'border-ink/15 bg-white text-ink/75 hover:border-ink/35'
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
  'w-full rounded-[14px] border border-ink/15 bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-bleu focus:ring-2 focus:ring-bleu/20'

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
    nom: f.nom.trim() ? '' : 'Indiquez votre nom.',
    quartier: f.mode === 'livraison' && !f.quartier.trim() ? 'Indiquez votre quartier ou votre adresse de livraison.' : '',
  }
  const valid = !errors.nom && !errors.quartier
  const total = f.plateaux * PLATEAU_PRICE
  const perWeek = f.frequence === 'Chaque semaine' ? total : f.frequence === 'Deux fois par semaine' ? total * 2 : null

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    if (!valid) return
    window.open(whatsappUrl(buildMessage(f, total)), '_blank', 'noopener,noreferrer')
  }

  const clampPlateaux = (n: number) => set('plateaux', Math.max(1, Math.min(100, Number.isFinite(n) ? Math.round(n) : 1)))

  return (
    <>
      <section className="bg-paper">
        <Container className="py-16 sm:py-20">
          <Eyebrow accent="rouge">Commander</Eyebrow>
          <h1 className="mt-4 max-w-[760px] font-display text-[42px] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-[60px]">
            Commandez vos plateaux d'œufs frais.
          </h1>
          <TriBar className="mt-6 h-[6px] w-36 rounded-full" />
          <p className="mt-6 max-w-[620px] text-[17px] leading-[1.7] text-ink/70">
            Indiquez vos besoins : votre commande est préparée automatiquement et envoyée à la ferme par WhatsApp. Vous pouvez aussi appeler directement.
          </p>
        </Container>
      </section>

      <Section className="!pt-12">
        <Container className="grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          <form onSubmit={onSubmit} noValidate className="space-y-8 rounded-[26px] border border-ink/10 p-6 sm:p-8">
            <Field label="Vous êtes">
              <Choice name="Type de client" options={CLIENTS} value={f.client} onChange={(v) => set('client', v)} accent="bleu" />
            </Field>

            <div className="grid gap-8 sm:grid-cols-[auto_1fr]">
              <Field label="Nombre de plateaux" htmlFor="plateaux" hint="(30 œufs)">
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => clampPlateaux(f.plateaux - 1)} aria-label="Retirer un plateau" className="grid size-12 place-items-center rounded-[14px] border border-ink/15 hover:border-ink/35">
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
                    className={`${input} tnum w-20 text-center font-display text-[20px] font-bold`}
                  />
                  <button type="button" onClick={() => clampPlateaux(f.plateaux + 1)} aria-label="Ajouter un plateau" className="grid size-12 place-items-center rounded-[14px] border border-ink/15 hover:border-ink/35">
                    <Plus size={18} />
                  </button>
                </div>
              </Field>
              <Field label="Fréquence">
                <Choice name="Fréquence" options={FREQUENCIES} value={f.frequence} onChange={(v) => set('frequence', v)} accent="vert" />
              </Field>
            </div>

            <Field label="Réception">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { v: 'livraison' as const, t: 'Livraison', d: 'Tôt le matin ou en fin de journée', icon: Truck, a: 'rouge' as Accent },
                  { v: 'retrait' as const, t: 'Retrait à la ferme', d: 'Vente directe sur place', icon: MapPin, a: 'vert' as Accent },
                ].map((o) => {
                  const on = f.mode === o.v
                  return (
                    <button
                      key={o.v}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => set('mode', o.v)}
                      className={`flex items-center gap-3 rounded-[18px] border-2 p-4 text-left transition-colors ${on ? `${A[o.a].border} ${A[o.a].soft}` : 'border-ink/10 hover:border-ink/25'}`}
                    >
                      <IconChip icon={o.icon} accent={o.a} size={40} />
                      <span>
                        <span className="block font-display text-[16px] font-bold">{o.t}</span>
                        <span className="block text-[13px] text-ink/60">{o.d}</span>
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
                    placeholder="Ex. : quartier, rue, repère"
                    aria-invalid={submitted && !!errors.quartier}
                    className={input}
                  />
                </Field>
                <Field label="Moment de livraison">
                  <Choice name="Moment de livraison" options={MOMENTS} value={f.moment} onChange={(v) => set('moment', v)} accent="rouge" />
                </Field>
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Votre nom" htmlFor="nom" error={submitted ? errors.nom : ''}>
                <input id="nom" value={f.nom} onChange={(e) => set('nom', e.target.value)} autoComplete="name" aria-invalid={submitted && !!errors.nom} className={input} />
              </Field>
              <Field label="Téléphone" htmlFor="telephone" hint="(facultatif)">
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

            <Field label="Message" htmlFor="message" hint="(facultatif)">
              <textarea
                id="message"
                rows={3}
                value={f.message}
                onChange={(e) => set('message', e.target.value)}
                placeholder="Une précision sur votre commande ?"
                className={`${input} resize-y`}
              />
            </Field>

            <div className="flex flex-col gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] leading-snug text-ink/55">
                WhatsApp s'ouvre avec votre commande prête à envoyer au {CONTACT.whatsappLabel}.
              </p>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-vert px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-vert-deep"
              >
                <MessageCircle size={18} />
                Envoyer sur WhatsApp
              </button>
            </div>
          </form>

          <aside className="space-y-5 lg:sticky lg:top-[96px]">
            <div className="rounded-[26px] bg-ink p-6 text-white sm:p-7">
              <div className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/55">Votre commande</div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <div className="tnum font-display text-[44px] font-extrabold leading-none">{f.plateaux}</div>
                  <div className="mt-1 text-[14px] text-white/65">
                    plateau{f.plateaux > 1 ? 'x' : ''} · {f.plateaux * 30} œufs
                  </div>
                </div>
                <div className="text-right">
                  <div className="tnum font-display text-[26px] font-extrabold leading-none text-[#7CF5B4]">{fcfa(total)}</div>
                  <div className="mt-1 text-[13px] text-white/65">FCFA par commande</div>
                </div>
              </div>
              {perWeek !== null && (
                <div className="mt-4 rounded-[14px] bg-white/[0.07] px-4 py-3 text-[14px] text-white/80">
                  Soit environ <b className="tnum text-white">{fcfa(perWeek)} FCFA</b> par semaine.
                </div>
              )}
              <ul className="mt-5 space-y-2 text-[14px] text-white/75">
                <li>• {f.client}</li>
                <li>• {f.frequence}</li>
                <li>• {f.mode === 'livraison' ? `Livraison ${f.moment.toLowerCase()}` : 'Retrait à la ferme'}</li>
              </ul>
              <p className="mt-5 border-t border-white/10 pt-4 text-[12.5px] leading-snug text-white/50">
                Estimation sur la base du prix moyen de {fcfa(PLATEAU_PRICE)} FCFA le plateau de 30 œufs. Le prix final est confirmé par la ferme.
              </p>
            </div>

            <div className="rounded-[26px] border border-ink/10 p-6">
              <div className="text-[12px] font-bold uppercase tracking-[0.18em] text-ink/50">Appeler la ferme</div>
              <ul className="mt-4 space-y-3">
                {CONTACT.phones.map((p, i) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="flex items-center gap-3 rounded-[16px] bg-paper px-4 py-3 transition-colors hover:bg-bleu-soft">
                      <IconChip icon={Phone} accent={i ? 'bleu' : 'rouge'} size={38} />
                      <span className="tnum font-display text-[17px] font-bold">{p.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-2 text-[14px] text-ink/65">
                <MapPin size={16} className="text-rouge" />
                {CONTACT.city}
              </div>
            </div>

            <Photo name="mobile-money" alt="Un client paie une commande d'œufs à la livraison" className="aspect-[4/3]" caption="Paiement à la livraison" accent="vert" pos="center 40%" />
          </aside>
        </Container>
      </Section>

      <Section tone="paper">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow accent="bleu">Questions fréquentes</Eyebrow>
            <h2 className="mt-3 font-display text-[32px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[42px]">Bon à savoir avant de commander.</h2>
            <div className="mt-8 grid gap-3">
              {[
                { icon: Clock, t: 'Livraison tôt le matin ou en fin de journée', a: 'rouge' as Accent },
                { icon: Wallet, t: 'Paiement à la livraison', a: 'vert' as Accent },
              ].map((x) => (
                <div key={x.t} className="flex items-center gap-3 rounded-[16px] bg-white p-4 text-[15px] font-medium">
                  <IconChip icon={x.icon} accent={x.a} size={38} />
                  {x.t}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            {[
              {
                q: 'Comment les œufs sont-ils livrés ?',
                a: 'Les livraisons se font tôt le matin ou en fin de journée, quand il fait moins chaud, avec des plateaux calés dans des caisses. Les ménages et les revendeuses peuvent aussi acheter directement à la ferme.',
              },
              {
                q: 'Quand dois-je payer ?',
                a: "Le paiement s'effectue à la livraison. Les clients réguliers de longue date peuvent bénéficier d'un règlement hebdomadaire.",
              },
              {
                q: 'Les œufs sont-ils vraiment frais ?',
                a: "Les œufs sont ramassés trois fois par jour, triés le jour même et rangés dans une pièce fraîche et ombragée. Ils passent du nid à la livraison en moins de 24 heures, et seuls les œufs propres et intacts sont vendus.",
              },
              {
                q: 'Je suis une boutique ou un restaurant : puis-je commander chaque semaine ?',
                a: 'Oui. La ferme note vos besoins hebdomadaires et convient avec vous d’une commande régulière : livraison deux fois par semaine pour les boutiques, selon commande pour les restaurants, chaque semaine pour les boulangeries.',
              },
              {
                q: 'Comment sont soignées les poules ?',
                a: 'Un vétérinaire suit le lot et vaccine notamment contre les maladies de Newcastle et de Gumboro. Des règles de biosécurité (pédiluve, accès limité, litière sèche, cahier de santé) sont appliquées chaque jour.',
              },
            ].map((x) => (
              <details key={x.q} className="group rounded-[18px] bg-white p-5 open:shadow-[0_8px_24px_rgb(12_16_32/0.06)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                  {x.q}
                  <Plus size={18} className="shrink-0 text-bleu transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-[15px] leading-[1.7] text-ink/70">{x.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
