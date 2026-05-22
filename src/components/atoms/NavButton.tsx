type NavButtonProps = {
  direction: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
}

export function NavButton({ direction, disabled, onClick }: NavButtonProps) {
  const label = direction === 'prev' ? 'Anterior' : 'Siguiente'
  const icon = direction === 'prev' ? '←' : '→'

  return (
    <button
      aria-label={label}
      className="nav-button"
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      <span aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </button>
  )
}
