type StepCardProps = {
  index: number
  title: string
  detail: string
}

export function StepCard({ index, title, detail }: StepCardProps) {
  return (
    <article className="step-card">
      <div className="step-card__index">{String(index).padStart(2, '0')}</div>
      <div>
        <h3>{title}</h3>
        <p>{detail}</p>
      </div>
    </article>
  )
}
