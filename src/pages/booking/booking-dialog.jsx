import { useState, useEffect } from 'react'
import { SERVICE_SELECT_EVENT } from '../services/services-data.js'

export default function BookingDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedServices, setSelectedServices] = useState([])

  useEffect(() => {
    function handleServiceSelected(event) {
      const service = event.detail

      setSelectedServices((currentServices) => {
        const alreadySelected = currentServices.some(
          (item) => item.id === service.id
        )

        if (alreadySelected) return currentServices

        return [...currentServices, service]
      })

      setIsOpen(true)
    }

    window.addEventListener(
      SERVICE_SELECT_EVENT,
      handleServiceSelected
    )

    return () => {
      window.removeEventListener(
        SERVICE_SELECT_EVENT,
        handleServiceSelected
      )
    }
  }, [])

  return (
    <div id="agendamento">
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            className="w-full max-w-lg rounded-lg border border-imperial-border bg-imperial-surface p-6"
          >
            <h2
              id="booking-title"
              className="mb-4 font-display text-xl font-semibold text-imperial-text"
            >
              Agendamento
            </h2>

            <div className="mb-6 space-y-2">
              <h3 className="text-sm font-medium text-imperial-muted">
                Serviços selecionados:
              </h3>

              {selectedServices.length === 0 ? (
                <p className="text-sm text-imperial-muted">
                  Nenhum serviço selecionado.
                </p>
              ) : (
                selectedServices.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between gap-3 rounded-md border border-imperial-border p-3"
                  >
                    <div>
                      <p className="font-medium text-imperial-text">
                        {service.name}
                      </p>

                      <p className="text-sm text-imperial-muted">
                        {service.price} · {service.duration}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedServices((currentServices) =>
                          currentServices.filter(
                            (item) => item.id !== service.id
                          )
                        )
                      }}
                      className="text-sm text-red-400 hover:text-red-300"
                    >
                      Remover
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedServices([])}
                disabled={selectedServices.length === 0}
                className="text-sm text-red-400 hover:text-red-300 disabled:opacity-40"
              >
                Limpar seleção
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-md bg-imperial-gold px-4 py-2 font-medium text-imperial-bg"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}