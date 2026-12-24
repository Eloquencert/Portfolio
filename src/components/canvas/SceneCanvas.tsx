import { Suspense, useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { ChromaticAberration, EffectComposer, Noise } from '@react-three/postprocessing'
import type { ChromaticAberrationEffect } from 'postprocessing'
import { HeroArtifact } from './HeroArtifact'
import { KineticRibbon } from './KineticRibbon'
import { DistortionPlane } from './DistortionPlane'
import type { ShaderControls } from '../../data/shaderControls'
import { scrollState } from '../../hooks/scrollState'
import { webglPointerState } from '../../hooks/webglState'

const ENVIRONMENT_MAP_URL = `${import.meta.env.BASE_URL}hdri/potsdamer_platz_1k.hdr`

interface SceneCanvasProps {
  heroTargetRef: RefObject<HTMLDivElement | null>
  casePreviewRef: RefObject<HTMLDivElement | null>
  controls: ShaderControls
}

function updateChromaticOffset(effect: ChromaticAberrationEffect | null, velocity: number) {
  const shift = Math.min(Math.abs(velocity) * 0.00002, 0.004)
  // Effect uniforms are mutated per frame to avoid React renders.
  // oxlint-disable-next-line react/immutability
  effect?.offset.set(0.00025 + shift, 0.00025 + shift)
}

function SceneEffects() {
  const chromaticRef = useRef<ChromaticAberrationEffect>(null)

  useFrame(() => {
    updateChromaticOffset(chromaticRef.current, scrollState.velocity)
  })

  return (
    <EffectComposer multisampling={0}>
      <Noise opacity={0.035} />
      <ChromaticAberration ref={chromaticRef} offset={[0.00025, 0.00025]} />
    </EffectComposer>
  )
}

export function SceneCanvas({ heroTargetRef, casePreviewRef, controls }: SceneCanvasProps) {
  const [viewport, setViewport] = useState(() => ({
    width: document.documentElement.clientWidth,
    height: window.innerHeight,
  }))
  const [webglReady, setWebglReady] = useState(false)
  const processorCount = navigator.hardwareConcurrency || 8
  const lowPower = viewport.width < 768 || processorCount <= 4

  const onCreated = useCallback(({ gl }: { gl: { setClearColor: (color: number, alpha: number) => void } }) => {
    gl.setClearColor(0x000000, 0)
    setWebglReady(true)
  }, [])

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: document.documentElement.clientWidth,
        height: window.innerHeight,
      })
    }
    window.addEventListener('resize', updateViewport)
    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (webglReady && !lowPower) root.classList.add('webgl-ready')
    else root.classList.remove('webgl-ready')

    return () => root.classList.remove('webgl-ready')
  }, [lowPower, webglReady])

  useEffect(() => {
    if (lowPower) return

    const trackPointer = (event: PointerEvent) => {
      webglPointerState.cursorX = (event.clientX / window.innerWidth - 0.5) * 2
      webglPointerState.cursorY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    window.addEventListener('pointermove', trackPointer, { passive: true })
    return () => {
      window.removeEventListener('pointermove', trackPointer)
      webglPointerState.hover = 0
    }
  }, [lowPower])

  return (
    <div className="scene-canvas" aria-hidden="true">
      <Canvas
        orthographic
        camera={{
          left: -viewport.width / 2,
          right: viewport.width / 2,
          top: viewport.height / 2,
          bottom: -viewport.height / 2,
          near: 0.1,
          far: 3000,
          position: [0, 0, 1000],
        }}
        dpr={lowPower ? 1 : [1, 2]}
        frameloop={lowPower ? 'demand' : 'always'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={onCreated}
        style={{ pointerEvents: 'none' }}
      >
        {!lowPower && (
          <>
            <ambientLight intensity={0.72} />
            <directionalLight position={[-250, 300, 400]} intensity={2.2} />
            <pointLight position={[300, -100, 260]} color="#ccff00" intensity={22} distance={900} />
            <Suspense fallback={null}>
              <Environment files={ENVIRONMENT_MAP_URL} environmentIntensity={0.75} />
            </Suspense>
            <HeroArtifact targetRef={heroTargetRef} />
            <KineticRibbon
              targetRef={heroTargetRef}
              waveSpeed={controls.waveSpeed}
              motionEnabled={controls.motionEnabled}
            />
            <DistortionPlane targetRef={casePreviewRef} controls={controls} />
            <SceneEffects />
          </>
        )}
      </Canvas>
    </div>
  )
}
