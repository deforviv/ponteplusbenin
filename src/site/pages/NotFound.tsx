import { Accent, AuroraHero, Btn } from '../ui'

export default function NotFound() {
  return (
    <AuroraHero
      badge="Page introuvable"
      title={
        <>
          Cette page n’existe pas, <Accent light>mais nos œufs, si.</Accent>
        </>
      }
      lead="Le lien que vous avez suivi est peut-être ancien. Revenez à l’accueil ou passez directement commande."
      actions={
        <>
          <Btn to="/" variant="light">
            Retour à l’accueil
          </Btn>
          <Btn to="/commander" variant="glass">
            Commander
          </Btn>
        </>
      }
    />
  )
}
