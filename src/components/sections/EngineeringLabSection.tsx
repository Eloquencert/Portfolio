import type { CSSProperties } from 'react'
import { ArrowUpRight, Power } from 'lucide-react'
import type { PortfolioContent } from '../../data/portfolioContent'
import type { ShaderControls } from '../../data/shaderControls'
import { useSectionReveal } from '../../hooks/useSectionReveal'

interface EngineeringLabSectionProps {
  content: PortfolioContent['lab']
  controls: ShaderControls
  onControlsChange: (changes: Partial<ShaderControls>) => void
}

type LabStyle = CSSProperties & {
  '--lab-intensity': number
  '--lab-wave-angle': string
  '--lab-rgb-shift': string
}

export function EngineeringLabSection({
  content,
  controls,
  onControlsChange,
}: EngineeringLabSectionProps) {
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
        <div className="lab-layout">
          <div className="lab-controls" data-reveal>
            <div className="lab-controls-heading">
              <span className="mono-label">{content.controlLabel}</span>
              <span className="lab-index mono-label">CTRL / 01</span>
            </div>
            <label className="range-control" htmlFor="lab-intensity">
              <span className="control-label-row">
                <span>{content.intensityLabel}</span>
                <span className="mono-label">{controls.distortionIntensity}%</span>
              </span>
              <input
                id="lab-intensity"
                type="range"
                min="0"
                max="100"
                value={controls.distortionIntensity}
                onChange={(event) => onControlsChange({ distortionIntensity: Number(event.target.value) })}
              />
              <span className="range-extremes mono-label">
                <span>{content.rangeEnds.intensityLow}</span><span>{content.rangeEnds.intensityHigh}</span>
              </span>
            </label>
            <label className="range-control" htmlFor="lab-wave-speed">
              <span className="control-label-row">
                <span>{content.waveSpeedLabel}</span>
                <span className="mono-label">{controls.waveSpeed}%</span>
              </span>
              <input
                id="lab-wave-speed"
                type="range"
                min="0"
                max="100"
                value={controls.waveSpeed}
                onChange={(event) => onControlsChange({ waveSpeed: Number(event.target.value) })}
              />
              <span className="range-extremes mono-label">
                <span>{content.rangeEnds.speedLow}</span><span>{content.rangeEnds.speedHigh}</span>
              </span>
            </label>
            <label className="range-control" htmlFor="lab-rgb-shift">
              <span className="control-label-row">
                <span>{content.rgbShiftLabel}</span>
                <span className="mono-label">{controls.rgbShift}%</span>
              </span>
              <input
                id="lab-rgb-shift"
                type="range"
                min="0"
                max="100"
                value={controls.rgbShift}
                onChange={(event) => onControlsChange({ rgbShift: Number(event.target.value) })}
              />
              <span className="range-extremes mono-label">
                <span>{content.rangeEnds.rgbLow}</span><span>{content.rangeEnds.rgbHigh}</span>
              </span>
            </label>
            <div className="motion-control">
              <div>
                <span className="control-label-row">{content.motionLabel}</span>
                <span className="mono-label motion-state">
                  {controls.motionEnabled ? content.enabled : content.paused}
                </span>
              </div>
              <button
                className={`motion-toggle${controls.motionEnabled ? ' is-on' : ''}`}
                type="button"
                role="switch"
                aria-checked={controls.motionEnabled}
                aria-label={content.motionLabel}
                onClick={() => onControlsChange({ motionEnabled: !controls.motionEnabled })}
              >
                <span />
              </button>
            </div>
            <div className="lab-system-status"><span className="status-dot" />{content.status}</div>
          </div>
          <div
            className={`lab-preview${controls.motionEnabled ? ' motion-enabled' : ''}`}
            style={{
              '--lab-intensity': controls.distortionIntensity / 100,
              '--lab-wave-angle': `${controls.waveSpeed * 0.6}deg`,
              '--lab-rgb-shift': `${controls.rgbShift / 100 * 8}px`,
            } as LabStyle}
            data-reveal
          >
            <div className="lab-preview-topline">
              <span className="mono-label">{content.previewLabel}</span>
              <span className="lab-power"><Power size={14} /> {content.frameRate}</span>
            </div>
            <div className="lab-preview-content">
              <span className="lab-preview-orbit orbit-one" />
              <span className="lab-preview-orbit orbit-two" />
              <div className="lab-preview-copy">
                <span className="mono-label">{content.interactionLabel} / 001</span>
                <h3>{content.previewTitle}</h3>
                <p>{content.previewBody}</p>
                <button className="lab-demo-button" type="button">
                  {content.previewAction}<ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
              <span className="lab-preview-symbol" aria-hidden="true">↗</span>
            </div>
            <div className="lab-preview-bottomline mono-label">
              <span>{content.activeResponseLabel}</span>
              <span>U: {controls.distortionIntensity.toString().padStart(3, '0')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
