import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSectionReveal<T extends HTMLElement>() {
  const sectionRef = useRef<T>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      const items = section.querySelectorAll<HTMLElement>('[data-reveal]')
      gsap.fromTo(
        items,
        // Opacity only: visibility would take unrevealed links out of the Tab order.
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          // An inline transform left behind would override the CSS :hover one.
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        },
      )
    }, section)

    return () => context.revert()
  }, [])

  return sectionRef
}
