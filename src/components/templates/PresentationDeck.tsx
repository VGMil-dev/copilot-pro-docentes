import type { Slide } from '../../content/slides'
import { NavButton } from '../atoms/NavButton'
import { DeckSidebar } from '../organisms/DeckSidebar'
import { SlideSurface } from '../organisms/SlideSurface'

type PresentationDeckProps = {
  activeIndex: number
  activeSlide: Slide
  onSelectSlide: (index: number) => void
  slides: Slide[]
}

export function PresentationDeck({
  activeIndex,
  activeSlide,
  onSelectSlide,
  slides,
}: PresentationDeckProps) {
  const canGoBack = activeIndex > 0
  const canGoForward = activeIndex < slides.length - 1

  return (
    <main className="deck-shell">
      <DeckSidebar activeIndex={activeIndex} onSelectSlide={onSelectSlide} slides={slides} />

      <div className="deck-stage">
        <SlideSurface slide={activeSlide} />

        <footer className="deck-controls">
          <NavButton
            direction="prev"
            disabled={!canGoBack}
            onClick={() => onSelectSlide(Math.max(activeIndex - 1, 0))}
          />
          <div className="deck-controls__hint">Usa Home / End para ir al inicio o cierre.</div>
          <NavButton
            direction="next"
            disabled={!canGoForward}
            onClick={() => onSelectSlide(Math.min(activeIndex + 1, slides.length - 1))}
          />
        </footer>
      </div>
    </main>
  )
}
