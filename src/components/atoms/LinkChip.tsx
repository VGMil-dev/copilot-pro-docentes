type LinkChipProps = {
  href: string
  label: string
}

export function LinkChip({ href, label }: LinkChipProps) {
  return (
    <a className="link-chip" href={href} rel="noreferrer" target="_blank">
      <span>{label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  )
}
