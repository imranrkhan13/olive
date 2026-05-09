import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// ── Floating ingredient spheres ──
function IngredientOrbs() {
  const count = 18
  const meshRef = useRef([])

  const data = useMemo(() => Array.from({ length: count }, (_, i) => ({
    position: [
      (Math.random() - 0.5) * 22,
      (Math.random() - 0.5) * 14,
      (Math.random() - 0.5) * 8 - 4,
    ],
    scale: 0.12 + Math.random() * 0.32,
    speed: 0.18 + Math.random() * 0.28,
    phase: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.6,
    color: [
      '#6a9048', '#4e6f32', '#8ab85a', '#3a5225',
      '#aec594', '#557d34', '#72a34a', '#c1d9a9',
    ][Math.floor(Math.random() * 8)],
  })), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    meshRef.current.forEach((mesh, i) => {
      if (!mesh) return
      const d = data[i]
      mesh.position.y = d.position[1] + Math.sin(t * d.speed + d.phase) * 0.9
      mesh.position.x = d.position[0] + Math.cos(t * d.speed * 0.7 + d.phase) * 0.4
      mesh.rotation.x += d.rotSpeed * 0.008
      mesh.rotation.z += d.rotSpeed * 0.005
    })
  })

  return (
    <>
      {data.map((d, i) => (
        <mesh key={i} ref={el => meshRef.current[i] = el} position={d.position} scale={d.scale}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={d.color}
            roughness={0.35}
            metalness={0.15}
            transparent
            opacity={0.55 + Math.random() * 0.35}
          />
        </mesh>
      ))}
    </>
  )
}

// ── Glowing connection lines ──
function ConnectionLines() {
  const lineRef = useRef()
  const count = 40

  const positions = useMemo(() => {
    const pts = []
    for (let i = 0; i < count; i++) {
      pts.push(
        (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 6,
      )
    }
    return new Float32Array(pts)
  }, [])

  useFrame(({ clock }) => {
    if (!lineRef.current) return
    const t = clock.getElapsedTime()
    const pos = lineRef.current.geometry.attributes.position.array
    for (let i = 0; i < pos.length; i += 6) {
      pos[i + 1] += Math.sin(t * 0.3 + i) * 0.003
      pos[i + 4] += Math.cos(t * 0.25 + i) * 0.003
    }
    lineRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#6a9048" transparent opacity={0.12} />
    </lineSegments>
  )
}

// ── Central glowing orb ──
function CentralOrb() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.scale.setScalar(1 + Math.sin(clock.getElapsedTime() * 0.8) * 0.04)
  })
  return (
    <group>
      {/* Core */}
      <mesh ref={ref} position={[2.5, 0.5, -2]}>
        <sphereGeometry args={[1.4, 64, 64]} />
        <meshStandardMaterial color="#3a5225" roughness={0.1} metalness={0.4} transparent opacity={0.18} />
      </mesh>
      {/* Outer halo */}
      <mesh position={[2.5, 0.5, -2]}>
        <sphereGeometry args={[1.9, 32, 32]} />
        <meshStandardMaterial color="#6a9048" roughness={0.0} metalness={0.0} transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>
    </group>
  )
}

// ── Particle dust cloud ──
function Particles() {
  const ref = useRef()
  const count = 500

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3
      sizes[i] = Math.random() * 0.04 + 0.01
    }
    return { positions, sizes }
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.y = clock.getElapsedTime() * 0.012
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.008) * 0.05
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial color="#8ab85a" size={0.05} transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

// ── DNA-like helix ──
function Helix() {
  const ref = useRef()
  const points = useMemo(() => {
    const pts = []
    for (let i = 0; i < 80; i++) {
      const t = (i / 80) * Math.PI * 6
      pts.push(new THREE.Vector3(
        Math.cos(t) * 1.2 - 7,
        (i / 80) * 12 - 6,
        Math.sin(t) * 1.2 - 3
      ))
    }
    return pts
  }, [])

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points])
  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 120, 0.025, 8, false), [curve])

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.y = clock.getElapsedTime() * 0.1
  })

  return (
    <mesh ref={ref} geometry={tubeGeo}>
      <meshStandardMaterial color="#72a34a" roughness={0.3} metalness={0.5} transparent opacity={0.4} />
    </mesh>
  )
}

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[8, 10, 5]} intensity={1.2} color="#ffffff" />
        <directionalLight position={[-6, -4, -2]} intensity={0.4} color="#aec594" />
        <pointLight position={[4, 2, 4]} intensity={0.8} color="#6a9048" distance={12} />
        <pointLight position={[-8, 5, -2]} intensity={0.5} color="#8ab85a" distance={10} />

        <Particles />
        <ConnectionLines />
        <IngredientOrbs />
        <CentralOrb />
        <Helix />
      </Canvas>
    </div>
  )
}
