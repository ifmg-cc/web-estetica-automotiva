import {
  CalendarCheck,
  Car,
  Clock,
  Droplet,
  Shield,
  Sparkles,
  SprayCan,
} from 'lucide-react'
import whatsappIcon from '../../assets/whatsapp.svg'
import { serviceWhatsappUrl } from './services-data.js'

const SERVICE_ICONS = {
  car: Car,
  sparkles: Sparkles,
  droplet: Droplet,
  shield: Shield,
  spray: SprayCan,
}

export default function ServiceCard({ service, isSelected, onSelect }) {
  const Icon = SERVICE_ICONS[service.icon] ?? Sparkles
  const startingVariant = service.variants[0]
  const startingDuration = startingVariant.duration.replace(/^\+/, '')

  return (
    <article
      data-service-card={service.name}
      className={`group flex h-full flex-col justify-between overflow-hidden rounded-lg border bg-imperial-surface/80 backdrop-blur-md transition-colors duration-150 ${
        isSelected
          ? 'border-imperial-gold ring-1 ring-imperial-gold/50'
          : 'border-imperial-border/60 hover:border-imperial-gold/70'
      }`}
    >
      <div>
        <div className="relative h-52 w-full overflow-hidden bg-imperial-bg">
          {service.image ? (
            <img
              src={service.image}
              alt={service.imageAlt}
              loading="lazy"
              className="size-full object-cover"
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-imperial-gold/20 via-imperial-surface to-imperial-bg" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.28),transparent_60%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-16 items-center justify-center rounded-full border border-imperial-gold/30 bg-imperial-gold/10 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                  <Icon className="size-7 text-imperial-gold" aria-hidden="true" />
                </span>
              </div>
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-imperial-bg/80 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-imperial-gold/40 bg-imperial-bg/85 px-3 py-1 backdrop-blur-md">
            <Clock className="size-4 text-imperial-gold" aria-hidden="true" />
            <span className="font-mono text-xs font-medium tabular-nums text-imperial-gold">
              {service.variants.length > 1 ? `a partir de ${startingDuration}` : startingDuration}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-6">
          <header className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-imperial-text">
              {service.name}
            </h3>
            <div className="flex shrink-0 flex-col items-end">
              <span className="font-mono text-[10px] tracking-wide text-imperial-muted uppercase">
                a partir de
              </span>
              <span className="font-mono text-base tabular-nums text-imperial-gold">
                {startingVariant.price}
              </span>
            </div>
          </header>
          <p className="text-sm leading-relaxed text-imperial-muted text-pretty">
            {service.description}
          </p>
          <dl className="divide-y divide-imperial-border/60 rounded-md border border-imperial-border/60">
            {service.variants.map((variant) => (
              <div key={variant.label} className="flex items-center justify-between gap-3 px-3 py-2">
                <dt className="text-sm text-imperial-muted">{variant.label}</dt>
                <dd className="flex items-center gap-3 font-mono text-sm tabular-nums">
                  <span className="text-imperial-gold">{variant.price}</span>
                  <span className="min-w-16 text-right text-imperial-muted">{variant.duration}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <footer className="flex items-center gap-2 px-6 pt-1 pb-6">
        <button
          type="button"
          onClick={() => onSelect(service)}
          aria-pressed={isSelected}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-imperial-gold px-4 py-3 text-sm font-semibold text-[#1a1400] transition-colors duration-150 hover:bg-imperial-gold-light"
        >
          <CalendarCheck className="size-4" aria-hidden="true" />
          <span>Agendar este serviço</span>
        </button>
        <a
          href={serviceWhatsappUrl(service)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Contatar no WhatsApp sobre ${service.name}`}
          className="inline-flex h-11 w-12 shrink-0 items-center justify-center rounded-md bg-[#25d366] text-[#052e16] transition-opacity duration-150 hover:opacity-90"
        >
          <img src={whatsappIcon} alt="" className="size-5" />
        </a>
      </footer>
    </article>
  )
}
