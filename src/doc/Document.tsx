import { Contents, Cover, KeyFigures, Market, MarketSplit, Mission, Presentation, Site, SiteDesign, Summary } from './pages1'
import { FeedWater, Health, Hens, Investment, InvestmentSplit, Logistics, Organisation, Production } from './pages2'
import { BackCover, Charges, Conclusion, Glossary, Growth, Impact, Register, Results, Returns, Risks, Treasury } from './pages3'

/** The 29-page A4 business plan, printed to PDF by scripts/export-pdf.sh. */
export default function Document() {
  return (
    <main className="doc-screen">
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
  )
}
