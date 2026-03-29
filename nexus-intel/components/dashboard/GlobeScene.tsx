"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Float, PerspectiveCamera, MeshDistortMaterial, Sphere } from "@react-three/drei";

function ObsidianCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const dataRingsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.15;
      meshRef.current.rotation.z = Math.sin(time * 0.5) * 0.1;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y = -time * 0.1;
    }
    if (dataRingsRef.current) {
      dataRingsRef.current.rotation.x = time * 0.05;
      dataRingsRef.current.rotation.y = time * 0.2;
    }
  });

  return (
    <group>
      {/* Deep Obsidian Core */}
      <mesh ref={meshRef}>
        <octahedronGeometry args={[1.6, 2]} />
        <meshStandardMaterial
          color="#131315"
          metalness={1}
          roughness={0.1}
          emissive="#00f0ff"
          emissiveIntensity={0.15}
        />
        <pointLight intensity={2} color="#00f0ff" />
      </mesh>

      {/* Pulsing Tactical Field */}
      <mesh ref={shellRef}>
        <sphereGeometry args={[2.8, 32, 32]} />
        <meshStandardMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.03}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Orbital Data Rings */}
      <group ref={dataRingsRef}>
        {Array.from({ length: 3 }).map((_, i) => (
          <mesh key={i} rotation={[Math.PI / (i + 1), 0, 0]}>
            <torusGeometry args={[3.2 + i * 0.3, 0.005, 16, 100]} />
            <meshBasicMaterial 
              color={i === 1 ? "#ff003c" : "#00f0ff"} 
              transparent 
              opacity={0.2} 
            />
          </mesh>
        ))}
      </group>

      {/* Floating Intel Spores */}
      {Array.from({ length: 50 }).map((_, i) => (
        <IntelSpore key={i} index={i} />
      ))}
    </group>
  );
}

function IntelSpore({ index }: { index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const position = useMemo(() => {
    const r = 2 + Math.random() * 3;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    return new THREE.Vector3(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime + index;
    meshRef.current.position.y += Math.sin(t * 0.8) * 0.005;
    meshRef.current.scale.setScalar(0.8 + Math.sin(t * 2) * 0.2);
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.02, 0.02, 0.02]} />
      <meshBasicMaterial color={index % 10 === 0 ? "#ff003c" : "#00f0ff"} transparent opacity={0.6} />
    </mesh>
  );
}

export default function NeuralPulseDashboard() {
  return (
    <div className="w-full h-full relative cursor-none perspective-1000 rotate-y-12">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        <ambientLight intensity={0.1} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#ff003c" />

        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <ObsidianCore />
        </Float>
      </Canvas>

      {/* Tactical HUD Overlays */}
      <div className="absolute inset-0 pointer-events-none p-10 flex flex-col justify-between overflow-hidden">
        {/* Top Indicators */}
        <div className="flex justify-between items-start w-full">
           <div className="flex flex-col gap-1 p-4 obsidian-layer-3 border-l-2 border-pulse-cyan">
              <span className="font-mono text-[10px] text-pulse-cyan tracking-widest-command uppercase">SYSTEM_STATE: VIGILANT</span>
              <span className="font-mono text-[9px] text-intel-muted">THREAT_LEVEL: MINIMAL (L1)</span>
           </div>
           
           <div className="flex flex-col items-end gap-1 p-4 obsidian-layer-3 border-r-2 border-pulse-red">
              <span className="font-mono text-[10px] text-pulse-red tracking-widest-command uppercase">ENCRYPTION: QUANTUM</span>
              <span className="font-mono text-[9px] text-intel-muted">D-STREAM: RELAY_7.BBN</span>
           </div>
        </div>

        {/* Bottom Metrics */}
        <div className="flex justify-center w-full mb-10">
           <div className="px-10 py-4 obsidian-layer-3 glass-hologram flex items-center gap-20">
              <div className="flex flex-col items-center">
                 <span className="text-2xl font-bold text-pulse-cyan">14.2k</span>
                 <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">Nodes Tracked</span>
              </div>
              <div className="w-[1px] h-10 bg-intel-muted/20" />
              <div className="flex flex-col items-center">
                 <span className="text-2xl font-bold text-intel-white">99.9<span className="text-sm opacity-50">%</span></span>
                 <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">System Integrity</span>
              </div>
              <div className="w-[1px] h-10 bg-intel-muted/20" />
              <div className="flex flex-col items-center">
                 <span className="text-2xl font-bold text-pulse-red">03</span>
                 <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">Active Breeches</span>
              </div>
           </div>
        </div>
      </div>
      
      {/* Decorative Scan Line Overlay */}
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-pulse-cyan/5 to-transparent pointer-events-none" />
    </div>
  );
}

