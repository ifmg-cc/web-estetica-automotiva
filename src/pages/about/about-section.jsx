import { useState } from 'react'
import CarouselControls from '../../components/carousel-controls.jsx'
import studioImage from '../../assets/sobre-estudio.jpg'
import valuesImage from '../../assets/sobre-cuidado.jpg'
import serviceImage from '../../assets/sobre-atendimento.jpg'
import { ADDRESS } from '../location/address-data.js'

const slides = [
  {
    title: 'História e origem',
    description: 'A Imperial Detail começou em 2026. Oferecemos lavagens para diferentes rotinas e cuidados com os vidros, como remoção de chuva ácida e cristalização.',
    image: studioImage,
    alt: 'Carro preto em uma oficina automotiva',
  },
  {
    title: 'Missão, visão e valores',
    description: 'Queremos facilitar o cuidado com o veículo, da lavagem de rotina aos serviços mais detalhados.',
    image: valuesImage,
    alt: 'Carroceria preta sendo limpa com um pano de microfibra',
    details: [
      { label: 'Missão', text: 'Cuidar da aparência do veículo em cada etapa do serviço.' },
      { label: 'Visão', text: 'Ampliar o acesso aos nossos serviços na região.' },
      { label: 'Valores', text: 'Atenção aos detalhes e clareza no atendimento.' },
    ],
  },
  {
    title: 'Como trabalhamos',
    description: 'Atendemos em nossos endereços e também a domicílio na região.',
    image: serviceImage,
    alt: 'Carro escuro fotografado de lado em uma oficina',
    details: [
      { label: 'Sarzedo · Quintas da Jangada', text: 'Rua Maria Antônia de Jesus, 3 – MG' },
      { label: `${ADDRESS.district} · ${ADDRESS.city}`, text: `${ADDRESS.street} · CEP ${ADDRESS.zip}` },
    ],
  },
]

export default function AboutSection() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const activeSlide = slides[activeSlideIndex]

  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      aria-roledescription="carrossel"
      className="rounded-2xl border border-imperial-border bg-imperial-surface p-4 sm:p-6 lg:p-8"
    >
      <h2 id="about-title" className="text-2xl font-bold text-imperial-gold sm:text-3xl">Sobre nós</h2>

      <div id="sobre-slide" aria-live="polite" className="mt-5 grid gap-5 md:grid-cols-2 md:items-center lg:gap-8">
        <img
          src={activeSlide.image}
          alt={activeSlide.alt}
          width={960}
          height={720}
          loading="lazy"
          className="aspect-4/3 w-full rounded-xl object-cover saturate-75"
        />

        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold sm:text-2xl">{activeSlide.title}</h3>
          <p className="mt-3 max-w-prose leading-relaxed text-imperial-muted">{activeSlide.description}</p>

          {activeSlide.details && (
            <dl className="mt-4 divide-y divide-imperial-border">
              {activeSlide.details.map(({ label, text }) => (
                <div key={label} className="py-2.5">
                  <dt className="font-semibold text-imperial-gold">{label}</dt>
                  <dd className="mt-1 text-sm text-imperial-muted">{text}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <div className="mt-5 border-t border-imperial-border pt-4">
        <CarouselControls
          slides={slides}
          activeSlideIndex={activeSlideIndex}
          onSelectSlide={setActiveSlideIndex}
          targetId="sobre-slide"
          label="Navegar pelo Sobre nós"
          showArrows={false}
        />
      </div>
    </section>
  )
}
