'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Ring } from '@react-three/drei'
import * as THREE from 'three'

interface PlanetProps {
  size: number
  distance: number
  color: string
  speed: number
  name: string
  hasRing?: boolean
}

function Planet({ size, distance, color, speed, name, hasRing }: PlanetProps) {
  const planetRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * speed
    }
    if (planetRef.current) {
      planetRef.current.rotation.y += 0.01
    }
  })

  return (
    <group ref={groupRef}>
      <group position={[distance, 0, 0]}>
        <Sphere ref={planetRef} args={[size, 32, 32]}>
          <meshStandardMaterial
            color={color}
            roughness={0.5}
            metalness={0.3}
            emissive={color}
            emissiveIntensity={0.2}
          />
        </Sphere>
        {hasRing && (
          <Ring args={[size * 1.5, size * 2, 64]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial
              color="#C4A76C"
              side={THREE.DoubleSide}
              transparent
              opacity={0.6}
              roughness={0.8}
            />
          </Ring>
        )}
      </group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[distance - 0.1, distance + 0.1, 128]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

export default function SolarSystem() {
  const sunRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.002
    }
  })

  return (
    <>
      <Sphere ref={sunRef} args={[5, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#FDB813" />
      </Sphere>

      <pointLight position={[0, 0, 0]} intensity={2} color="#FDB813" decay={2} distance={500} />

      <Planet name="Mercury" size={1.2} distance={12} color="#8C7853" speed={0.4} />
      <Planet name="Venus" size={1.8} distance={18} color="#FFC649" speed={0.3} />
      <Planet name="Earth" size={2} distance={25} color="#4A90E2" speed={0.25} />
      <Planet name="Mars" size={1.5} distance={32} color="#E27B58" speed={0.2} />
      <Planet name="Jupiter" size={4} distance={45} color="#C88B3A" speed={0.13} />
      <Planet name="Saturn" size={3.5} distance={58} color="#F4D03F" speed={0.1} hasRing />
      <Planet name="Uranus" size={2.8} distance={70} color="#4FD0E7" speed={0.08} />
      <Planet name="Neptune" size={2.7} distance={82} color="#4166F5" speed={0.06} />
    </>
  )
}
