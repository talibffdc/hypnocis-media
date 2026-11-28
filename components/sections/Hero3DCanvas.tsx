"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function OrbitAndSphere() {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Gentle floating animation
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.08;

      // Subtle mouse parallax tilt
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.35 + t * 0.2,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.25 + 0.2,
        0.05
      );
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.4;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Glowing 3D Sphere */}
      <mesh ref={sphereRef} castShadow receiveShadow>
        <sphereGeometry args={[0.95, 64, 64]} />
        <meshPhysicalMaterial
          color="#14B8A6"
          emissive="#0D9488"
          emissiveIntensity={0.3}
          roughness={0.15}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Orbiting Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.8, Math.PI / 8, 0]}>
        <torusGeometry args={[1.52, 0.045, 16, 120]} />
        <meshStandardMaterial
          color="#2563EB"
          emissive="#1D4ED8"
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      {/* Secondary Inner Accent Orbit */}
      <mesh rotation={[-Math.PI / 3, -Math.PI / 6, 0]}>
        <torusGeometry args={[1.25, 0.02, 16, 100]} />
        <meshBasicMaterial color="#5EEAD4" transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

export default function Hero3DCanvas() {
  return (
    <div className="w-[120px] h-[120px] md:w-[140px] md:h-[140px] select-none pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 3.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 3]} intensity={2.2} color="#7FE8DA" />
        <directionalLight position={[-4, -3, -2]} intensity={1.5} color="#2563EB" />
        <pointLight position={[0, 0, 2]} intensity={1.2} color="#FFFFFF" />
        <OrbitAndSphere />
      </Canvas>
    </div>
  );
}
