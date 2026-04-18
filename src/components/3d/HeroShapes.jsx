import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Environment, ContactShadows } from '@react-three/drei'

export function HeroShapes() {
  const group = useRef(null)

  // Subtle slow rotation of the whole group
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.1
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#6366f1" />
      <spotLight position={[0, 5, 0]} intensity={2} color="#f472b6" />

      <group ref={group}>
        {/* Pink Icosahedron */}
        <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
          <mesh position={[-2, 1, -2]}>
            <icosahedronGeometry args={[1.2, 0]} />
            <meshStandardMaterial color="#f472b6" roughness={0.1} metalness={0.8} clearcoat={1} />
          </mesh>
        </Float>

        {/* Cyan Torus Knot */}
        <Float speed={2} rotationIntensity={2} floatIntensity={1.5}>
          <mesh position={[2, 0.5, -1]} rotation={[Math.PI / 4, 0, 0]}>
            <torusKnotGeometry args={[0.8, 0.3, 128, 32]} />
            <meshStandardMaterial color="#22d3ee" roughness={0.2} metalness={0.9} />
          </mesh>
        </Float>

        {/* Emerald Sphere */}
        <Float speed={2.5} rotationIntensity={1} floatIntensity={2.5}>
          <mesh position={[-1.5, -2, 1]}>
            <sphereGeometry args={[0.7, 64, 64]} />
            <meshStandardMaterial color="#10b981" roughness={0.3} metalness={0.7} />
          </mesh>
        </Float>
        
        {/* Indigo Cube */}
        <Float speed={1.2} rotationIntensity={2.5} floatIntensity={1}>
          <mesh position={[1.5, -1.5, 1.5]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#6366f1" roughness={0.1} metalness={0.6} clearcoat={0.8} />
          </mesh>
        </Float>

        {/* Amber Cylinder */}
        <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.8}>
          <mesh position={[0.5, 2.5, 1]}>
            <cylinderGeometry args={[0.5, 0.5, 1.5, 32]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.4} metalness={0.5} />
          </mesh>
        </Float>
      </group>

      <ContactShadows position={[0, -3.5, 0]} opacity={0.65} scale={20} blur={2.5} far={4} color="#6366f1" />
    </>
  )
}
