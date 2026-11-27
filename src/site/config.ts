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

export const PLATEAU_PRICE = 2200

export const whatsappUrl = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

export const PDF_URL = `${import.meta.env.BASE_URL}PONTE-PLUS-BENIN.pdf`

export const NAV = [
  { to: '/', label: 'Accueil' },
  { to: '/la-ferme', label: 'La ferme' },
  { to: '/nos-oeufs', label: 'Nos œufs' },
  { to: '/qualite', label: 'Qualité & santé' },
  { to: '/le-projet', label: 'Le projet' },
]
