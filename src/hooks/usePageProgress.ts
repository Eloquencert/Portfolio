import { useEffect, useRef, useState } from 'react'

// Two thresholds instead of one, so the rail does not flicker when scrolling stops at the edge.
const COMPACT_ON = 140
const COMPACT_OFF = 60

/** Tracks the current section, whether the header has scrolled away, and the page progress bar. */
export function usePageProgress(sectionIds: readonly string[]) {
  const progressRef = useRef<HTMLSpanElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isCompact, setIsCompact] = useState(false)

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      // Written straight to the DOM: this changes every frame while scrolling.
      if (progressRef.current) progressRef.current.style.transform = `scaleY(${progress})`

      setIsCompact((current) => window.scrollY > (current ? COMPACT_OFF : COMPACT_ON))

      const line = window.innerHeight * 0.4
      let current = 0
      sectionIds.forEach((id, index) => {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= line) current = index
      })
      setActiveIndex(progress > 0.995 ? sectionIds.length - 1 : current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sectionIds])

  return { activeIndex, isCompact, progressRef }
}
