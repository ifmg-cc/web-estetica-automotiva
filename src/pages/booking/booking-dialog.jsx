import { useState, useEffect, useRef } from 'react'

import {
  SERVICE_SELECT_EVENT,
  BOOKING_OPEN_EVENT,
  SERVICE_ADDED_EVENT,
  whatsappUrl,
} from '../services/services-data.js'

import BookingForm from './components/booking-form.jsx'
import BookingSummary from './components/booking-summary.jsx'

import {
  formatDate,
  formatCurrency,
  getServicePrice,
} from './utils/booking-formatters.js'

import { validateBooking } from './utils/booking-validation.js'

export default function BookingDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState('form')
  const [selectedServices, setSelectedServices] = useState([])
  const previousServices = useRef([])

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicle: '',
    plate: '',
  })

  const [validationErrors, setValidationErrors] = useState({})

  const total = selectedServices.reduce((sum, service) => {
    return sum + getServicePrice(service.selectedVariant.price)
  }, 0)

  // Detecta quando um novo serviço é adicionado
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

  // Escuta os eventos enviados pelo catálogo de serviços
  useEffect(() => {
    function handleServiceSelected(event) {
      const { id, name, variants } = event.detail

      setSelectedServices((currentServices) => {
        const alreadySelected = currentServices.some(
          (item) => item.id === id
        )

        if (alreadySelected) return currentServices

        return [
          ...currentServices,
          {
            id,
            name,
            variants,
            selectedVariant: variants[0],
            date: '',
            time: '',
          },
        ]
      })

      setValidationErrors({})
      setCurrentStep('form')
    }

    function handleBookingOpen() {
      setIsOpen(true)
      setCurrentStep('form')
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

  // Atualiza data ou horário de um serviço
  function handleServiceScheduleChange(serviceId, field, value) {
    setValidationErrors({})

    setSelectedServices((currentServices) =>
      currentServices.map((service) =>
        service.id === serviceId
          ? { ...service, [field]: value }
          : service
      )
    )
  }

  function handleServiceVariantChange(serviceId, variantLabel) {
    setValidationErrors({})

    setSelectedServices((currentServices) =>
      currentServices.map((service) => {
        if (service.id !== serviceId) return service

        const selectedVariant = service.variants.find((variant) => variant.label === variantLabel)
        return selectedVariant ? { ...service, selectedVariant } : service
      })
    )
  }

  // Atualiza os dados pessoais ou do veículo
  function handleFormChange(field, value) {
    setValidationErrors({})

    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }))
  }

  // Remove um serviço selecionado
  function handleRemoveService(serviceId) {
    setSelectedServices((currentServices) =>
      currentServices.filter(
        (service) => service.id !== serviceId
      )
    )

    setValidationErrors({})
  }

  // Limpa todos os serviços selecionados
  function handleClearServices() {
    setSelectedServices([])
    setValidationErrors({})
  }

  // Valida os dados antes de avançar para o resumo
  function handleValidateBooking() {
    const errors = validateBooking(formData, selectedServices)

    setValidationErrors(errors)

    if (Object.keys(errors).length === 0) {
      setCurrentStep('summary')
    }
  }

  function goBackToForm() {
    setCurrentStep('form')
  }

  // Monta a mensagem e abre o WhatsApp da empresa
  function handleConfirmBooking() {
    const servicesMessage = selectedServices
      .map((service, index) => {
        const { label, duration, price } = service.selectedVariant
        return `${index + 1}. ${service.name}
Opção: ${label}
Data: ${formatDate(service.date)}
Horário: ${service.time}
Duração: ${duration}
Valor: ${price}`
      })
      .join('\n\n')

    const message = `Olá, Imperial Detail! Gostaria de solicitar um agendamento.

DADOS DO CLIENTE
Nome: ${formData.name}
Telefone: ${formData.phone}

DADOS DO VEÍCULO
Veículo: ${formData.vehicle}
Placa: ${formData.plate}

SERVIÇOS SOLICITADOS
${servicesMessage}

VALOR TOTAL: ${formatCurrency(total)}

Aguardo a confirmação da disponibilidade. Obrigado!`

    window.open(
      whatsappUrl(message),
      '_blank',
      'noopener,noreferrer'
    )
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
                  {currentStep === 'form'
                    ? 'Escolha os horários e informe seus dados.'
                    : 'Confira os dados antes de confirmar.'}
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
              {currentStep === 'form' ? (
                <BookingForm
                  selectedServices={selectedServices}
                  formData={formData}
                  validationErrors={validationErrors}
                  onScheduleChange={handleServiceScheduleChange}
                  onVariantChange={handleServiceVariantChange}
                  onFormChange={handleFormChange}
                  onRemoveService={handleRemoveService}
                />
              ) : (
                <BookingSummary
                  selectedServices={selectedServices}
                  formData={formData}
                  total={total}
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-imperial-border bg-imperial-bg/50 p-5">
              {currentStep === 'form' ? (
                <>
                  <button
                    type="button"
                    onClick={handleClearServices}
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
                      onClick={handleValidateBooking}
                      className="rounded-md bg-imperial-gold px-5 py-2.5 font-medium text-imperial-bg transition hover:brightness-110"
                    >
                      Validar agendamento
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={goBackToForm}
                    className="rounded-md border border-imperial-border px-5 py-2.5 font-medium text-imperial-text transition hover:bg-imperial-bg"
                  >
                    Voltar e editar
                  </button>

                  <button
                    type="button"
                    onClick={handleConfirmBooking}
                    className="rounded-md bg-imperial-gold px-5 py-2.5 font-medium text-imperial-bg transition hover:brightness-110"
                  >
                    Confirmar agendamento
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
