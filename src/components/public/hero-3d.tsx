"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Environment, ContactShadows, RoundedBox, MeshDistortMaterial } from "@react-three/drei"
import { Suspense, useRef } from "react"
import type { Mesh } from "three"

function Building({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const ref = useRef<Mesh>(null)
  useFrame((state) => { if (ref.current) { ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.15 } })
  return (<RoundedBox ref={ref} args={[1 * scale, 2.4 * scale, 1 * scale]} radius={0.08} smoothness={4} position={position}><meshStandardMaterial color={color} roughness={0.4} metalness={0.2} /></RoundedBox>)
}

function FloatingShapes() {
  return (<>
    <ambientLight intensity={0.5} />
    <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
    <directionalLight position={[-5, 3, -5]} intensity={0.5} color="#fbbf24" />
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}><Building position={[-2.5, 0, 0]} color="#d97706" scale={0.9} /></Float>
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}><Building position={[0, 0.3, 0]} color="#f59e0b" scale={1.2} /></Float>
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.7}><Building position={[2.5, -0.1, 0]} color="#b45309" scale={0.8} /></Float>
    <Float speed={3} rotationIntensity={1} floatIntensity={2}><mesh position={[0, 2.8, -1]}><sphereGeometry args={[0.6, 32, 32]} /><MeshDistortMaterial color="#fbbf24" distort={0.3} speed={2} roughness={0.2} metalness={0.8} /></mesh></Float>
    <mesh position={[-1.5, -2, -1]} rotation={[-0.1, 0, 0]}><boxGeometry args={[1.2, 0.4, 0.8]} /><meshStandardMaterial color="#92400e" /></mesh>
    <mesh position={[1.8, -2.1, 0.5]} rotation={[-0.1, 0.2, 0]}><boxGeometry args={[1, 0.5, 1]} /><meshStandardMaterial color="#78350f" /></mesh>
    <ContactShadows position={[0, -2.3, 0]} opacity={0.4} scale={12} blur={2.5} far={4} />
    <Environment preset="city" />
  </>)
}

export function Hero3D() {
  return (<div className="absolute inset-0"><Canvas camera={{ position: [0, 1, 7], fov: 45 }} dpr={[1, 2]}><Suspense fallback={null}><FloatingShapes /></Suspense></Canvas></div>)
}
