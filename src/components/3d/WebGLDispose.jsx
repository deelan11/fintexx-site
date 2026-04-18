import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'

/**
 * Explicit WebGL + geometry/material disposal when the Canvas unmounts
 * (e.g. lazy-loaded Hero). R3F usually cleans up; this makes it deterministic.
 */
export function WebGLDispose() {
  const { gl, scene } = useThree()

  useEffect(
    () => () => {
      scene.traverse((obj) => {
        if (!obj.isMesh) return
        obj.geometry?.dispose?.()
        const mat = obj.material
        if (Array.isArray(mat)) {
          mat.forEach((m) => disposeMaterial(m))
        } else {
          disposeMaterial(mat)
        }
      })
      gl.dispose()
    },
    [gl, scene],
  )

  return null
}

function disposeMaterial(mat) {
  if (!mat || typeof mat.dispose !== 'function') return
  mat.dispose()
}
