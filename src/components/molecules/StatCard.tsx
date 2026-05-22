import { Badge } from '../atoms/Badge'

type StatCardProps = {
  label: string
  value: string
  tone?: 'neutral' | 'accent' | 'warning'
}

export function StatCard({ label, value, tone = 'neutral' }: StatCardProps) {
  return (
    <article className="stat-card">
      <Badge tone={tone}>{label}</Badge>
      <p className="stat-card__value">{value}</p>
    </article>
  )
}
