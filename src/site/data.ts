import { Bird, CalendarCheck, Egg, Sprout, Store, Truck, type LucideIcon } from 'lucide-react'
import type { Tone } from './ui'

/** The farm's services, shown on the home page and in the footer, detailed on /services. */
export const SERVICES: {
  id: string
  icon: LucideIcon
  tone: Tone
  title: string
  text: string
}[] = [
  {
    id: 'oeufs',
    icon: Egg,
    tone: 'jaune',
    title: 'Œufs frais en plateaux',
    text: 'Des plateaux de 30 œufs frais, propres et triés, pour toute votre famille.',
  },
  {
    id: 'professionnels',
    icon: Truck,
    tone: 'nuit',
    title: 'Livraison aux professionnels',
    text: 'Boutiques, restaurants, maquis, hôtels et boulangeries : nous vous livrons au rythme de votre activité.',
  },
  {
    id: 'ferme',
    icon: Store,
    tone: 'sauge',
    title: 'Vente directe à la ferme',
    text: 'Venez chercher vos œufs chez nous, à Parakou : idéal pour les familles et les revendeuses.',
  },
  {
    id: 'reguliere',
    icon: CalendarCheck,
    tone: 'bleu',
    title: 'Commande régulière',
    text: 'Indiquez vos besoins de la semaine : vos plateaux vous sont réservés et livrés au rythme choisi.',
  },
  {
    id: 'reforme',
    icon: Bird,
    tone: 'carmin',
    title: 'Poules de réforme',
    text: 'Des poules en fin de période de ponte, vendues pour leur viande.',
  },
  {
    id: 'compost',
    icon: Sprout,
    tone: 'foret',
    title: 'Fientes et compost',
    text: 'Un engrais naturel pour enrichir vos jardins et vos champs.',
  },
]
