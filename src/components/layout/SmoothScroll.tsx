import { useEffect, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { registerLenis } from '../../hooks/scrollLock'

gsap.registerPlugin(ScrollTrigger)

interface SmoothScrollProps {
  children: ReactNode
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: !motionPreference.matches,
      autoRaf: false,
    })

    const tick = (time: number) => lenis.raf(time * 1000)

    registerLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', ScrollTrigger.update)
      gsap.ticker.remove(tick)
      registerLenis(null)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
