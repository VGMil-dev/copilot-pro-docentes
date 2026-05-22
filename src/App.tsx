import { useEffect, useMemo, useState } from 'react'
import { PresentationDeck } from './components/templates/PresentationDeck'
import { slides } from './content/slides'
import './styles/deck.css'

function App() {
  const [activeIndex, setActiveIndex] = useState(0)

  const maxIndex = slides.length - 1

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        setActiveIndex((current) => Math.min(current + 1, maxIndex))
      }

      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        setActiveIndex((current) => Math.max(current - 1, 0))
      }

      if (event.key === 'Home') {
        setActiveIndex(0)
      }

      if (event.key === 'End') {
        setActiveIndex(maxIndex)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [maxIndex])

  const activeSlide = useMemo(() => slides[activeIndex], [activeIndex])

  return (
    <PresentationDeck
      activeIndex={activeIndex}
      activeSlide={activeSlide}
      onSelectSlide={setActiveIndex}
      slides={slides}
    />
  )
}

export default App
