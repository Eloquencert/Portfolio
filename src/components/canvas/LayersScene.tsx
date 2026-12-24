import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { BoxGeometry, EdgesGeometry, MathUtils, Vector3, type Group, type Mesh } from 'three'

const PLATE = { width: 3.2, height: 0.2, depth: 2.3 }
const GAP_START = 0.95
const GAP_OPEN = 1.35
const TILT = 0.56
const TURN = -0.65
const CAMERA_DISTANCE = 10.6

const LIME = '#ccff00'
const PAPER = '#ecece6'
const INK = '#17171a'
const GRAPHITE = '#4b4b55'
const STEEL = '#85858f'

// Where the highlighted request passes through all three plates: near the front edge, to stay visible.
const REQUEST = { x: 0, z: 0.86 }

const unitBox = new BoxGeometry(1, 1, 1)
const plateEdges = new EdgesGeometry(new BoxGeometry(PLATE.width, PLATE.height, PLATE.depth))

interface BlockProps {
  x: number
  z: number
  width: number
  depth: number
  height: number
  color: string
}

/** A block standing on top of a plate. */
function Block({ x, z, width, depth, height, color }: BlockProps) {
  return (
    <mesh
      geometry={unitBox}
      position={[x, PLATE.height / 2 + height / 2, z]}
      scale={[width, height, depth]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  )
}

function Plate({ color, edge }: { color: string; edge: string }) {
  return (
    <>
      <mesh geometry={unitBox} scale={[PLATE.width, PLATE.height, PLATE.depth]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.65} />
      </mesh>
      <lineSegments geometry={plateEdges}>
        <lineBasicMaterial color={edge} />
      </lineSegments>
    </>
  )
}

const INTERFACE_BLOCKS: BlockProps[] = [
  { x: 0, z: -0.93, width: 2.9, depth: 0.2, height: 0.05, color: INK },
  { x: -1.01, z: -0.38, width: 0.86, depth: 0.42, height: 0.07, color: '#c9c9c3' },
  { x: -1.01, z: 0.12, width: 0.86, depth: 0.42, height: 0.07, color: '#c9c9c3' },
  { x: -1.01, z: 0.62, width: 0.86, depth: 0.42, height: 0.07, color: '#c9c9c3' },
  { x: 0, z: -0.38, width: 0.86, depth: 0.42, height: 0.07, color: '#c9c9c3' },
  { x: 0, z: 0.12, width: 0.86, depth: 0.42, height: 0.07, color: '#c9c9c3' },
  { x: 0, z: 0.72, width: 0.86, depth: 0.52, height: 0.2, color: LIME },
  { x: 1.01, z: -0.38, width: 0.86, depth: 0.42, height: 0.07, color: '#c9c9c3' },
  { x: 1.01, z: 0.12, width: 0.86, depth: 0.42, height: 0.07, color: '#c9c9c3' },
]

const API_BLOCKS: BlockProps[] = [
  { x: REQUEST.x, z: REQUEST.z, width: 0.6, depth: 0.4, height: 0.2, color: LIME },
  ...[-0.8, 0, 0.86].flatMap((z) => [
    { x: -1.3, z, width: 0.26, depth: 0.26, height: 0.16, color: STEEL },
    { x: 1.3, z, width: 0.26, depth: 0.26, height: 0.16, color: STEEL },
    { x: 0, z, width: 2.4, depth: 0.045, height: 0.03, color: STEEL },
  ]),
  { x: REQUEST.x, z: 0.03, width: 0.045, depth: 1.66, height: 0.03, color: STEEL },
]

const DATA_BLOCKS: BlockProps[] = [-0.86, -0.43, 0, 0.43, 0.86].flatMap((z, row) =>
  [-1.22, -0.61, 0, 0.61, 1.22].map((x, column) => ({
    x,
    z,
    width: 0.52,
    depth: 0.32,
    height: 0.08 + ((row * 3 + column * 5) % 4) * 0.05,
    color: row === 4 && column === 2 ? LIME : STEEL,
  })),
)

const PINS = [
  { x: -1.45, z: -1, color: STEEL, size: 0.05 },
  { x: 1.45, z: -1, color: STEEL, size: 0.05 },
  { x: -1.45, z: 1, color: STEEL, size: 0.05 },
  { x: 1.45, z: 1, color: STEEL, size: 0.05 },
  { ...REQUEST, color: LIME, size: 0.09 },
]

/** Pins fill the space between two plates and stretch with it. */
function Pins({ groupRef }: { groupRef: RefObject<Group | null> }) {
  return (
    <group ref={groupRef}>
      {PINS.map(({ x, z, color, size }) => (
        <mesh geometry={unitBox} position={[x, 0, z]} scale={[size, 1, size]} key={`${x}/${z}`}>
          <meshStandardMaterial color={color} roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

interface LayersProps {
  labelRefs: RefObject<(HTMLElement | null)[]>
  isStatic: boolean
  onReady: () => void
}

function Layers({ labelRefs, isStatic, onReady }: LayersProps) {
  const rootRef = useRef<Group>(null)
  const topRef = useRef<Group>(null)
  const middleRef = useRef<Group>(null)
  const bottomRef = useRef<Group>(null)
  const upperPinsRef = useRef<Group>(null)
  const lowerPinsRef = useRef<Group>(null)
  const pulseRef = useRef<Mesh>(null)
  const motion = useRef({ time: 0, gap: GAP_START, pointerX: 0, pointerY: 0, isReady: false })
  const corner = useMemo(() => new Vector3(), [])

  useEffect(() => {
    if (isStatic) return
    const trackPointer = (event: PointerEvent) => {
      motion.current.pointerX = event.clientX / window.innerWidth - 0.5
      motion.current.pointerY = event.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', trackPointer, { passive: true })
    return () => window.removeEventListener('pointermove', trackPointer)
  }, [isStatic])

  useFrame(({ camera }, rawDelta) => {
    const root = rootRef.current
    const layers = [topRef.current, middleRef.current, bottomRef.current]
    const upperPins = upperPinsRef.current
    const lowerPins = lowerPinsRef.current
    const pulse = pulseRef.current
    if (!root || !upperPins || !lowerPins || !pulse || layers.some((layer) => !layer)) return

    const state = motion.current
    // The first frame after a pause can report a long delta.
    const delta = Math.min(rawDelta, 0.05)

    if (!isStatic) {
      state.time += delta
      const scroll = MathUtils.clamp(window.scrollY / (window.innerHeight * 0.75), 0, 1)
      const breathing = Math.sin(state.time * 0.7) * 0.035
      state.gap = MathUtils.damp(state.gap, MathUtils.lerp(GAP_START, GAP_OPEN, scroll) + breathing, 5, delta)
      root.rotation.y = MathUtils.damp(root.rotation.y, TURN + state.pointerX * 0.22, 4, delta)
      root.rotation.x = MathUtils.damp(root.rotation.x, TILT + state.pointerY * 0.12, 4, delta)
    }

    const { gap } = state
    layers.forEach((layer, index) => layer?.position.setY((1 - index) * gap))
    const pinLength = gap - PLATE.height
    upperPins.position.y = gap / 2
    upperPins.scale.y = pinLength
    lowerPins.position.y = -gap / 2
    lowerPins.scale.y = pinLength

    // A request travels from the interface to the data and back.
    const trip = isStatic ? 0.25 : (1 - Math.cos(state.time * 1.1)) / 2
    pulse.position.y = MathUtils.lerp(gap, -gap, trip)

    root.updateMatrixWorld()
    layers.forEach((layer, index) => {
      const label = labelRefs.current[index]
      if (!layer || !label) return
      corner.set(-PLATE.width / 2, 0, PLATE.depth / 2)
      layer.localToWorld(corner).project(camera)
      label.style.setProperty('--label-y', `${((1 - corner.y) / 2) * 100}%`)
      label.style.setProperty('--label-x', `${(corner.x + 1) / 2}`)
    })

    if (!state.isReady) {
      state.isReady = true
      onReady()
    }
  })

  return (
    <group ref={rootRef} position={[0.32, 0, 0]} rotation={[TILT, TURN, 0]}>
      <group ref={topRef}>
        <Plate color={PAPER} edge="#ffffff" />
        {INTERFACE_BLOCKS.map((block, index) => <Block {...block} key={index} />)}
      </group>
      <group ref={middleRef}>
        <Plate color={GRAPHITE} edge={STEEL} />
        {API_BLOCKS.map((block, index) => <Block {...block} key={index} />)}
      </group>
      <group ref={bottomRef}>
        <Plate color={INK} edge={LIME} />
        {DATA_BLOCKS.map((block, index) => <Block {...block} key={index} />)}
      </group>
      <Pins groupRef={upperPinsRef} />
      <Pins groupRef={lowerPinsRef} />
      <mesh ref={pulseRef} geometry={unitBox} position={[REQUEST.x, 0, REQUEST.z]} scale={0.24}>
        <meshBasicMaterial color={LIME} />
      </mesh>
    </group>
  )
}

interface LayersSceneProps extends LayersProps {
  isActive: boolean
}

export function LayersScene({ isActive, isStatic, ...layersProps }: LayersSceneProps) {
  const activeLoop = isStatic ? 'demand' : 'always'

  return (
    <Canvas
      flat
      shadows="percentage"
      dpr={[1, 2]}
      frameloop={isActive ? activeLoop : 'never'}
      camera={{ fov: 26, near: 1, far: 30, position: [0, 0, CAMERA_DISTANCE] }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
    >
      <hemisphereLight args={['#ffffff', '#55555f', 1.7]} />
      <directionalLight
        position={[-3, 7, 5]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.03}
      >
        <orthographicCamera attach="shadow-camera" args={[-3.5, 3.5, 3.5, -3.5, 0.5, 20]} />
      </directionalLight>
      <directionalLight position={[5, 1, 3]} intensity={0.7} />
      <Layers isStatic={isStatic} {...layersProps} />
    </Canvas>
  )
}
