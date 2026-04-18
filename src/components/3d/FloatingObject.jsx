import { Float } from '@react-three/drei'

export function FloatingObject() {
  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh castShadow receiveShadow>
        {/* Wireframe icosahedron/torus look */}
        <torusKnotGeometry args={[1.5, 0.4, 128, 16]} />
        <meshStandardMaterial
          color="#6366F1"
          emissive="#6366F1"
          emissiveIntensity={0.5}
          wireframe={true}
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  )
}
