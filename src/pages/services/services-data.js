export const WHATSAPP_NUMBER = '5511999999999'

/**
 * Evento disparado ao escolher um serviço no catálogo.
 * O detalhe (`event.detail`) contém o objeto completo do serviço,
 * permitindo que a seção de agendamento sincronize o formulário.
 */
export const SERVICE_SELECT_EVENT = 'imperial:service-selected'

export const BOOKING_OPEN_EVENT = 'imperial:booking-open'

export const SERVICE_ADDED_EVENT = 'imperial:service-added'

export const services = [
  {
    id: 'lavagem-tradicional',
    name: 'Lavagem tradicional',
    price: 'R$ 90',
    duration: '60 min',
    icon: 'car',
    description:
      'Pré-lavagem com snow foam pH neutro, limpeza de rodas, aspiração interna completa e secagem em microfibra macia.',
  },
  {
    id: 'lavagem-detalhada',
    name: 'Lavagem detalhada',
    price: 'R$ 220',
    duration: '150 min',
    icon: 'sparkles',
    description:
      'Detalhamento completo com pincéis de cerdas naturais em emblemas, frestas, caixas de roda e proteção de pintura em cera.',
  },
  {
    id: 'ducha',
    name: 'Ducha',
    price: 'R$ 45',
    duration: '25 min',
    icon: 'droplet',
    description:
      'Enxágue técnico de alta pressão para remoção rápida de poeira e resíduos leves, com secagem segura sem atrito.',
  },
  {
    id: 'descontaminacao-de-vidros',
    name: 'Descontaminação de vidros',
    price: 'R$ 140',
    duration: '75 min',
    icon: 'shield',
    description:
      'Remoção profunda de oleosidade, névoa de tinta e incrustações minerais, devolvendo transparência e repelência à água.',
  },
  {
    id: 'remocao-de-chuva-acida',
    name: 'Remoção de chuva ácida',
    price: 'R$ 160',
    duration: '90 min',
    icon: 'spray',
    description:
      'Tratamento técnico para eliminar marcas calcificadas de chuva ácida e água dura nos vidros sem agredir borrachas.',
  },
]

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function serviceWhatsappUrl(service) {
  return whatsappUrl(
    `Olá, Imperial Detail! Gostaria de informações e agendamento para ${service.name}.`,
  )
}

export const consultingWhatsappUrl = whatsappUrl(
  'Olá, Imperial Detail! Gostaria de ajuda para escolher e combinar serviços para o meu veículo.',
)

export function announceServiceSelected(service) {
  if (typeof window === 'undefined') return

  window.dispatchEvent(
    new CustomEvent(SERVICE_SELECT_EVENT, {
      detail: service,
    }),
  )
}

export function announceBookingOpen() {
  if (typeof window === 'undefined') return

  window.dispatchEvent(new Event(BOOKING_OPEN_EVENT))
}