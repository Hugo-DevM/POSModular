import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import MarqueeSection from '@/components/MarqueeSection'
import TrustBar from '@/components/TrustBar'
import HowItWorks from '@/components/HowItWorks'
import Modules from '@/components/Modules'
import Benefits from '@/components/Benefits'
import UXSection from '@/components/UXSection'
import Comparison from '@/components/Comparison'
import Waitlist from '@/components/Waitlist'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MarqueeSection />
        <TrustBar />
        <HowItWorks />
        <Modules />
        <Benefits />
        <UXSection />
        <Comparison />
        <Waitlist />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
