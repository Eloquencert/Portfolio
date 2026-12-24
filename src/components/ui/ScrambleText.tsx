import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface ScrambleTextProps {
  children: string
}

const SCRAMBLE_CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

/** Scrambles its text when the surrounding link or button is hovered or focused from the keyboard. */
export function ScrambleText({ children }: ScrambleTextProps) {
  const textRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = textRef.current
    const control = element?.closest('a, button')
    if (!element || !control) return

    let tween: gsap.core.Tween | null = null
    const scramble = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      tween?.kill()
      const progress = { value: 0 }
      tween = gsap.to(progress, {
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
    const scrambleOnKeyboardFocus = () => {
      if (control.matches(':focus-visible')) scramble()
    }

    control.addEventListener('mouseenter', scramble)
    control.addEventListener('focus', scrambleOnKeyboardFocus)
    return () => {
      control.removeEventListener('mouseenter', scramble)
      control.removeEventListener('focus', scrambleOnKeyboardFocus)
      tween?.kill()
      element.textContent = children
    }
  }, [children])

  // Screen readers get the stable copy, so the name of the control never turns into random letters.
  return (
    <>
      <span className="sr-only">{children}</span>
      <span ref={textRef} aria-hidden="true">{children}</span>
    </>
  )
}
