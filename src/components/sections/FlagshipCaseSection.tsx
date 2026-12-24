import { ArrowUpRight } from 'lucide-react'
import boardLarge from '../../assets/delox-board-1908.webp'
import boardMedium from '../../assets/delox-board-954.webp'
import boardMobile from '../../assets/delox-board-mobile.webp'
import { DELOX_REPO_URL } from '../../data/contacts'
import type { PortfolioContent } from '../../data/portfolioContent'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { ScrambleText } from '../ui/ScrambleText'

interface FlagshipCaseSectionProps {
  content: PortfolioContent['caseStudy']
}

export function FlagshipCaseSection({ content }: FlagshipCaseSectionProps) {
  const sectionRef = useSectionReveal<HTMLElement>()

  return (
    <section className="section-block case-section" id="work" ref={sectionRef} aria-labelledby="case-title">
      <div className="page-container">
        <div className="section-heading case-heading">
          <p className="eyebrow mono-label" data-reveal>{content.eyebrow}</p>
          <div className="case-heading-row" data-reveal>
            <div>
              <h2 className="section-title" id="case-title">{content.title}</h2>
              <p className="case-summary">{content.summary}</p>
            </div>
            <a className="button button-primary case-code-link" href={DELOX_REPO_URL} target="_blank" rel="noreferrer">
              <ScrambleText>{content.action}</ScrambleText><ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <picture className="case-screenshot" data-reveal>
          {/* Phones get a crop of the board: the full window would be unreadable there. */}
          <source media="(max-width: 600px)" srcSet={boardMobile} width={608} height={330} />
          <img
            src={boardLarge}
            srcSet={`${boardMedium} 954w, ${boardLarge} 1908w`}
            sizes="(min-width: 1600px) 1520px, 92vw"
            width={1908}
            height={1054}
            alt={content.screenshotAlt}
            loading="lazy"
            decoding="async"
          />
        </picture>

        <div className="case-details">
          <p className="case-intro" data-reveal>{content.description}</p>
          <div className="case-problem-solution" data-reveal>
            <div>
              <span className="eyebrow mono-label">{content.challengeLabel}</span>
              <p>{content.challenge}</p>
            </div>
            <div>
              <span className="eyebrow mono-label">{content.approachLabel}</span>
              <p>{content.approach}</p>
            </div>
          </div>
        </div>

        <div className="case-architecture">
          <h3 className="case-architecture-title" data-reveal>{content.architectureLabel}</h3>
          <dl>
            {content.architecture.map(({ title, text }) => (
              <div key={title} data-reveal>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="case-stack-row" data-reveal>
          <span className="eyebrow mono-label">{content.stackLabel}</span>
          <div className="tag-list">
            {content.stack.map((tag) => <span className="tag mono-label" key={tag}>{tag}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}
