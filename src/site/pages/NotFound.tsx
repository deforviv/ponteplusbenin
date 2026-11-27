import { Btn, Container, Eyebrow, Heading, Lead } from '../ui'

export default function NotFound() {
  return (
    <section className="bg-pierre pb-24 pt-[180px] sm:pb-32 sm:pt-[220px]">
      <Container>
        <Eyebrow className="opacity-70">Page introuvable</Eyebrow>
        <Heading as="h1" size="xl" className="mt-5 max-w-[900px]">
          Cette page n’existe pas, mais nos œufs, si.
        </Heading>
        <Lead className="mt-6 max-w-[560px]">Le lien que vous avez suivi est peut-être ancien. Revenez à l’accueil ou passez directement commande.</Lead>
        <div className="mt-10 flex flex-wrap gap-3">
          <Btn to="/">Retour à l’accueil</Btn>
          <Btn to="/commander" variant="outline">
            Commander
          </Btn>
        </div>
      </Container>
    </section>
  )
}
