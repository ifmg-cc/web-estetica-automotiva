import { Headset } from 'lucide-react'
import whatsappIcon from '../../assets/whatsapp.svg'
import { consultingWhatsappUrl } from './services-data.js'

export default function ConsultingCard() {
  return (
    <article className="flex h-full flex-col justify-between gap-6 rounded-lg border border-imperial-border/60 bg-imperial-surface/90 p-6 backdrop-blur-md transition-colors duration-150 hover:border-imperial-gold/40">
      <div className="flex flex-col gap-4">
        <div className="flex size-12 items-center justify-center rounded-lg border border-imperial-gold/40 bg-imperial-gold/15">
          <Headset className="size-6 text-imperial-gold" aria-hidden="true" />
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs font-medium tracking-wide text-imperial-gold uppercase">
            Consultoria direta
          </span>
          <h3 className="font-display text-xl font-semibold text-imperial-text">
            Precisa combinar serviços?
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-imperial-muted text-pretty">
          Nossa equipe avalia o estado da pintura e dos vidros do seu veículo e monta um pacote
          sob medida pelo WhatsApp.
        </p>
      </div>

      <a
        href={consultingWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25d366] px-4 py-3 text-sm font-semibold text-[#052e16] transition-opacity duration-150 hover:opacity-90"
      >
        <img src={whatsappIcon} alt="" className="size-4" />
        <span>Falar no WhatsApp</span>
      </a>
    </article>
  )
}
