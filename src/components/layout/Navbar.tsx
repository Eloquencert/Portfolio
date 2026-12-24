import { ArrowUpRight } from 'lucide-react'
import type { Language, PortfolioContent } from '../../data/portfolioContent'
import { usePageProgress } from '../../hooks/usePageProgress'
import { ScrambleText } from '../ui/ScrambleText'
import { MobileMenu } from './MobileMenu'
import { getNavSections, SECTION_IDS } from './navSections'
import { SectionRail } from './SectionRail'

// Two identical halves make the loop seamless; each is wider than a 4K screen.
const MARQUEE_COPIES = 28

interface NavbarProps {
  name: string
  content: PortfolioContent['navigation']
  language: Language
  onLanguageChange: (language: Language) => void
}

export function Navbar({ name, content, language, onLanguageChange }: NavbarProps) {
  const { activeIndex, isCompact, progressRef } = usePageProgress(SECTION_IDS)
  const sections = getNavSections(content)
  const languageAriaLabel = `Switch language to ${language === 'UA' ? 'English' : 'Ukrainian'}`
  const toggleLanguage = () => onLanguageChange(language === 'UA' ? 'EN' : 'UA')

  return (
    <>
      <header className="site-header">
        <a className="skip-link" href="#main-content">{content.skipToContent} <ArrowUpRight size={14} aria-hidden="true" /></a>
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label={`${name} — ${content.homeLabel}`}>
            <span className="wordmark-mark">D</span>
            <span>{name}</span>
          </a>
          <nav className="desktop-nav" aria-label={content.mainNavLabel}>
            {sections.slice(1).map((section) => (
              <a href={`#${section.id}`} key={section.id}><ScrambleText>{section.label}</ScrambleText></a>
            ))}
          </nav>
          <div className="header-actions">
            <span className="availability-indicator">
              <span className="status-dot" />
              <span>{content.availability}</span>
            </span>
            <button
              className="language-toggle"
              type="button"
              aria-label={languageAriaLabel}
              onClick={toggleLanguage}
            >
              {content.languageLabel}
            </button>
            <MobileMenu
              name={name}
              sections={sections.slice(1)}
              activeId={sections[activeIndex].id}
              menuLabel={content.menuLabel}
              languageLabel={content.languageLabel}
              languageAriaLabel={languageAriaLabel}
              onLanguageToggle={toggleLanguage}
            />
          </div>
        </div>
      </header>
      <div className="header-marquee-strip" aria-hidden="true">
        <div className="header-marquee">
          {Array.from({ length: MARQUEE_COPIES }, (_, index) => <span key={index}>{content.marquee}</span>)}
        </div>
      </div>
      <SectionRail
        sections={sections}
        activeIndex={activeIndex}
        isVisible={isCompact}
        label={content.railLabel}
        progressRef={progressRef}
      />
    </>
  )
}
