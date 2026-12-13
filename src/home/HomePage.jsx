import AboutSection from '../about/AboutSection.jsx'
import Hero from './Hero.jsx'
import BookingDialog from '../booking/BookingDialog.jsx'
import ServicesSection from '../services/ServicesSection.jsx'

export default function HomePage() {
  return (
    <main className="page-container space-y-8 py-8">
      <Hero />
      <ServicesSection />
      <AboutSection />
      <BookingDialog />
    </main>
  )
}
