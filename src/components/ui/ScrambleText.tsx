import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface ScrambleTextProps {
  children: string
}

const SCRAMBLE_CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export function ScrambleText({ children }: ScrambleTextProps) {
  const textRef = useRef<HTMLSpanElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)

  useEffect(() => {
    tweenRef.current?.kill()
    if (textRef.current) textRef.current.textContent = children
  }, [children])

  const scramble = () => {
    const element = textRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    tweenRef.current?.kill()
    const progress = { value: 0 }
    tweenRef.current = gsap.to(progress, {
      value: 1,
      duration: 0.55,
      ease: 'none',
      onUpdate: () => {
        const revealedCharacters = Math.floor(progress.value * children.length)
        element.textContent = Array.from(children)
          .map((character, index) => {
            if (character === ' ' || index < revealedCharacters) return character
            return SCRAMBLE_CHARACTERS[Math.floor(Math.random() * SCRAMBLE_CHARACTERS.length)]
          })
          .join('')
      },
      onComplete: () => {
        element.textContent = children
      },
    })
  }

  return (
    <span ref={textRef} aria-label={children} onMouseEnter={scramble} onFocus={scramble}>
      {children}
    </span>
  )
}
