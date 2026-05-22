type SlideCounterProps = {
  current: number
  total: number
}

export function SlideCounter({ current, total }: SlideCounterProps) {
  return (
    <div className="slide-counter" aria-label={`Slide ${current} de ${total}`}>
      <span>{String(current).padStart(2, '0')}</span>
      <span className="slide-counter__divider" />
      <span>{String(total).padStart(2, '0')}</span>
    </div>
  )
}
