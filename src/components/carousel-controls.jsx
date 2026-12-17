import { ChevronLeft, ChevronRight } from 'lucide-react'

const arrowStyle = 'grid size-11 cursor-pointer place-items-center rounded-full border border-imperial-border bg-imperial-bg/90 hover:border-imperial-gold hover:text-imperial-gold motion-safe:transition-colors'

export default function CarouselControls({ slides, activeIndex, onSelect, targetId, label, showPosition = false }) {
  function move(step) {
    onSelect((activeIndex + step + slides.length) % slides.length)
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2" role="group" aria-label={label}>
      {showPosition && (
        <p className="basis-full text-sm text-imperial-muted sm:basis-auto">
          <span className="mr-2 font-semibold text-imperial-gold tabular-nums">
            {activeIndex + 1} / {slides.length}
          </span>
          {slides[activeIndex].title}
        </p>
      )}

      <div className="flex items-center gap-1">
        {slides.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Exibir slide ${index + 1}: ${title}`}
            aria-controls={targetId}
            aria-current={index === activeIndex ? 'true' : undefined}
            className="grid size-8 cursor-pointer place-items-center rounded-md"
            onClick={() => onSelect(index)}
          >
            <span
              aria-hidden="true"
              className={index === activeIndex ? 'h-2 w-6 rounded-full bg-imperial-gold' : 'size-2 rounded-full bg-imperial-muted'}
            />
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <button type="button" aria-label="Slide anterior" aria-controls={targetId} className={arrowStyle} onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" size={20} strokeWidth={1.75} />
        </button>
        <button type="button" aria-label="Próximo slide" aria-controls={targetId} className={arrowStyle} onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" size={20} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}
