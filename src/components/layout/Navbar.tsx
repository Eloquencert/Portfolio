import { ArrowUpRight, Menu } from 'lucide-react'
import type { Language } from '../../data/portfolioContent'
import { ScrambleText } from '../ui/ScrambleText'

interface NavbarProps {
  name: string
  content: {
    homeLabel: string
    skipToContent: string
    marquee: string
    about: string
    work: string
    lab: string
    contact: string
    availability: string
    resume: string
  }
  language: Language
  onLanguageChange: (language: Language) => void
}

export function Navbar({ name, content, language, onLanguageChange }: NavbarProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#top" aria-label={`${name} — ${content.homeLabel}`}>
          <span className="wordmark-mark">D</span>
          <span>{name}</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about"><ScrambleText>{content.about}</ScrambleText></a>
          <a href="#work"><ScrambleText>{content.work}</ScrambleText></a>
          <a href="#lab"><ScrambleText>{content.lab}</ScrambleText></a>
          <a href="#contact"><ScrambleText>{content.contact}</ScrambleText></a>
        </nav>
        <div className="header-actions">
          <span className="availability-indicator">
            <span className="status-dot" />
            <span>{content.availability}</span>
          </span>
          <button
            className="language-toggle"
            type="button"
            aria-label={`Switch language to ${language === 'UA' ? 'English' : 'Ukrainian'}`}
            onClick={() => onLanguageChange(language === 'UA' ? 'EN' : 'UA')}
          >
            {content.resume}
          </button>
          <a className="mobile-menu-link" href="#contact" aria-label={content.contact}>
            <Menu size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="header-rule" />
      <div className="header-marquee" aria-hidden="true">
        <span>{content.marquee}&nbsp; / &nbsp;</span>
        <span>{content.marquee}&nbsp; / &nbsp;</span>
      </div>
      <a className="skip-link" href="#main-content">{content.skipToContent} <ArrowUpRight size={14} /></a>
    </header>
  )
}
