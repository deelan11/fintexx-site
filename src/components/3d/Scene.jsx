import { Canvas } from '@react-three/fiber'
import { WebGLDispose } from './WebGLDispose'

export function Scene({ children, className = '', disposeOnUnmount = true }) {
  return (
    <div className={`relative h-full w-full ${className}`}>
      <Canvas
        className="!block h-full w-full touch-none"
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        {children}
        {disposeOnUnmount ? <WebGLDispose /> : null}
      </Canvas>
    </div>
  )
}
