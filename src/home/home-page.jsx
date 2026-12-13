import AboutSection from '../about/about-section.jsx'
import Hero from './hero.jsx'
import BookingDialog from '../booking/booking-dialog.jsx'
import ServicesSection from '../services/services-section.jsx'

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
