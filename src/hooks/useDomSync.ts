import { useCallback, useLayoutEffect, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type { Object3D } from 'three'

export function useDomSync(
  targetRef: RefObject<HTMLElement | null>,
  objectRef: RefObject<Object3D | null>,
  scaleX = 1,
  scaleY = 1,
  offsetY = 0,
  z = 5,
) {
  const { size } = useThree()

  const sync = useCallback(() => {
    const target = targetRef.current
    const object = objectRef.current
    if (!target || !object) return

    const rect = target.getBoundingClientRect()
    const isInViewport = rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < size.height
    object.visible = isInViewport
    if (!isInViewport) return

    object.position.set(
      rect.left + rect.width / 2 - size.width / 2,
      size.height / 2 - rect.top - rect.height / 2 + rect.height * offsetY,
      z,
    )
    object.scale.set(rect.width * scaleX, rect.height * scaleY, 1)
  }, [objectRef, offsetY, scaleX, scaleY, size.height, size.width, targetRef, z])

  useLayoutEffect(() => {
    sync()
    window.addEventListener('resize', sync)
    window.addEventListener('scroll', sync, { passive: true })
    const target = targetRef.current
    const observer = target ? new ResizeObserver(sync) : null
    if (target) observer?.observe(target)

    return () => {
      window.removeEventListener('resize', sync)
      window.removeEventListener('scroll', sync)
      observer?.disconnect()
    }
  }, [sync, targetRef])

  useFrame(sync)
}
