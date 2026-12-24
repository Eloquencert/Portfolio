import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Moves [data-parallax] layers by the given number of pixels while the section scrolls away. */
export function useHeroParallax(sectionRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const media = gsap.matchMedia()
    media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      section.querySelectorAll<HTMLElement>('[data-parallax]').forEach((layer) => {
        gsap.to(layer, {
          y: Number(layer.dataset.parallax),
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    })
    return () => media.revert()
  }, [sectionRef])
}
