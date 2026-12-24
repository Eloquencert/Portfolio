import { useMemo, useRef, type RefObject } from 'react'
import { OrthographicCamera, RenderTexture, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { DoubleSide } from 'three'
import type { Mesh, ShaderMaterial, Texture } from 'three'
import { useDomSync } from '../../hooks/useDomSync'
import { scrollState } from '../../hooks/scrollState'
import ribbonFragmentShader from '../../shaders/kineticText.frag?raw'
import ribbonVertexShader from '../../shaders/kineticText.vert?raw'

const RIBBON_TEXT =
  'CREATIVE ENGINEER  //  FULLSTACK  //  DELOX  //  SYSTEM ARCHITECTURE  //  '

interface KineticRibbonProps {
  targetRef: RefObject<HTMLElement | null>
  waveSpeed: number
  motionEnabled: boolean
}

export function KineticRibbon({ targetRef, waveSpeed, motionEnabled }: KineticRibbonProps) {
  const ribbonRef = useRef<Mesh>(null)
  const materialRef = useRef<ShaderMaterial>(null)
  const textureRef = useRef<Texture>(null)
  const uniforms = useMemo(
    () => ({
      uTexture: { value: null as Texture | null },
      uTime: { value: 0 },
      uScrollVelocity: { value: 0 },
      uWaveSpeed: { value: 0.45 },
    }),
    [],
  )

  useDomSync(targetRef, ribbonRef, 0.94, 0.13, 0.31, 12)

  useFrame((_, delta) => {
    const material = materialRef.current
    if (!material) return

    if (textureRef.current) material.uniforms.uTexture.value = textureRef.current
    if (motionEnabled) material.uniforms.uTime.value += delta
    material.uniforms.uScrollVelocity.value = motionEnabled ? scrollState.velocity : 0
    material.uniforms.uWaveSpeed.value = waveSpeed / 100
  })

  return (
    <>
      <mesh ref={ribbonRef}>
        <planeGeometry args={[1, 1, 64, 24]} />
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={ribbonVertexShader}
          fragmentShader={ribbonFragmentShader}
          transparent
          depthWrite={false}
          side={DoubleSide}
        />
      </mesh>
      <mesh visible={false}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial>
          <RenderTexture ref={textureRef} attach="map" width={1024} height={256}>
            <OrthographicCamera
              makeDefault
              left={-5.12}
              right={5.12}
              top={1.28}
              bottom={-1.28}
              position={[0, 0, 10]}
            />
            <Text
              position={[0, 0, 0]}
              fontSize={0.25}
              letterSpacing={0.035}
              anchorX="center"
              anchorY="middle"
              color="#ccff00"
              outlineWidth={0.002}
              outlineColor="#09090b"
            >
              {RIBBON_TEXT}
            </Text>
          </RenderTexture>
        </meshBasicMaterial>
      </mesh>
    </>
  )
}
