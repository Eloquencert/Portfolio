import { lazy, Suspense, useEffect, useState, type RefObject } from 'react'
import type { ShaderControls } from '../../data/shaderControls'
import { SceneErrorBoundary } from './SceneErrorBoundary'

const SceneCanvas = lazy(() =>
  import('./SceneCanvas').then((module) => ({ default: module.SceneCanvas })),
)

interface SceneCanvasLoaderProps {
  heroTargetRef: RefObject<HTMLDivElement | null>
  casePreviewRef: RefObject<HTMLDivElement | null>
  controls: ShaderControls
}

function canRenderScene() {
  return window.innerWidth >= 768 && (navigator.hardwareConcurrency || 8) > 4
}

export function SceneCanvasLoader(props: SceneCanvasLoaderProps) {
  const [enabled, setEnabled] = useState(canRenderScene)

  useEffect(() => {
    const updateCapability = () => setEnabled(canRenderScene())
    window.addEventListener('resize', updateCapability)
    return () => window.removeEventListener('resize', updateCapability)
  }, [])

  if (!enabled) return null

  return (
    <SceneErrorBoundary fallback={null}>
      <Suspense fallback={null}>
        <SceneCanvas {...props} />
      </Suspense>
    </SceneErrorBoundary>
  )
}
