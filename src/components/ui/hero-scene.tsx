"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import type { Mesh } from "three";

function FloatingShape() {
  const meshRef = useRef<Mesh>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    mesh.rotation.x += delta * 0.08;
    mesh.rotation.y += delta * 0.12;
    mesh.rotation.x += (pointer.y * 0.3 - mesh.rotation.x) * delta * 0.5;
    mesh.rotation.y += (pointer.x * 0.3 - mesh.rotation.y) * delta * 0.5;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.2}>
      <Icosahedron ref={meshRef} args={[1.6, 1]} position={[2.6, 0.3, 0]}>
        <MeshDistortMaterial
          color="#2563eb"
          emissive="#7c3aed"
          emissiveIntensity={0.3}
          distort={0.35}
          speed={1.5}
          roughness={0.15}
          metalness={0.6}
          wireframe
        />
      </Icosahedron>
    </Float>
  );
}

export function HeroScene() {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#06b6d4" />
      <pointLight position={[-5, -3, -5]} intensity={30} color="#7c3aed" />
      <FloatingShape />
    </Canvas>
  );
}
