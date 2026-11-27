import { createBrowserRouter } from 'react-router'
import Layout from '../site/Layout'
import Eggs from '../site/pages/Eggs'
import Farm from '../site/pages/Farm'
import Home from '../site/pages/Home'
import NotFound from '../site/pages/NotFound'
import Order from '../site/pages/Order'
import Project from '../site/pages/Project'
import Quality from '../site/pages/Quality'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export const router = createBrowserRouter(
  [
    // Printable A4 business plan, used by `pnpm pdf`; loaded on demand to keep the site bundle light.
    { path: '/document', lazy: () => import('../doc/Document').then((m) => ({ Component: m.default })) },
    {
      path: '/',
      Component: Layout,
      children: [
        { index: true, Component: Home },
        { path: 'la-ferme', Component: Farm },
        { path: 'nos-oeufs', Component: Eggs },
        { path: 'qualite', Component: Quality },
        { path: 'le-projet', Component: Project },
        { path: 'commander', Component: Order },
        { path: '*', Component: NotFound },
      ],
    },
  ],
  { basename },
)
