"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
      meshRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef}>
        <Sphere args={[1.2, 128, 128]}>
          <MeshDistortMaterial
            color="#6366f1"
            attach="material"
            distort={0.35}
            speed={2}
            roughness={0.1}
            metalness={0.9}
            emissive="#4338ca"
            emissiveIntensity={0.3}
          />
        </Sphere>
      </mesh>
      <mesh>
        <Sphere args={[1.45, 32, 32]}>
          <meshStandardMaterial
            color="#8b5cf6"
            wireframe
            transparent
            opacity={0.12}
          />
        </Sphere>
      </mesh>
      <mesh>
        <Sphere args={[1.65, 16, 16]}>
          <meshStandardMaterial
            color="#06b6d4"
            wireframe
            transparent
            opacity={0.06}
          />
        </Sphere>
      </mesh>
    </Float>
  );
}

function OrbitRings() {
  const ring1 = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (ring1.current) ring1.current.rotation.y += delta * 0.4;
    if (ring2.current) ring2.current.rotation.x += delta * 0.25;
  });

  return (
    <>
      <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.9, 0.008, 8, 100]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[2.2, 0.005, 8, 100]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.25} />
      </mesh>
    </>
  );
}

export default function FloatingSphere() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 55 }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight color="#ffffff" intensity={1} position={[5, 5, 5]} />
      <pointLight color="#6366f1" intensity={3} distance={8} position={[-3, 2, 2]} />
      <pointLight color="#06b6d4" intensity={2} distance={6} position={[3, -2, -2]} />
      <AnimatedSphere />
      <OrbitRings />
    </Canvas>
  );
}
