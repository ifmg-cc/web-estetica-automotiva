import { useState } from 'react'
import { Info } from 'lucide-react'
import ConsultingCard from './consulting-card.jsx'
import ServiceCard from './service-card.jsx'
import { announceServiceSelected, PRICES_NOTE, services } from './services-data.js'

export default function ServicesSection() {
  const [selectedServiceId, setSelectedServiceId] = useState(null)

  function handleSelect(service) {
    setSelectedServiceId(service.id)
    announceServiceSelected(service)

    const bookingSection = document.getElementById('agendamento')
    if (!bookingSection) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    bookingSection.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section id="servicos" className="scroll-mt-24">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="flex max-w-2xl flex-col gap-2">
          <span className="font-mono text-xs font-medium tracking-wide text-imperial-gold uppercase">
            Catálogo de serviços
          </span>
          <h2 className="font-display text-2xl font-bold text-balance text-imperial-text md:text-3xl">
            Escolha o tratamento ideal para o seu veículo
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-imperial-muted text-pretty">
          Clique em{' '}
          <strong className="font-semibold text-imperial-text">Agendar este serviço</strong> para
          preencher automaticamente o formulário ou fale direto no WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isSelected={service.id === selectedServiceId}
            onSelect={handleSelect}
          />
        ))}
        <ConsultingCard />
      </div>

      <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-imperial-muted text-pretty">
        <Info className="mt-0.5 size-4 shrink-0 text-imperial-gold" aria-hidden="true" />
        <span>
          <strong className="font-semibold text-imperial-text">Observação:</strong> {PRICES_NOTE}
        </span>
      </p>
    </section>
  )
}
