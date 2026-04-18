import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/**
 * Wireframe torus knot for Hero background — slow continuous Y rotation.
 */
export function HeroWireframe() {
  const meshRef = useRef(null)

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.12
    }
  })

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1.1, 0.32, 128, 16]} />
      <meshStandardMaterial
        color="#6366F1"
        emissive="#22D3EE"
        emissiveIntensity={0.15}
        wireframe
      />
    </mesh>
  )
}
