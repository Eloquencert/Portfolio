import type Lenis from 'lenis'

let activeLenis: Lenis | null = null

export function registerLenis(lenis: Lenis | null) {
  activeLenis = lenis
}

/** Blocks page scrolling, including Lenis, and returns the function that restores it. */
export function lockPageScroll() {
  const root = document.documentElement
  const previousOverflow = root.style.overflow
  root.style.overflow = 'hidden'
  activeLenis?.stop()

  return () => {
    root.style.overflow = previousOverflow
    activeLenis?.start()
  }
}
