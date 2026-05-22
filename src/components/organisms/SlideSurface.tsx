import type { Slide } from '../../content/slides'
import { ResourceLink } from '../molecules/ResourceLink'
import { StatCard } from '../molecules/StatCard'
import { StepCard } from '../molecules/StepCard'

type SlideSurfaceProps = {
  slide: Slide
}

export function SlideSurface({ slide }: SlideSurfaceProps) {
  return (
    <section className={`slide-surface slide-surface--${slide.mood}`}>
      <div className="slide-surface__texture" aria-hidden="true" />

      <header className="slide-surface__header">
        <p className="slide-surface__kicker">{slide.kicker}</p>
        <h2>{slide.title}</h2>
        <p className="slide-surface__subtitle">{slide.subtitle}</p>
      </header>

      {slide.stats ? (
        <div className="slide-surface__stats">
          {slide.stats.map((stat) => (
            <StatCard key={`${slide.id}-${stat.label}`} {...stat} />
          ))}
        </div>
      ) : null}

      <div className="slide-surface__body">
        <div className="slide-surface__primary">
          {slide.quote ? <blockquote className="hero-quote">“{slide.quote}”</blockquote> : null}

          {slide.steps ? (
            <div className="steps-grid">
              {slide.steps.map((step, index) => (
                <StepCard
                  key={`${slide.id}-${step.title}`}
                  detail={step.detail}
                  index={index + 1}
                  title={step.title}
                />
              ))}
            </div>
          ) : null}

          {slide.bullets ? (
            <ul className="bullet-list">
              {slide.bullets.map((bullet) => (
                <li key={`${slide.id}-${bullet}`}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <aside className="slide-surface__secondary">
          <article className="callout-card">
            <p className="callout-card__eyebrow">Lo que hay que subrayar</p>
            <h3>{slide.calloutTitle}</h3>
            <p>{slide.calloutBody}</p>
          </article>

          {slide.resources ? (
            <div className="resources-grid">
              {slide.resources.map((resource) => (
                <ResourceLink key={`${slide.id}-${resource.label}`} {...resource} />
              ))}
            </div>
          ) : null}
        </aside>
      </div>
    </section>
  )
}
