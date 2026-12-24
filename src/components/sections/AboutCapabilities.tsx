import { ArrowUpRight } from 'lucide-react'
import type { PortfolioContent } from '../../data/portfolioContent'
import { useSectionReveal } from '../../hooks/useSectionReveal'

interface AboutCapabilitiesProps {
  content: PortfolioContent['about']
}

export function AboutCapabilities({ content }: AboutCapabilitiesProps) {
  const sectionRef = useSectionReveal<HTMLElement>()

  return (
    <section className="section-block about-section" id="about" ref={sectionRef} aria-labelledby="about-title">
      <div className="page-container">
        <div className="section-heading">
          <p className="eyebrow mono-label" data-reveal>{content.eyebrow}</p>
          <div className="section-heading-row" data-reveal>
            <h2 className="section-title" id="about-title">{content.title}</h2>
            <p className="section-intro">{content.description}</p>
          </div>
        </div>

        <div className="capability-grid">
          {content.capabilities.map((capability) => (
            <article className="capability-card" data-reveal key={capability.number}>
              <div className="card-topline">
                <span className="mono-label">[{capability.number}]</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </div>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <div className="tag-list">
                {capability.tags.map((tag) => <span className="tag mono-label" key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>

        <div className="stack-row" data-reveal>
          <span className="eyebrow mono-label">{content.stackLabel}</span>
          <div className="stack-list">
            {content.stack.map((item) => <span className="stack-item" key={item}>{item}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}
