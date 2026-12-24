import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { RefObject } from 'react'
import type { Group } from 'three'
import { useDomSync } from '../../hooks/useDomSync'
import { webglPointerState } from '../../hooks/webglState'

interface HeroArtifactProps {
  targetRef: RefObject<HTMLElement | null>
}

export function HeroArtifact({ targetRef }: HeroArtifactProps) {
  const groupRef = useRef<Group>(null)
  const timeRef = useRef(0)
  useDomSync(targetRef, groupRef, 0.72, 0.7, 0, 5)

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group) return

    timeRef.current += delta
    const smoothing = 1 - Math.exp(-delta * 5)
    group.rotation.y += (webglPointerState.cursorX * 0.38 - group.rotation.y) * smoothing
    group.rotation.x += (webglPointerState.cursorY * -0.28 - group.rotation.x) * smoothing
    group.rotation.z = Math.sin(timeRef.current * 0.35) * 0.035
  })

  return (
    <group ref={groupRef}>
      <mesh rotation={[0.18, 0.4, -0.08]}>
        <boxGeometry args={[0.62, 0.7, 0.22]} />
        <meshPhysicalMaterial color="#b9c3aa" metalness={0.92} roughness={0.18} clearcoat={0.8} />
      </mesh>
      <mesh rotation={[0.18, 0.4, -0.08]} scale={1.018}>
        <boxGeometry args={[0.62, 0.7, 0.22]} />
        <meshBasicMaterial color="#ccff00" wireframe transparent opacity={0.68} />
      </mesh>
      <mesh position={[0.3, 0.18, 0.18]} rotation={[0.3, -0.45, 0.2]}>
        <boxGeometry args={[0.24, 0.24, 0.3]} />
        <meshPhysicalMaterial color="#f0f0e9" metalness={0.8} roughness={0.24} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.15, 0.25]}>
        <torusGeometry args={[0.48, 0.012, 8, 72]} />
        <meshBasicMaterial color="#ccff00" transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[0.45, Math.PI / 3, 0.2]}>
        <torusGeometry args={[0.59, 0.006, 6, 72]} />
        <meshBasicMaterial color="#f4f4f5" transparent opacity={0.35} />
      </mesh>
    </group>
  )
}
