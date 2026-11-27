import { createBrowserRouter, redirect } from 'react-router'
import Layout from '../site/Layout'
import Farm from '../site/pages/Farm'
import Home from '../site/pages/Home'
import NotFound from '../site/pages/NotFound'
import Order from '../site/pages/Order'
import Quality from '../site/pages/Quality'
import Services from '../site/pages/Services'

// Publishing sets BASE_URL to the full site address (https://….figma.site/); the router needs only its path.
const basename = new URL(import.meta.env.BASE_URL, window.location.href).pathname.replace(/\/$/, '') || '/'

export const router = createBrowserRouter(
  [
    // Printable A4 business plan, used by `pnpm pdf`; not linked from the website.
    { path: '/document', lazy: () => import('../doc/Document').then((m) => ({ Component: m.default })) },
    {
      path: '/',
      Component: Layout,
      children: [
        { index: true, Component: Home },
        { path: 'services', Component: Services },
        { path: 'notre-ferme', Component: Farm },
        { path: 'qualite', Component: Quality },
        { path: 'commander', Component: Order },
        // Addresses used by the previous version of the site.
        { path: 'nos-oeufs', loader: () => redirect('/services') },
        { path: 'la-ferme', loader: () => redirect('/notre-ferme') },
        { path: 'le-projet', loader: () => redirect('/') },
        { path: '*', Component: NotFound },
      ],
    },
  ],
  { basename },
)
