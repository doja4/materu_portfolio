"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
  Torus,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function CoreObject() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.18,
      0.035
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -state.pointer.x * 0.18,
      0.035
    );
  });

  return (
    <group ref={group}>
      {/* Main glowing object */}
      <mesh>
        <icosahedronGeometry args={[1.05, 5]} />
        <MeshDistortMaterial
          color="#e88a3d"
          emissive="#9c4318"
          emissiveIntensity={0.45}
          roughness={0.2}
          metalness={0.65}
          distort={0.28}
          speed={1.5}
        />
      </mesh>

      {/* Inner wireframe */}
      <mesh scale={1.28}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial
          color="#f5b36e"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>

      {/* Orbit rings */}
      <Torus args={[1.65, 0.008, 12, 160]} rotation={[1.1, 0.2, 0.3]}>
        <meshBasicMaterial color="#e88a3d" transparent opacity={0.65} />
      </Torus>

      <Torus args={[1.85, 0.006, 12, 160]} rotation={[0.3, 1.1, 0.7]}>
        <meshBasicMaterial color="#6fbd91" transparent opacity={0.5} />
      </Torus>

      <Torus args={[2.05, 0.004, 12, 160]} rotation={[1.5, 0.5, 1.2]}>
        <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
      </Torus>
    </group>
  );
}

function FloatingElements() {
  return (
    <>
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh position={[-2.1, 1.25, -0.5]} scale={0.18}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#75c99b"
            emissive="#174d35"
            emissiveIntensity={0.6}
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>
      </Float>

      <Float speed={1.7} rotationIntensity={1.5} floatIntensity={1.2}>
        <mesh position={[2.05, -1.2, -0.3]} scale={0.15}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#e88a3d"
            emissive="#71360e"
            emissiveIntensity={0.5}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={2.4} rotationIntensity={1} floatIntensity={1.8}>
        <mesh position={[1.9, 1.45, -1]} scale={0.1}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#f4c28d" metalness={0.8} />
        </mesh>
      </Float>
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="relative h-[390px] w-full sm:h-[480px] lg:h-[560px]">
      <div className="pointer-events-none absolute inset-10 rounded-full bg-orange-500/10 blur-[90px]" />

      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 4, 4]} intensity={35} color="#ffad68" />
        <pointLight position={[-4, -3, 2]} intensity={20} color="#58b987" />

        <Sparkles
          count={85}
          scale={5}
          size={2}
          speed={0.35}
          opacity={0.65}
          color="#f0ad70"
        />

        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.25}>
          <CoreObject />
        </Float>

        <FloatingElements />
      </Canvas>

      <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0b241d]/80 px-4 py-2 text-[10px] tracking-[0.25em] text-white/45 backdrop-blur-md">
        INTERACTIVE 3D EXPERIENCE
      </div>
    </div>
  );
}
