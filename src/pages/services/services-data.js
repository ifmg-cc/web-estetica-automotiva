import traditionalWashImage from '../../assets/servico-lavagem-tradicional.png'
import detailedWashImage from '../../assets/servico-lavagem-detalhada.png'
import pressureWashImage from '../../assets/servico-ducha.png'
import glassDecontaminationImage from '../../assets/servico-descontaminacao-de-vidros.png'
import glassCoatingImage from '../../assets/servico-cristalizacao-de-vidros.png'
import { WHATSAPP_URL } from '../contact/contact-data.js'

export { WHATSAPP_NUMBER } from '../contact/contact-data.js'

/**
 * Evento disparado ao escolher um serviço no catálogo.
 * O detalhe (`event.detail`) contém o objeto completo do serviço,
 * permitindo que a seção de agendamento sincronize o formulário.
 */
export const SERVICE_SELECT_EVENT = 'imperial:service-selected'

/**
 * Valores e tempos são uma média: dependem muito do estado de sujeira
 * do veículo e dos cuidados necessários em cada caso.
 */
export const PRICES_NOTE =
  'Os valores e tempos são uma média: dependem muito do estado de sujeira do carro e dos cuidados que cada caso exige.'

export const BOOKING_OPEN_EVENT = 'imperial:booking-open'
export const SERVICE_ADDED_EVENT = 'imperial:service-added'

export const services = [
  {
    id: 'lavagem-tradicional',
    name: 'Lavagem tradicional',
    icon: 'car',
    image: traditionalWashImage,
    imageAlt: 'SUV preto coberto de espuma durante a lavagem',
    description:
      'Lavagem externa com snow foam, rodas e caixa de rodas, aspiração interna, limpeza antibactericida, hidratação de plásticos, borrachas e couros e selante de pneus.',
    variants: [
      { label: 'Hatch', price: 'R$ 60,00', duration: '1h', durationMinutes: 60 },
      { label: 'Sedan', price: 'R$ 80,00', duration: '2h', durationMinutes: 120 },
      { label: 'SUV', price: 'R$ 100,00', duration: '3h', durationMinutes: 180 },
    ],
  },
  {
    id: 'lavagem-detalhada',
    name: 'Lavagem detalhada',
    icon: 'sparkles',
    image: detailedWashImage,
    imageAlt: 'Aspiração do banco dianteiro de um carro',
    description:
      'Detalhamento completo com pincéis de cerdas naturais em emblemas, frestas e caixas de roda, com proteção de pintura em cera.',
    variants: [
      { label: 'Hatch', price: 'R$ 100,00', duration: '1h30', durationMinutes: 90 },
      { label: 'Sedan', price: 'R$ 140,00', duration: '2h30', durationMinutes: 150 },
      { label: 'SUV', price: 'R$ 180,00', duration: '3h a 3h30', durationMinutes: 210 },
    ],
  },
  {
    id: 'ducha',
    name: 'Ducha',
    icon: 'droplet',
    image: pressureWashImage,
    imageAlt: 'SUV preto sendo enxaguado com um jato de água',
    description:
      'Lavagem externa com snow foam, lavagem das rodas e caixa de roda, secagem do veículo e selante de pneus.',
    variants: [
      { label: 'Hatch', price: 'R$ 30,00', duration: '30 min', durationMinutes: 30 },
      { label: 'Sedan', price: 'R$ 50,00', duration: '45 min', durationMinutes: 45 },
      { label: 'SUV', price: 'R$ 70,00', duration: '1h', durationMinutes: 60 },
    ],
  },
  {
    id: 'descontaminacao-de-vidros',
    name: 'Descontaminação de vidros',
    icon: 'shield',
    image: glassDecontaminationImage,
    imageAlt: 'Para-brisa sendo limpo com um aplicador azul e um pano de microfibra',
    description:
      'Lavagem externa com snow foam e pincel, limpeza antibactericida, remoção de chuva ácida e aplicação de cristalizador em vidros originais.',
    variants: [
      { label: 'Parabrisa', price: 'R$ 30,00', duration: '+25 min', durationMinutes: 25 },
      { label: 'Completa', price: 'R$ 60,00', duration: '+40 min', durationMinutes: 40 },
    ],
  },
  {
    id: 'cristalizacao-de-vidros',
    name: 'Cristalização de vidros',
    icon: 'spray',
    image: glassCoatingImage,
    imageAlt: 'Aplicação de cristalizador no para-brisa de um carro',
    description:
      'Aplicação de cristalizador nos vidros originais, criando uma camada protetora que repele a água e facilita a limpeza no dia a dia.',
    variants: [
      { label: 'Parabrisa', price: 'R$ 60,00', duration: '+20 min', durationMinutes: 20 },
      { label: 'Completa', price: 'R$ 120,00', duration: '+35 min', durationMinutes: 35 },
    ],
  },
]

export function whatsappUrl(message) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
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
