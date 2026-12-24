import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import layersPoster from '../../assets/hero-layers.webp'
import { SceneErrorBoundary } from './SceneErrorBoundary'

const LayersScene = lazy(() =>
  import('./LayersScene').then((module) => ({ default: module.LayersScene })),
)

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

let isWebGLSupported: boolean | undefined

/** Checked once, before Three.js is downloaded: without WebGL it would only log errors. */
function supportsWebGL() {
  if (isWebGLSupported === undefined) {
    const context = document.createElement('canvas').getContext('webgl2')
    isWebGLSupported = context !== null
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  }
  return isWebGLSupported
}

function canRenderScene() {
  return window.innerWidth >= 768 && (navigator.hardwareConcurrency || 8) > 4 && supportsWebGL()
}

interface HeroVisualProps {
  label: string
  layers: string[]
}

/** Shows a still image first and replaces it with the 3D scene once that has drawn a frame. */
export function HeroVisual({ label, layers }: HeroVisualProps) {
  const slotRef = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<(HTMLElement | null)[]>([])
  const [isAllowed, setIsAllowed] = useState(canRenderScene)
  const [isIdle, setIsIdle] = useState(false)
  const [isActive, setIsActive] = useState(true)
  const [isStatic, setIsStatic] = useState(() => window.matchMedia(REDUCED_MOTION_QUERY).matches)
  const [isReady, setIsReady] = useState(false)
  const handleReady = useCallback(() => setIsReady(true), [])

  // Three.js is heavy, so it waits until the first screen has loaded and the browser is idle.
  useEffect(() => {
    let timer = 0
    const start = () => {
      if ('requestIdleCallback' in window) window.requestIdleCallback(() => setIsIdle(true), { timeout: 2000 })
      else timer = globalThis.setTimeout(() => setIsIdle(true), 300)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })

    return () => {
      window.removeEventListener('load', start)
      globalThis.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const motionPreference = window.matchMedia(REDUCED_MOTION_QUERY)
    const updateMotion = () => setIsStatic(motionPreference.matches)
    const updateCapability = () => {
      const isNowAllowed = canRenderScene()
      setIsAllowed(isNowAllowed)
      if (!isNowAllowed) setIsReady(false)
    }
    motionPreference.addEventListener('change', updateMotion)
    window.addEventListener('resize', updateCapability)
    return () => {
      motionPreference.removeEventListener('change', updateMotion)
      window.removeEventListener('resize', updateCapability)
    }
  }, [])

  useEffect(() => {
    const slot = slotRef.current
    if (!slot) return

    let isOnScreen = true
    const update = () => setIsActive(isOnScreen && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting
      update()
    })
    observer.observe(slot)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return (
    <div className={`hero-artifact-slot${isReady ? ' is-scene-ready' : ''}`} ref={slotRef} role="img" aria-label={label}>
      <img className="layers-poster" src={layersPoster} width={1130} height={1062} alt="" />
      <div className="layers-canvas">
        {isAllowed && isIdle && (
          <SceneErrorBoundary fallback={null} onError={() => setIsReady(false)}>
            <Suspense fallback={null}>
              <LayersScene
                labelRefs={labelRefs}
                isActive={isActive}
                isStatic={isStatic}
                onReady={handleReady}
              />
            </Suspense>
          </SceneErrorBoundary>
        )}
      </div>
      {layers.map((layer, index) => (
        <span
          className={`layer-label layer-label-${index + 1}`}
          ref={(element) => { labelRefs.current[index] = element }}
          key={index}
        >
          <span>{layer}</span>
          <i />
        </span>
      ))}
    </div>
  )
}
