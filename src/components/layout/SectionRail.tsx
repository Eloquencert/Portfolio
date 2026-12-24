import { useEffect, useRef, useState, type FocusEvent, type PointerEvent, type RefObject } from 'react'
import type { NavSection } from './navSections'

interface SectionRailProps {
  sections: NavSection[]
  activeIndex: number
  isVisible: boolean
  label: string
  progressRef: RefObject<HTMLSpanElement | null>
}

/** Desktop navigation after the header scrolls away. It lives in the page gutter, beside the content. */
export function SectionRail({ sections, activeIndex, isVisible, label, progressRef }: SectionRailProps) {
  const railRef = useRef<HTMLElement>(null)
  const isMouseRef = useRef(false)
  const [isOpen, setIsOpen] = useState(false)
  const active = sections[activeIndex]
  const isExpanded = isOpen && isVisible

  useEffect(() => {
    if (!isExpanded) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const rail = railRef.current
      if (rail?.contains(document.activeElement)) rail.querySelector('button')?.focus()
      setIsOpen(false)
    }
    const closeOutside = (event: globalThis.PointerEvent) => {
      if (!railRef.current?.contains(event.target as Node)) setIsOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [isExpanded])

  const handleHover = (event: PointerEvent, open: boolean) => {
    if (event.pointerType === 'mouse') setIsOpen(open)
  }
  const handleFocus = (event: FocusEvent) => {
    // A tap also focuses the button; opening here would make the following click close it again.
    if (event.target.matches(':focus-visible') && !event.currentTarget.contains(event.relatedTarget)) {
      setIsOpen(true)
    }
  }
  const handleBlur = (event: FocusEvent) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
  }

  return (
    <>
      <span className={`rail-morph-line${isVisible ? ' is-collapsed' : ''}`} aria-hidden="true" />
      <nav
        className={`section-rail${isVisible ? ' is-visible' : ''}${isExpanded ? ' is-open' : ''}`}
        aria-label={label}
        ref={railRef}
        onPointerEnter={(event) => handleHover(event, true)}
        onPointerLeave={(event) => handleHover(event, false)}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        <button
          className="rail-face"
          type="button"
          aria-expanded={isExpanded}
          aria-controls="section-rail-list"
          onPointerDown={(event) => { isMouseRef.current = event.pointerType === 'mouse' }}
          onClick={(event) => {
            // The mouse already opened the list by hovering; touch and keyboard toggle it.
            const openedByHover = isMouseRef.current && event.detail > 0
            setIsOpen((open) => openedByHover || !open)
          }}
        >
          <span className="rail-number">{active.number}</span>
          <span className="rail-label">{active.label}</span>
          <span className="rail-track" aria-hidden="true"><span ref={progressRef} /></span>
        </button>
        <ul className="rail-list" id="section-rail-list">
          {sections.map((section, index) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={index === activeIndex ? 'location' : undefined}
                onClick={() => setIsOpen(false)}
              >
                <span>{section.number}</span>{section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
