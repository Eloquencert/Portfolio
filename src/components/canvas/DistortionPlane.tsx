import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, Mesh, ShaderMaterial, SRGBColorSpace, Vector2 } from 'three'
import { initialShaderControls, type ShaderControls } from '../../data/shaderControls'
import { scrollState } from '../../hooks/scrollState'
import { useDomSync } from '../../hooks/useDomSync'
import { webglPointerState } from '../../hooks/webglState'
import fragmentShader from '../../shaders/imageDistortion.frag?raw'
import vertexShader from '../../shaders/imageDistortion.vert?raw'

interface DistortionPlaneProps {
  targetRef: RefObject<HTMLElement | null>
  controls: ShaderControls
}

function createOverlayTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Unable to create the Delox distortion texture.')

  context.strokeStyle = 'rgba(204, 255, 0, 0.06)'
  context.lineWidth = 1
  for (let index = 0; index <= 8; index += 1) {
    const coordinate = index * 64
    context.beginPath()
    context.moveTo(coordinate, 0)
    context.lineTo(coordinate, 512)
    context.stroke()
    context.beginPath()
    context.moveTo(0, coordinate)
    context.lineTo(512, coordinate)
    context.stroke()
  }

  context.fillStyle = 'rgba(204, 255, 0, 0.28)'
  context.fillRect(64, 68, 156, 5)
  context.fillStyle = 'rgba(244, 244, 245, 0.16)'
  context.fillRect(64, 88, 98, 3)
  context.fillRect(64, 100, 128, 3)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

export function DistortionPlane({ targetRef, controls }: DistortionPlaneProps) {
  const meshRef = useRef<Mesh>(null)
  const materialRef = useRef<ShaderMaterial>(null)
  const texture = useMemo(() => createOverlayTexture(), [])
  const mouseTarget = useMemo(() => new Vector2(), [])
  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uHover: { value: 0 },
      uMouse: { value: new Vector2(0.5, 0.5) },
      uVelocity: { value: 0 },
      uTime: { value: 0 },
      uDistortion: { value: initialShaderControls.distortionIntensity / 100 },
      uWaveSpeed: { value: initialShaderControls.waveSpeed / 100 },
      uRgbShift: { value: initialShaderControls.rgbShift / 100 },
    }),
    [texture],
  )

  useDomSync(targetRef, meshRef, 1, 1, 0, 16)

  useEffect(() => () => texture.dispose(), [texture])

  useFrame((_, delta) => {
    const uniforms = materialRef.current?.uniforms
    if (!uniforms) return

    const smoothing = 1 - Math.exp(-delta * 12)
    const targetHover = controls.motionEnabled ? webglPointerState.hover : 0
    uniforms.uHover.value += (targetHover - uniforms.uHover.value) * smoothing
    mouseTarget.set(webglPointerState.mouseX, webglPointerState.mouseY)
    uniforms.uMouse.value.lerp(mouseTarget, smoothing)
    uniforms.uVelocity.value = controls.motionEnabled ? scrollState.velocity : 0
    if (controls.motionEnabled) uniforms.uTime.value += delta
    uniforms.uDistortion.value = controls.distortionIntensity / 100
    uniforms.uWaveSpeed.value = controls.waveSpeed / 100
    uniforms.uRgbShift.value = controls.rgbShift / 100
  })

  return (
    <mesh ref={meshRef} renderOrder={2}>
      <planeGeometry args={[1, 1, 64, 32]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  )
}
