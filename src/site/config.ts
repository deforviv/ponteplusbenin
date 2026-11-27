/** Farm contact details used across the site. */
export const CONTACT = {
  phones: [
    { label: '+229 01 54 37 80 92', tel: '+2290154378092' },
    { label: '+229 01 63 98 88 38', tel: '+2290163988838' },
  ],
  whatsapp: '2290154378092',
  whatsappLabel: '+229 01 54 37 80 92',
  city: 'Parakou, Nord-Bénin',
}

export const whatsappUrl = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

export const WA_HELLO = 'Bonjour PONTE PLUS BÉNIN, je souhaite commander des œufs.'

export const NAV = [
  { to: '/', label: 'Accueil' },
  { to: '/services', label: 'Nos services' },
  { to: '/notre-ferme', label: 'Notre ferme' },
  { to: '/qualite', label: 'Qualité' },
]
