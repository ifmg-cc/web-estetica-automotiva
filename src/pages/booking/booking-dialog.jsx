import { useState, useEffect, useRef } from 'react'
import {
  SERVICE_SELECT_EVENT,
  BOOKING_OPEN_EVENT,
  SERVICE_ADDED_EVENT,
} from '../services/services-data.js'

// HORÁRIOS OFICIAIS DE FUNCIONAMENTO
// Os agendamentos podem começar até às 18h,
// mesmo que o serviço termine depois desse horário.
const BUSINESS_HOURS = {
  0: null, // Domingo: fechado
  1: { open: '09:00', lastStart: '18:00' },
  2: { open: '09:00', lastStart: '18:00' },
  3: { open: '09:00', lastStart: '18:00' },
  4: { open: '09:00', lastStart: '18:00' },
  5: { open: '09:00', lastStart: '18:00' },
  6: { open: '09:00', lastStart: '18:00' },
}

function getTodayLocalDate() {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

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

  const [validationErrors, setValidationErrors] = useState({})
  const [validationSuccess, setValidationSuccess] = useState(false)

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

      setValidationErrors({})
      setValidationSuccess(false)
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
    setValidationErrors({})
    setValidationSuccess(false)

    setSelectedServices((currentServices) =>
      currentServices.map((service) =>
        service.id === serviceId
          ? { ...service, [field]: value }
          : service
      )
    )
  }

  function handleFormChange(field, value) {
    setValidationErrors({})
    setValidationSuccess(false)

    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }))
  }

  function validateBooking() {
    const errors = {}
    const today = getTodayLocalDate()
    const scheduledServices = []

    // Validação dos dados pessoais e do veículo
    if (!formData.name.trim()) {
      errors.name = 'Informe seu nome completo.'
    }

    const phoneDigits = formData.phone.replace(/\D/g, '')

    if (!phoneDigits) {
      errors.phone = 'Informe seu telefone.'
    } else if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      errors.phone = 'Informe um telefone válido com DDD.'
    }

    if (!formData.vehicle.trim()) {
      errors.vehicle = 'Informe o modelo do veículo.'
    }

    if (!formData.plate.trim()) {
      errors.plate = 'Informe a placa do veículo.'
    }

    // Exige pelo menos um serviço
    if (selectedServices.length === 0) {
      errors.services = 'Selecione pelo menos um serviço.'
    }

    // Validação da data e do horário de cada serviço
    selectedServices.forEach((service) => {
      const errorKey = `service-${service.id}`

      if (!service.date) {
        errors[`${errorKey}-date`] = 'Selecione uma data.'
      } else if (service.date < today) {
        errors[`${errorKey}-date`] =
          'Não é possível agendar em uma data passada.'
      }

      if (!service.time) {
        errors[`${errorKey}-time`] = 'Selecione um horário.'
      }

      // Continua somente se data e horário estiverem preenchidos
      if (!service.date || !service.time || service.date < today) {
        return
      }

      const [year, month, day] = service.date.split('-').map(Number)
      const weekday = new Date(year, month - 1, day).getDay()
      const businessHours = BUSINESS_HOURS[weekday]

      if (!businessHours) {
        errors[`${errorKey}-date`] =
          'O estabelecimento não funciona neste dia.'
        return
      }

      const startTime = timeToMinutes(service.time)
      const openingTime = timeToMinutes(businessHours.open)
      const lastStartTime = timeToMinutes(businessHours.lastStart)
      const duration = Number.parseInt(service.duration, 10)

      if (startTime < openingTime) {
        errors[`${errorKey}-time`] =
          `O expediente começa às ${businessHours.open}.`
        return
      }

      if (startTime > lastStartTime) {
        errors[`${errorKey}-time`] =
          `O último horário disponível é às ${businessHours.lastStart}.`
        return
      }

      if (!Number.isFinite(duration) || duration <= 0) {
        errors[`${errorKey}-time`] =
          'Não foi possível identificar a duração deste serviço.'
        return
      }

      const endTime = startTime + duration

      scheduledServices.push({
        id: service.id,
        name: service.name,
        date: service.date,
        startTime,
        endTime,
      })
    })

    // Verifica se os horários dos serviços se sobrepõem
    for (let i = 0; i < scheduledServices.length; i++) {
      for (let j = i + 1; j < scheduledServices.length; j++) {
        const first = scheduledServices[i]
        const second = scheduledServices[j]

        if (
          first.date === second.date &&
          first.startTime < second.endTime &&
          second.startTime < first.endTime
        ) {
          errors[`service-${first.id}-time`] =
            'Este horário conflita com outro serviço selecionado.'

          errors[`service-${second.id}-time`] =
            'Este horário conflita com outro serviço selecionado.'
        }
      }
    }

    setValidationErrors(errors)
    setValidationSuccess(Object.keys(errors).length === 0)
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
              {validationSuccess && (
                <div
                  role="status"
                  className="rounded-lg border border-green-500/40 bg-green-500/10 p-3 text-sm text-green-400"
                >
                  Todos os dados foram validados! O agendamento está pronto para a próxima etapa.
                </div>
              )}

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
                              setValidationErrors({})
                              setValidationSuccess(false)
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
                              min={getTodayLocalDate()}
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

                            {validationErrors[`service-${service.id}-date`] && (
                              <p className="mt-1 text-sm text-red-400">
                                {validationErrors[`service-${service.id}-date`]}
                              </p>
                            )}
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

                            {validationErrors[`service-${service.id}-time`] && (
                              <p className="mt-1 text-sm text-red-400">
                                {validationErrors[`service-${service.id}-time`]}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {validationErrors.services && (
                  <p className="mt-2 text-sm text-red-400">
                    {validationErrors.services}
                  </p>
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

                  {validationErrors.name && (
                    <p className="mt-1 text-sm text-red-400">
                      {validationErrors.name}
                    </p>
                  )}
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

                  {validationErrors.phone && (
                    <p className="mt-1 text-sm text-red-400">
                      {validationErrors.phone}
                    </p>
                  )}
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

                  {validationErrors.vehicle && (
                    <p className="mt-1 text-sm text-red-400">
                      {validationErrors.vehicle}
                    </p>
                  )}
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

                  {validationErrors.plate && (
                    <p className="mt-1 text-sm text-red-400">
                      {validationErrors.plate}
                    </p>
                  )}
                </div>
              </section>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-imperial-border bg-imperial-bg/50 p-5">
              <button
                type="button"
                onClick={() => {
                  setSelectedServices([])
                  setValidationErrors({})
                  setValidationSuccess(false)
                }}
                disabled={selectedServices.length === 0}
                className="text-sm text-red-400 transition hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Limpar seleção
              </button>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-md border border-imperial-border px-5 py-2.5 font-medium text-imperial-text transition hover:bg-imperial-bg"
                >
                  Fechar
                </button>

                <button
                  type="button"
                  onClick={validateBooking}
                  className="rounded-md bg-imperial-gold px-5 py-2.5 font-medium text-imperial-bg transition hover:brightness-110"
                >
                  Validar agendamento
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
