"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function SynapseNetwork() {
  const nodes = useMemo(() => [
    { pos: [0, 0, 0], color: "#00FFD1", size: 0.15 },
    { pos: [2, 1, -1], color: "#00FFD1", size: 0.08 },
    { pos: [-1.5, -2, 1], color: "#A855F7", size: 0.1 },
    { pos: [1.2, -1.8, 0], color: "#ffffff", size: 0.12 },
    { pos: [-2, 1.5, -2], color: "#ffffff", size: 0.05 },
    { pos: [2.5, -0.5, 2], color: "#A855F7", size: 0.08 }
  ], []);

  const lines = useMemo(() => [
    [nodes[0].pos, nodes[1].pos],
    [nodes[0].pos, nodes[2].pos],
    [nodes[0].pos, nodes[3].pos],
    [nodes[1].pos, nodes[4].pos],
    [nodes[3].pos, nodes[5].pos],
    [nodes[2].pos, nodes[4].pos]
  ], [nodes]);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      {nodes.map((node, i) => (
         <mesh key={i} position={node.pos as [number, number, number]}>
           <sphereGeometry args={[node.size, 32, 32]} />
           <meshBasicMaterial color={node.color} />
           <mesh>
             <sphereGeometry args={[node.size * 2.5, 32, 32]} />
             <meshBasicMaterial color={node.color} transparent opacity={0.15} blending={THREE.AdditiveBlending} />
           </mesh>
         </mesh>
      ))}

      {/* Connections */}
      {lines.map((pts, i) => (
         <Line 
           key={i} 
           points={pts as [number, number, number][]} 
           color="#00FFD1" 
           lineWidth={1} 
           transparent 
           opacity={0.15} 
         />
      ))}
    </group>
  );
}

