import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function randomInRange(min, max) {
  return min + Math.random() * (max - min)
}

export function ParticleField({ count = 400 }) {
  const ref = useRef(null)

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = randomInRange(-6, 6)
      positions[i * 3 + 1] = randomInRange(-4, 4)
      positions[i * 3 + 2] = randomInRange(-4, 4)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.04
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#22D3EE"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  )
}
