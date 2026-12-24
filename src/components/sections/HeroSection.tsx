import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, MoveUpRight } from 'lucide-react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import type { PortfolioContent } from '../../data/portfolioContent'
import { ScrambleText } from '../ui/ScrambleText'
import { SocialLinks } from '../ui/SocialLinks'

interface HeroSectionProps {
  name: string
  content: PortfolioContent['hero']
  canvasTargetRef: RefObject<HTMLDivElement | null>
}

export function HeroSection({ name, content, canvasTargetRef }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const headline = headlineRef.current
    if (!section || !headline || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.fromTo(
        headline.querySelectorAll('.hero-title-line'),
        { yPercent: 110, rotate: 2, autoAlpha: 0 },
        { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12, ease: 'power4.out', delay: 0.12 },
      )
      gsap.fromTo(
        section.querySelectorAll('[data-hero-reveal]'),
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.09, ease: 'power3.out', delay: 0.35 },
      )
    }, section)

    return () => context.revert()
  }, [])

  return (
    <section className="hero-section grid-bg" id="top" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero-layout page-container">
        <div className="hero-copy">
          <p className="hero-name" data-hero-reveal>{name}</p>
          <p className="eyebrow hero-eyebrow" data-hero-reveal>
            <span className="eyebrow-mark">✳</span>{content.eyebrow}
          </p>
          <h1 className="hero-title" id="hero-title" ref={headlineRef}>
            {content.headline.map((line, index) => (
              <span className="hero-title-mask" key={line}>
                <span className={`hero-title-line${index === 1 ? ' title-accent' : ''}`}>{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero-description" data-hero-reveal>{content.description}</p>
          <div className="hero-actions" data-hero-reveal>
            <a className="button button-primary" href="#work">
              <ScrambleText>{content.primaryAction}</ScrambleText>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-quiet" href="#contact">
              <ScrambleText>{content.secondaryAction}</ScrambleText>
            </a>
          </div>
          <div className="hero-meta" data-hero-reveal>
            <p className="hero-location mono-label">
              <span className="status-dot" />{content.location}
            </p>
            <SocialLinks />
          </div>
        </div>

        <div className="hero-artifact-column" data-hero-reveal>
          <div
            className="hero-artifact-slot"
            ref={canvasTargetRef}
            data-webgl-target="hero"
            aria-label={content.visualLabel}
          >
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-graphic">
              <div className="graphic-backplate" />
              <div className="graphic-panel panel-back">
                <span className="mono-label">FLOW / 02</span>
                <span className="mini-line line-long" />
                <span className="mini-line" />
                <span className="mini-line line-short" />
              </div>
              <div className="graphic-panel panel-front">
                <div className="panel-topline"><span>DELOX</span><span>●●●</span></div>
                <div className="panel-board">
                  <div className="panel-column">
                    <i /><i /><i />
                  </div>
                  <div className="panel-column active-column">
                    <i /><i />
                  </div>
                  <div className="panel-column">
                    <i /><i /><i />
                  </div>
                </div>
              </div>
              <span className="graphic-cross cross-one">+</span>
              <span className="graphic-cross cross-two">+</span>
              <span className="graphic-index mono-label">FIG. 001 / PRODUCT SYSTEM</span>
            </div>
            <span className="artifact-label mono-label">{content.visualLabel}</span>
          </div>
          <div className="hero-visual-meta">
            <span className="mono-label">{content.visualCaption}</span>
            <MoveUpRight size={17} aria-hidden="true" />
          </div>
          <div className="hero-tags">
            {content.visualTags.map((tag) => <span className="mono-label" key={tag}>{tag}</span>)}
          </div>
        </div>
      </div>
      <a className="scroll-cue mono-label" href="#about" data-hero-reveal>
        <span>SCROLL TO EXPLORE</span><ArrowDown size={14} aria-hidden="true" />
      </a>
      <span className="hero-index mono-label" aria-hidden="true">48° 22&apos; 00.0&quot;N<br />31° 10&apos; 00.0&quot;E</span>
    </section>
  )
}
