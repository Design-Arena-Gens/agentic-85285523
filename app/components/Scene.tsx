'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, PerspectiveCamera } from '@react-three/drei'
import SolarSystem from './SolarSystem'
import UI from './UI'

export default function Scene() {
  return (
    <>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 50, 100]} fov={60} />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={20}
          maxDistance={300}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />

        <ambientLight intensity={0.3} />
        <pointLight position={[0, 0, 0]} intensity={2} color="#FDB813" />

        <Stars
          radius={300}
          depth={60}
          count={8000}
          factor={7}
          saturation={0}
          fade
          speed={1}
        />

        <SolarSystem />
      </Canvas>
      <UI />
    </>
  )
}
