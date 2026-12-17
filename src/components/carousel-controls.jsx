import { ChevronLeft, ChevronRight } from 'lucide-react'

const arrowStyle = 'grid size-11 cursor-pointer place-items-center rounded-full border border-imperial-border bg-imperial-bg/90 hover:border-imperial-gold hover:text-imperial-gold motion-safe:transition-colors'

export default function CarouselControls({ slides, activeSlideIndex, onSelectSlide, targetId, label, showArrows = true }) {
  const lastSlideIndex = slides.length - 1

  function goToPreviousSlide() {
    const previousSlideIndex = activeSlideIndex === 0 ? lastSlideIndex : activeSlideIndex - 1
    onSelectSlide(previousSlideIndex)
  }

  function goToNextSlide() {
    const nextSlideIndex = activeSlideIndex === lastSlideIndex ? 0 : activeSlideIndex + 1
    onSelectSlide(nextSlideIndex)
  }

  function renderSlideIndicator({ title }, slideIndex) {
    const isActiveSlide = slideIndex === activeSlideIndex
    const indicatorStyle = isActiveSlide ? 'w-6 bg-imperial-gold' : 'w-2 bg-imperial-muted'

    return (
      <button
        key={title}
        type="button"
        aria-label={`Exibir slide ${slideIndex + 1}: ${title}`}
        aria-controls={targetId}
        aria-current={isActiveSlide ? 'true' : undefined}
        className="grid size-8 cursor-pointer place-items-center rounded-md"
        onClick={() => onSelectSlide(slideIndex)}
      >
        <span aria-hidden="true" className={`h-2 rounded-full ${indicatorStyle}`} />
      </button>
    )
  }

  return (
    <div className={`flex items-center gap-2 ${showArrows ? 'justify-between' : 'justify-center'}`} role="group" aria-label={label}>
      <div className="flex items-center gap-1">
        {slides.map(renderSlideIndicator)}
      </div>

      {showArrows && (
        <div className="flex gap-2">
          <button type="button" aria-label="Slide anterior" aria-controls={targetId} className={arrowStyle} onClick={goToPreviousSlide}>
            <ChevronLeft aria-hidden="true" size={20} strokeWidth={1.75} />
          </button>
          <button type="button" aria-label="Próximo slide" aria-controls={targetId} className={arrowStyle} onClick={goToNextSlide}>
            <ChevronRight aria-hidden="true" size={20} strokeWidth={1.75} />
          </button>
        </div>
      )}
    </div>
  )
}
