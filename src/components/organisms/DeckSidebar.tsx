import type { Slide } from '../../content/slides'
import { SlideCounter } from '../atoms/SlideCounter'

type DeckSidebarProps = {
  activeIndex: number
  onSelectSlide: (index: number) => void
  slides: Slide[]
}

export function DeckSidebar({ activeIndex, onSelectSlide, slides }: DeckSidebarProps) {
  return (
    <aside className="deck-sidebar">
      <div className="deck-sidebar__masthead">
        <p className="deck-sidebar__eyebrow">Desarrollo de Software</p>
        <h1>Copilot Pro para docentes</h1>
        <p className="deck-sidebar__lede">
          Slide deck oficial para explicar el proceso, el estado actual y las rutas de
          referencia de GitHub Education.
        </p>
      </div>

      <SlideCounter current={activeIndex + 1} total={slides.length} />

      <nav aria-label="Navegacion de slides">
        <ul className="deck-sidebar__nav">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex

            return (
              <li key={slide.id}>
                <button
                  className={`slide-tab${isActive ? ' slide-tab--active' : ''}`}
                  onClick={() => onSelectSlide(index)}
                  type="button"
                >
                  <span className="slide-tab__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="slide-tab__copy">
                    <span>{slide.shortTitle}</span>
                    <small>{slide.kicker}</small>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="deck-sidebar__footer">
        <p>Navega con botones, thumbnails o flechas del teclado.</p>
      </div>
    </aside>
  )
}
