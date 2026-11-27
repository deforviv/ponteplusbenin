import { ArrowRight } from 'lucide-react'
import { Btn, Container, Eyebrow } from '../ui'

export default function NotFound() {
  return (
    <section className="bg-paper">
      <Container className="py-28 sm:py-36">
        <Eyebrow accent="rouge">Page introuvable</Eyebrow>
        <h1 className="mt-4 max-w-[640px] font-display text-[44px] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-[60px]">
          Cette page n'existe pas, mais nos œufs, si.
        </h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn to="/" icon={ArrowRight} iconRight>
            Retour à l'accueil
          </Btn>
          <Btn to="/commander" variant="outline">
            Commander
          </Btn>
        </div>
      </Container>
    </section>
  )
}
