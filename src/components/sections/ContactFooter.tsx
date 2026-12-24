import { ArrowUpRight } from 'lucide-react'
import { CONTACT_EMAIL } from '../../data/contacts'
import type { PortfolioContent } from '../../data/portfolioContent'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { ScrambleText } from '../ui/ScrambleText'
import { SocialLinks } from '../ui/SocialLinks'

interface ContactFooterProps {
  name: string
  content: PortfolioContent['contact']
}

const CURRENT_YEAR = new Date().getFullYear()

export function ContactFooter({ name, content }: ContactFooterProps) {
  const sectionRef = useSectionReveal<HTMLElement>()

  return (
    <footer className="contact-section" id="contact" ref={sectionRef} aria-labelledby="contact-title">
      <div className="contact-grid grid-bg">
        <div className="page-container contact-content">
          <p className="eyebrow mono-label" data-reveal>{content.eyebrow}</p>
          <h2 className="contact-title" id="contact-title" data-reveal>{content.title}</h2>
          <div className="contact-bottom" data-reveal>
            <p>{content.description}</p>
            <div className="contact-actions">
              <a className="button button-primary contact-cta" href={`mailto:${CONTACT_EMAIL}?subject=Project%20inquiry`}>
                <ScrambleText>{content.action}</ScrambleText><ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <span className="contact-email">{CONTACT_EMAIL}</span>
              <SocialLinks />
            </div>
          </div>
          <p className="contact-availability mono-label" data-reveal>
            <span className="status-dot" />{content.availability}
          </p>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <a className="wordmark" href="#top">
          <span className="wordmark-mark">D</span><span>{name}</span>
        </a>
        <span className="footer-note mono-label">{content.footerNote}</span>
        <a className="back-to-top mono-label" href="#top">{content.backToTop}</a>
        <span className="footer-year mono-label">© {CURRENT_YEAR}</span>
      </div>
    </footer>
  )
}
