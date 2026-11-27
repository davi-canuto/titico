import LandingHeader from '@/components/landing/LandingHeader'
import Hero from '@/components/landing/Hero'
import ProductsCTA from '@/components/landing/ProductsCTA'
import VideoSection from '@/components/landing/VideoSection'
import MatchupGrid from '@/components/landing/MatchupGrid'
import About from '@/components/landing/About'
import LandingFooter from '@/components/landing/LandingFooter'

export default function RootPage() {
  return (
    <div className="bg-[#0d0d0d] text-white min-h-screen">
      <LandingHeader />
      <main className="pt-16">
        <Hero />
        <ProductsCTA />
        <VideoSection />
        <MatchupGrid />
        <About />
      </main>
      <LandingFooter />
    </div>
  )
}
