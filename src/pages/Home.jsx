import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import DestinationsSection from '../components/DestinationsSection'
import PackagesSection from '../components/PackagesSection'
import WanderlyStandard from '../components/WanderlyStandard'
import NewsletterSection from '../components/NewsletterSection'
import BeginStorySection from '../components/BeginStorySection'
import '../Home.css'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="home-page">
        <HeroSection />
        <DestinationsSection />
        <PackagesSection />
        <WanderlyStandard />
        <NewsletterSection />
        <BeginStorySection />
      </main>
      <Footer />
    </>
  )
}
