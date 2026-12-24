import type { PointerEvent, RefObject } from 'react'
import { ArrowDownRight, ArrowUpRight, Check, Circle } from 'lucide-react'
import type { PortfolioContent } from '../../data/portfolioContent'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { webglPointerState } from '../../hooks/webglState'
import { ScrambleText } from '../ui/ScrambleText'

interface FlagshipCaseSectionProps {
  content: PortfolioContent['caseStudy']
  canvasTargetRef: RefObject<HTMLDivElement | null>
}

export function FlagshipCaseSection({ content, canvasTargetRef }: FlagshipCaseSectionProps) {
  const sectionRef = useSectionReveal<HTMLElement>()
  const updatePointer = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    webglPointerState.mouseX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    webglPointerState.mouseY = 1 - Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
  }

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
            <span className="case-stamp mono-label">CASE / 001<br />PRODUCT SYSTEM</span>
          </div>
        </div>

        <div
          className="case-preview-stage"
          data-webgl-target="delox-preview"
          ref={canvasTargetRef}
          data-reveal
          aria-label={content.previewLabel}
          onPointerEnter={() => { webglPointerState.hover = 1 }}
          onPointerMove={updatePointer}
          onPointerLeave={() => { webglPointerState.hover = 0 }}
        >
          <div className="preview-toolbar">
            <span className="preview-brand"><span className="delox-mark">D</span> DELOX</span>
            <span className="preview-breadcrumb mono-label">{content.previewLabel}</span>
            <span className="preview-avatar mono-label">DS</span>
          </div>
          <div className="preview-content">
            <div className="preview-project-heading">
              <div>
                <span className="mono-label">PROJECT / 04</span>
                <h3>{content.previewTitle}</h3>
              </div>
              <button type="button" className="preview-add-button" aria-label={content.addTaskLabel}>+</button>
            </div>
            <div className="kanban-columns">
              {content.previewColumns.map((column, index) => (
                <div className="kanban-column" key={column}>
                  <div className="kanban-column-heading">
                    <span><Circle size={8} className={`column-dot dot-${index}`} />{column}</span>
                    <span className="mono-label">0{index + 1}</span>
                  </div>
                  <article className="kanban-card">
                    <span className="mono-label">{content.taskPrefix} / 0{index + 1}</span>
                    <p>{content.previewTasks[index]}</p>
                    <div className="kanban-card-footer">
                      <span className="task-priority">{index === 1 ? content.highPriority : content.normalPriority}</span>
                      <span className="task-avatar">{['AK', 'MK', 'DS'][index]}</span>
                    </div>
                  </article>
                  {index === 2 && <div className="complete-chip"><Check size={11} /> {content.shippedLabel}</div>}
                </div>
              ))}
            </div>
          </div>
          <span className="preview-corner mono-label">LIVE INTERFACE / FIG 01</span>
        </div>

        <div className="case-details">
          <div className="case-description" data-reveal>
            <p className="case-intro">{content.description}</p>
            <div className="case-problem-solution">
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
          <div className="case-features" data-reveal>
            <span className="eyebrow mono-label">{content.featuresLabel}</span>
            <ul>
              {content.features.map((feature) => (
                <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="case-metrics" data-reveal>
          {content.metrics.map((metric, index) => (
            <div className="metric-item" key={metric.label}>
              <span className="metric-value">{metric.value}<sup> / 0{index + 1}</sup></span>
              <span className="mono-label">{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="case-stack-row" data-reveal>
          <span className="eyebrow mono-label">{content.stackLabel}</span>
          <div className="tag-list">
            {content.stack.map((tag) => <span className="tag mono-label" key={tag}>{tag}</span>)}
          </div>
        </div>
        <a className="case-more-link mono-label" href="#contact" data-reveal>
          <ScrambleText>{content.action}</ScrambleText><ArrowDownRight size={17} aria-hidden="true" />
          <ArrowUpRight className="case-link-arrow" size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
