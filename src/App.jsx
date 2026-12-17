import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TrustStrip from './components/TrustStrip.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Transport from './components/Transport.jsx'
import WhoWeHelp from './components/WhoWeHelp.jsx'
import Pricing from './components/Pricing.jsx'
import WhyCarvoy from './components/WhyCarvoy.jsx'
import Protected from './components/Protected.jsx'
import Reviews from './components/Reviews.jsx'
import Faq from './components/Faq.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <Transport />
        <WhoWeHelp />
        <Pricing />
        <WhyCarvoy />
        <Protected />
        <Reviews />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
