import { LinkChip } from '../atoms/LinkChip'

type ResourceLinkProps = {
  label: string
  note: string
  url: string
}

export function ResourceLink({ label, note, url }: ResourceLinkProps) {
  return (
    <article className="resource-card">
      <p className="resource-card__label">{label}</p>
      <p className="resource-card__note">{note}</p>
      <LinkChip href={url} label="Abrir referencia" />
    </article>
  )
}
