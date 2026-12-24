import type { PortfolioContent } from '../../data/portfolioContent'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { ReorderDemo } from '../ui/ReorderDemo'

interface EngineeringLabSectionProps {
  content: PortfolioContent['lab']
}

export function EngineeringLabSection({ content }: EngineeringLabSectionProps) {
  const sectionRef = useSectionReveal<HTMLElement>()

  return (
    <section className="section-block lab-section" id="lab" ref={sectionRef} aria-labelledby="lab-title">
      <div className="page-container">
        <div className="section-heading">
          <p className="eyebrow mono-label" data-reveal>{content.eyebrow}</p>
          <div className="section-heading-row" data-reveal>
            <h2 className="section-title" id="lab-title">{content.title}</h2>
            <p className="section-intro">{content.description}</p>
          </div>
        </div>
        <ReorderDemo content={content.demo} />
      </div>
    </section>
  )
}
