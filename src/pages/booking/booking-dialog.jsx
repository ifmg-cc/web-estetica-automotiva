
import { useState, useEffect, useRef } from 'react'
import {
  SERVICE_SELECT_EVENT,
  BOOKING_OPEN_EVENT,
  SERVICE_ADDED_EVENT,
} from '../services/services-data.js'

export default function BookingDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedServices, setSelectedServices] = useState([])
  const previousServices = useRef([])

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicle: '',
    plate: '',
  })

  useEffect(() => {
    const addedService = selectedServices.find(
      (service) =>
        !previousServices.current.some(
          (previous) => previous.id === service.id
        )
    )

    if (addedService) {
      window.dispatchEvent(
        new CustomEvent(SERVICE_ADDED_EVENT, {
          detail: addedService,
        })
      )
    }

    previousServices.current = selectedServices
  }, [selectedServices])

  useEffect(() => {
    function handleServiceSelected(event) {
      const service = event.detail

      setSelectedServices((currentServices) => {
        const alreadySelected = currentServices.some(
          (item) => item.id === service.id
        )

        if (alreadySelected) return currentServices

        return [
          ...currentServices,
          {
            ...service,
            date: '',
            time: '',
          },
        ]
      })
    }

    function handleBookingOpen() {
      setIsOpen(true)
    }

    window.addEventListener(
      SERVICE_SELECT_EVENT,
      handleServiceSelected
    )

    window.addEventListener(
      BOOKING_OPEN_EVENT,
      handleBookingOpen
    )

    return () => {
      window.removeEventListener(
        SERVICE_SELECT_EVENT,
        handleServiceSelected
      )

      window.removeEventListener(
        BOOKING_OPEN_EVENT,
        handleBookingOpen
      )
    }
  }, [])

  function handleServiceScheduleChange(serviceId, field, value) {
    setSelectedServices((currentServices) =>
      currentServices.map((service) =>
        service.id === serviceId
          ? { ...service, [field]: value }
          : service
      )
    )
  }

  function handleFormChange(field, value) {
    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }))
  }

  return (
    <div id="agendamento">
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-imperial-border bg-imperial-surface shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-imperial-border p-6">
              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-wide text-imperial-gold">
                  Imperial Detail
                </span>

                <h2
                  id="booking-title"
                  className="mt-1 font-display text-2xl font-semibold text-imperial-text"
                >
                  Seu agendamento
                </h2>

                <p className="mt-1 text-sm text-imperial-muted">
                  Escolha os horários e informe seus dados.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fechar agendamento"
                className="rounded-md p-2 text-imperial-muted transition hover:bg-imperial-bg hover:text-imperial-text"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-semibold text-imperial-text">
                    Serviços selecionados
                  </h3>

                  <span className="rounded-full bg-imperial-gold/10 px-3 py-1 text-xs font-medium text-imperial-gold">
                    {selectedServices.length} serviço(s)
                  </span>
                </div>

                {selectedServices.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-imperial-border bg-imperial-bg p-5 text-center">
                    <p className="font-medium text-imperial-text">
                      Nenhum serviço selecionado
                    </p>

                    <p className="mt-1 text-sm text-imperial-muted">
                      Feche esta janela e escolha os serviços desejados no catálogo.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {selectedServices.map((service) => (
                      <div
                        key={service.id}
                        className="rounded-lg border border-imperial-border bg-imperial-bg p-4"
                      >
                        <div className="mb-4 flex items-start justify-between gap-3">
                          <div>
                            <p className="font-medium text-imperial-text">
                              {service.name}
                            </p>

                            <p className="mt-1 text-sm text-imperial-muted">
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
                            className="shrink-0 text-sm text-red-400 transition hover:text-red-300"
                          >
                            Remover
                          </button>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor={`date-${service.id}`}
                              className="mb-2 block text-sm font-medium text-imperial-text"
                            >
                              Data
                            </label>

                            <input
                              id={`date-${service.id}`}
                              type="date"
                              value={service.date}
                              onChange={(event) =>
                                handleServiceScheduleChange(
                                  service.id,
                                  'date',
                                  event.target.value
                                )
                              }
                              className="w-full rounded-md border border-imperial-border bg-imperial-surface p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor={`time-${service.id}`}
                              className="mb-2 block text-sm font-medium text-imperial-text"
                            >
                              Horário
                            </label>

                            <input
                              id={`time-${service.id}`}
                              type="time"
                              value={service.time}
                              onChange={(event) =>
                                handleServiceScheduleChange(
                                  service.id,
                                  'time',
                                  event.target.value
                                )
                              }
                              className="w-full rounded-md border border-imperial-border bg-imperial-surface p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="space-y-4">
                <div>
                  <h3 className="font-semibold text-imperial-text">
                    Dados pessoais
                  </h3>

                  <p className="mt-1 text-sm text-imperial-muted">
                    Informe seus dados para identificação.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-imperial-text"
                  >
                    Nome completo
                  </label>

                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(event) =>
                      handleFormChange('name', event.target.value)
                    }
                    placeholder="Digite seu nome completo"
                    className="w-full rounded-md border border-imperial-border bg-imperial-bg p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-imperial-text"
                  >
                    Telefone
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(event) =>
                      handleFormChange('phone', event.target.value)
                    }
                    placeholder="(00) 00000-0000"
                    className="w-full rounded-md border border-imperial-border bg-imperial-bg p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                  />
                </div>
              </section>

              <section className="space-y-4">
                <div>
                  <h3 className="font-semibold text-imperial-text">
                    Dados do veículo
                  </h3>

                  <p className="mt-1 text-sm text-imperial-muted">
                    Informe os dados do veículo que receberá os serviços.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="vehicle"
                    className="mb-2 block text-sm font-medium text-imperial-text"
                  >
                    Modelo do veículo
                  </label>

                  <input
                    id="vehicle"
                    type="text"
                    value={formData.vehicle}
                    onChange={(event) =>
                      handleFormChange('vehicle', event.target.value)
                    }
                    placeholder="Ex.: Honda Civic"
                    className="w-full rounded-md border border-imperial-border bg-imperial-bg p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="plate"
                    className="mb-2 block text-sm font-medium text-imperial-text"
                  >
                    Placa do veículo
                  </label>

                  <input
                    id="plate"
                    type="text"
                    value={formData.plate}
                    onChange={(event) =>
                      handleFormChange('plate', event.target.value)
                    }
                    placeholder="Ex.: ABC1D23"
                    className="w-full rounded-md border border-imperial-border bg-imperial-bg p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                  />
                </div>
              </section>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-imperial-border bg-imperial-bg/50 p-5">
              <button
                type="button"
                onClick={() => setSelectedServices([])}
                disabled={selectedServices.length === 0}
                className="text-sm text-red-400 transition hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Limpar seleção
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-md bg-imperial-gold px-5 py-2.5 font-medium text-imperial-bg transition hover:brightness-110"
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
