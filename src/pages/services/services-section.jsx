import { useEffect, useState } from 'react'
import { Check, Info } from 'lucide-react'
import ConsultingCard from './consulting-card.jsx'
import ServiceCard from './service-card.jsx'
import {
  announceServiceSelected,
  announceBookingOpen,
  BOOKING_OPEN_EVENT,
  PRICES_NOTE,
  SERVICE_ADDED_EVENT,
  services,
} from './services-data.js'

export default function ServicesSection() {
  const [notification, setNotification] = useState('')

  useEffect(() => {
    let notificationTimeout

    function clearNotification() {
      window.clearTimeout(notificationTimeout)
      setNotification('')
    }

    function showServiceAdded(event) {
      window.clearTimeout(notificationTimeout)
      setNotification(`Serviço “${event.detail.name}” adicionado aos agendamentos.`)
      notificationTimeout = window.setTimeout(clearNotification, 3000)
    }

    window.addEventListener(SERVICE_ADDED_EVENT, showServiceAdded)
    window.addEventListener(BOOKING_OPEN_EVENT, clearNotification)

    return () => {
      window.clearTimeout(notificationTimeout)
      window.removeEventListener(SERVICE_ADDED_EVENT, showServiceAdded)
      window.removeEventListener(BOOKING_OPEN_EVENT, clearNotification)
    }
  }, [])

  function handleBookingOpen() {
    announceBookingOpen()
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
          Escolha um ou mais serviços e abra{' '}
          <strong className="font-semibold text-imperial-text">
            Ver agendamentos
          </strong> para informar as datas e os horários.
        </p>
      </div>

      <button
        type="button"
        onClick={handleBookingOpen}
        className="mb-6 flex w-full items-center justify-between gap-4 rounded-lg border border-imperial-gold bg-imperial-surface p-5 text-left transition hover:border-imperial-gold hover:bg-imperial-bg"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-imperial-gold/10 text-imperial-gold">
            <span className="text-xl">📅</span>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-imperial-text">
              Ver agendamentos
            </h3>

            <p className="mt-1 text-sm text-imperial-muted">
              Abra o formulário com os serviços selecionados.
            </p>
          </div>
        </div>

        <span className="shrink-0 font-medium text-imperial-gold">
          Abrir →
        </span>
      </button>

      <div role="status">
        {notification && (
          <p className="mb-6 flex items-center gap-3 rounded-lg border border-imperial-gold/40 bg-imperial-gold/10 p-3 text-sm text-imperial-text">
            <Check className="size-4 shrink-0 text-imperial-gold" aria-hidden="true" />
            {notification}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelect={announceServiceSelected}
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
