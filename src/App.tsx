import { Download } from 'lucide-react'
import { Contents, Cover, KeyFigures, Market, MarketSplit, Mission, Presentation, Site, SiteDesign, Summary } from './doc/pages1'
import { FeedWater, Health, Hens, Investment, InvestmentSplit, Logistics, Organisation, Production } from './doc/pages2'
import { BackCover, Charges, Conclusion, Glossary, Growth, Impact, Register, Results, Returns, Risks, Treasury } from './doc/pages3'

export default function App() {
  return (
    <>
      <a
        href={`${import.meta.env.BASE_URL}PONTE-PLUS-BENIN.pdf`}
        download
        className="no-print fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-ink shadow-[0_8px_30px_rgb(0_0_0/0.35)] transition hover:bg-paper"
      >
        <Download size={16} />
        Télécharger le PDF
      </a>
      <main className="py-0 print:py-0 [@media_screen]:py-10">
        <Cover />
        <Contents />
        <Summary />
        <KeyFigures />
        <Presentation />
        <Mission />
        <Market />
        <MarketSplit />
        <Site />
        <SiteDesign />
        <Hens />
        <FeedWater />
        <Health />
        <Production />
        <Logistics />
        <Organisation />
        <Investment />
        <InvestmentSplit />
        <Charges />
        <Results />
        <Returns />
        <Treasury />
        <Risks />
        <Growth />
        <Impact />
        <Conclusion />
        <Glossary />
        <Register />
        <BackCover />
      </main>
    </>
  )
}
