import { useState } from 'react'
import { ArrowDown, CalendarDays } from 'lucide-react'
import CarouselControls from '../../components/carousel-controls.jsx'
import heroImage from '../../assets/hero-imperial-detail.jpg'
import washImage from '../../assets/hero-lavagem-detalhada.jpg'
import glassImage from '../../assets/hero-descontaminacao-vidros.jpg'

const slides = [
  {
    label: 'Estética automotiva',
    title: 'Excelência em cada detalhe',
    description: 'Serviços de estética automotiva de alta qualidade',
    image: heroImage,
  },
  {
    label: 'Lavagem automotiva',
    title: 'Lavagem detalhada',
    description: 'Lavagem com snow foam, higienização dos bancos, limpeza do teto e aplicação de cera blend.',
    image: washImage,
    serviceId: 'lavagem-detalhada',
  },
  {
    label: 'Cuidado com os vidros',
    title: 'Remoção de chuva ácida',
    description: 'Remoção de marcas de chuva ácida em vidros originais.',
    image: glassImage,
    serviceId: 'remocao-de-chuva-acida',
  },
]

const actionStyle = 'inline-flex min-h-11 items-center gap-2 rounded-lg bg-imperial-gold px-4 py-2.5 font-semibold text-imperial-bg hover:bg-imperial-gold-light motion-safe:transition-colors'

export default function Hero({ onOpenBooking }) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const activeSlide = slides[activeSlideIndex]
  const isFirstSlide = activeSlideIndex === 0
  const canBookService = activeSlide.serviceId && onOpenBooking

  function bookSelectedService() {
    onOpenBooking(activeSlide.serviceId)
  }

  function bookWithoutPreselection() {
    onOpenBooking()
  }

  return (
    <section
      id="inicio"
      aria-label="Destaques da Imperial Detail"
      aria-roledescription="carrossel"
      className="relative isolate overflow-hidden rounded-2xl border border-imperial-border bg-imperial-surface"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-60 sm:inset-0 sm:h-full">
        <img
          src={activeSlide.image}
          alt=""
          width={1600}
          height={900}
          fetchPriority={isFirstSlide ? 'high' : 'auto'}
          className="size-full object-cover object-right brightness-90 saturate-75 sm:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-imperial-surface via-imperial-surface/20 to-transparent sm:from-imperial-bg/90 sm:via-imperial-bg/20"
        />
      </div>

      <div className="relative flex min-h-[29rem] flex-col justify-end gap-4 px-4 pt-32 pb-4 max-[360px]:min-h-[30rem] sm:px-7 sm:pt-20 sm:pb-5">
        <div
          id="hero-slide"
          aria-live="polite"
          className="w-full max-w-lg rounded-xl border border-imperial-gold/40 bg-imperial-bg/90 p-5 sm:p-6"
        >
          <p className="mb-2 text-xs font-semibold tracking-wide text-imperial-gold uppercase">
            {activeSlide.label}
          </p>
          <h1 className="text-2xl leading-tight tracking-tight text-balance max-[360px]:text-xl sm:text-4xl lg:text-5xl">
            {activeSlide.title}
          </h1>
          <p className="mt-3 leading-relaxed text-imperial-muted">{activeSlide.description}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            {canBookService ? (
              <button type="button" className={`${actionStyle} cursor-pointer`} onClick={bookSelectedService}>
                Agendar este serviço
                <CalendarDays aria-hidden="true" size={18} strokeWidth={1.75} />
              </button>
            ) : (
              <a href="#servicos" className={actionStyle}>
                Explorar serviços
                <ArrowDown aria-hidden="true" size={18} strokeWidth={1.75} />
              </a>
            )}
            {isFirstSlide && onOpenBooking && (
              <button
                type="button"
                onClick={bookWithoutPreselection}
                className="min-h-11 cursor-pointer rounded-lg border border-imperial-gold/50 px-4 py-2.5 font-semibold text-imperial-gold hover:border-imperial-gold hover:text-imperial-gold-light"
              >
                Agendar agora
              </button>
            )}
          </div>
        </div>

        <CarouselControls
          slides={slides}
          activeSlideIndex={activeSlideIndex}
          onSelectSlide={setActiveSlideIndex}
          targetId="hero-slide"
          label="Navegar pelos destaques"
        />
      </div>
    </section>
  )
}