export default function NetworkEvolutionMap() {
  return (
    <div className="flex h-full w-full overflow-hidden text-white font-display">
       {/* Left Area: 3D Visualization */}
       <div className="flex-1 relative">
         <div className="absolute top-12 left-14 z-20 pointer-events-none">
           <h1 className="text-5xl font-bold tracking-tight text-white mb-2 mix-blend-screen opacity-90 delay-100 transition-opacity">
              Evolution
           </h1>
           <h2 className="text-5xl font-bold tracking-tight text-nx-cyan drop-shadow-[0_0_15px_rgba(0,255,209,0.3)] mb-6 pulse-breath">
              Network Map
           </h2>
           <p className="font-mono text-[9px] tracking-[0.2em] text-nx-text-dim/60 uppercase">
             Real-time synaptic mapping of neural density across layer 7
           </p>
         </div>

         {/* The 3D Canvas */}
         <div className="absolute inset-0 z-0">
           <Canvas dpr={[1, 2]}>
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
                 <SynapseNetwork />
              </Float>
           </Canvas>
         </div>

         {/* Bottom Control Bars */}
         <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20">
            <div className="glass px-6 py-3 rounded-full flex items-center gap-6">
               <div className="flex items-center gap-2">
                 <div className="w-2.5 h-2.5 rounded-full bg-nx-cyan" />
                 <span className="font-mono text-[9px] tracking-widest text-[#a3b8c2]">ACTIVE PROCESSING</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-2.5 h-2.5 rounded-full bg-nx-purple" />
                 <span className="font-mono text-[9px] tracking-widest text-[#a3b8c2]">STORAGE NODE</span>
               </div>
            </div>

            <div className="glass px-6 py-2 rounded-full flex items-center gap-8 border-[#2e2e38] bg-[#1a1a1f]/80">
               <button className="text-nx-text-dim hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
               </button>
               <button className="text-nx-text-dim hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" /></svg>
               </button>
               <span className="w-[1px] h-4 bg-nx-text-dim/30" />
               <button className="text-nx-text-dim hover:text-white transition-colors">3D</button>
               <button className="w-10 h-10 rounded-full bg-nx-cyan text-black flex items-center justify-center pulse-breath hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
               </button>
               <button className="text-nx-text-dim hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
               </button>
               <button className="text-nx-text-dim hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
               </button>
            </div>
         </div>
       </div>

       {/* Right Area: Info Panels */}
       <div className="w-[380px] shrink-0 h-full p-8 flex flex-col gap-6 relative z-10 overflow-y-auto scroll-sm">
          
          <div className="glass-bright rounded-3xl p-6 bg-[#18181e]/80 border-[#2f2f3a] liquid-metal-hover">
             <div className="flex items-start justify-between mb-4">
                <div>
                   <div className="inline-block px-3 py-1 rounded bg-nx-purple text-[#ffffff] font-mono text-[9px] font-bold tracking-widest mb-3 uppercase">
                      Active Synapse
                   </div>
                   <h3 className="text-2xl font-bold text-white tracking-tight">Theta-901</h3>
                   <p className="font-mono text-[10px] text-nx-text-dim italic mt-1">Cognitive Processing Hub</p>
                </div>
                <div className="w-10 h-10 rounded-full border border-nx-cyan/30 flex items-center justify-center pulse-breath">
                  <svg className="w-5 h-5 text-nx-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
             </div>

             <div className="space-y-6 mt-8">
               {/* Progress Bar 1 */}
               <div>
                 <div className="flex justify-between items-end mb-2">
                   <span className="font-mono text-[9px] tracking-widest text-nx-text-dim">FLUID LOGIC TENSION</span>
                   <span className="font-mono text-[10px] text-nx-cyan font-bold">88.4%</span>
                 </div>
                 <div className="w-full h-1.5 bg-[#25252e] rounded-full overflow-hidden">
                    <div className="h-full bg-nx-cyan w-[88.4%] rounded-full shadow-[0_0_10px_#00FFD1]" />
                 </div>
               </div>

               {/* Progress Bar 2 */}
               <div>
                 <div className="flex justify-between items-end mb-2">
                   <span className="font-mono text-[9px] tracking-widest text-nx-text-dim">SYNAPTIC PULSE FREQUENCY</span>
                   <span className="font-mono text-[10px] text-nx-text-dim font-bold">412 HZ</span>
                 </div>
                 <div className="w-full h-1.5 bg-[#25252e] rounded-full overflow-hidden">
                    <div className="h-full bg-nx-purple w-[60%] rounded-full opacity-60" />
                 </div>
               </div>
             </div>

             <div className="grid grid-cols-2 gap-4 mt-8">
               <div className="bg-[#24242d] rounded-2xl p-4 flex flex-col justify-center border border-[#30303b]">
                  <span className="font-mono text-[8px] tracking-widest text-nx-text-dim mb-1">DENSITY</span>
                  <span className="text-xl font-bold">4.2k</span>
               </div>
               <div className="bg-[#24242d] rounded-2xl p-4 flex flex-col justify-center border border-[#30303b]">
                  <span className="font-mono text-[8px] tracking-widest text-nx-text-dim mb-1">STABILITY</span>
                  <span className="text-xl font-bold">Nominal</span>
               </div>
             </div>
          </div>

          <div className="glass-bright rounded-3xl p-6 bg-[#18181e]/80 border-[#2f2f3a] flex-1 min-h-0 flex flex-col liquid-metal-hover">
             <div className="flex items-center gap-3 mb-6">
                <svg className="w-4 h-4 text-nx-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                <h4 className="font-bold tracking-wider text-sm">GROWTH VECTORS</h4>
             </div>

             <div className="space-y-3 flex-1 overflow-auto scroll-sm">
                <div className="bg-[#1f1f26] rounded-xl p-4 border border-[#2a2a35] flex items-center gap-4 hover:border-nx-cyan/30 transition-colors cursor-pointer">
                   <div className="w-8 h-8 rounded-full bg-[#1b3d36] text-nx-cyan flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                   </div>
                   <div>
                     <p className="font-bold text-xs text-white">Semantic Expansion</p>
                     <p className="font-mono text-[9px] text-nx-text-dim/60 mt-0.5">+12% Energy strands detected</p>
                   </div>
                </div>

                <div className="bg-[#24242c] rounded-xl p-4 border border-[#2a2a35] flex items-center gap-4 hover:border-nx-cyan/30 transition-colors cursor-pointer">
                   <div className="w-8 h-8 rounded-full bg-[#352542] text-nx-purple flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                   </div>
                   <div>
                     <p className="font-bold text-xs text-white">Neural Pruning</p>
                     <p className="font-mono text-[9px] text-nx-text-dim/60 mt-0.5">Efficiency optimization active</p>
                   </div>
                </div>

                <div className="bg-[#1a1a20] rounded-xl p-4 border border-[#2a2a35] flex items-center gap-4 hover:border-nx-cyan/30 transition-colors cursor-pointer">
                   <div className="w-8 h-8 rounded-full bg-[#25252e] text-nx-text-dim flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                   </div>
                   <div>
                     <p className="font-bold text-xs text-white/50">Cross-Linkage</p>
                     <p className="font-mono text-[9px] text-nx-text-dim/40 mt-0.5">Linking to Core-Sensory nodes</p>
                   </div>
                </div>
             </div>

             <button className="w-full mt-6 py-3 rounded-full border border-nx-cyan/30 text-nx-cyan font-bold text-xs tracking-widest uppercase hover:bg-nx-cyan hover:text-black transition-colors">
                SYNC INTERFACE
             </button>
          </div>
       </div>

    </div>
  );
}
