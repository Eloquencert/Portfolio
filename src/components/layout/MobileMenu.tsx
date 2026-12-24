import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import type { NavSection } from './navSections'
import { lockPageScroll } from '../../hooks/scrollLock'
import { SocialLinks } from '../ui/SocialLinks'

interface MobileMenuProps {
  name: string
  sections: NavSection[]
  activeId: string
  menuLabel: string
  languageLabel: string
  languageAriaLabel: string
  onLanguageToggle: () => void
}

const DESKTOP_QUERY = '(min-width: 1024px)'

export function MobileMenu({
  name,
  sections,
  activeId,
  menuLabel,
  languageLabel,
  languageAriaLabel,
  onLanguageToggle,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const unlockScroll = lockPageScroll()
    const background = document.querySelectorAll('#main-content, #contact')
    background.forEach((element) => element.setAttribute('inert', ''))

    const desktop = window.matchMedia(DESKTOP_QUERY)
    const closeOnDesktop = () => { if (desktop.matches) setIsOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)

    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      background.forEach((element) => element.removeAttribute('inert'))
      unlockScroll()
    }
  }, [isOpen])

  const toggle = () => {
    const button = buttonRef.current
    const panel = panelRef.current
    if (!isOpen && button && panel) {
      // The panel grows out of the button, so its closed shape is the button's own square.
      const rect = button.getBoundingClientRect()
      const root = document.documentElement
      panel.style.setProperty('--menu-top', `${rect.top}px`)
      panel.style.setProperty('--menu-right', `${root.clientWidth - rect.right}px`)
      panel.style.setProperty('--menu-size', `${rect.width}px`)
    }
    setIsOpen(!isOpen)
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (!isOpen) return
    if (event.key === 'Escape') {
      setIsOpen(false)
      buttonRef.current?.focus()
      return
    }
    if (event.key !== 'Tab') return

    const items = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]')
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div className={`mobile-menu${isOpen ? ' is-open' : ''}`} onKeyDown={handleKeyDown}>
      <button
        className="menu-button"
        type="button"
        aria-label={menuLabel}
        aria-expanded={isOpen}
        aria-controls="mobile-menu-panel"
        ref={buttonRef}
        onClick={toggle}
      >
        <span /><span />
      </button>
      <div className="menu-panel" id="mobile-menu-panel" ref={panelRef} data-lenis-prevent>
        <p className="menu-name">{name}</p>
        <nav aria-label={menuLabel}>
          <ul className="menu-list">
            {sections.map((section, index) => (
              <li key={section.id} style={{ '--menu-index': index } as CSSProperties}>
                <a
                  href={`#${section.id}`}
                  aria-current={section.id === activeId ? 'location' : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="menu-number">{section.number}</span>
                  <span className="menu-label">{section.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-footer">
          <SocialLinks />
          <button className="menu-language" type="button" aria-label={languageAriaLabel} onClick={onLanguageToggle}>
            {languageLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
