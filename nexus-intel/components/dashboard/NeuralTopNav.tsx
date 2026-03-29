"use client";

import { motion } from "framer-motion";

interface Props {
  activeTab: string;
  subTab: string;
  onSubTabChange: (s: string) => void;
  onLogout: () => void;
}

const intelNavItems = [
  { id: "global", label: "Evolution" },
  { id: "mission", label: "Synapse" },
  { id: "network", label: "Network" }
] as const;

const humanIntelNavItems = [
  { id: "phone", label: "Comms Trace" },
  { id: "email", label: "Digital ID" },
  { id: "photo", label: "Vision Match" },
  { id: "car", label: "Vehicle Reg" },
  { id: "aadhar", label: "UIDAI Oracle" }
] as const;

const hackToolsNavItems = [
  { id: "ip", label: "PROXY TRAJECTORY" },
  { id: "tracker", label: "GPS SENTINEL" },
  { id: "metadata", label: "FILE METADATA" },
  { id: "ghunt", label: "GOOGLE INTEL" }
] as const;

export default function NeuralTopNav({ activeTab, subTab, onSubTabChange, onLogout }: Props) {
  return (
    <header className="h-20 shrink-0 w-full flex items-center justify-between px-10 relative z-40 bg-gradient-to-b from-void-bg to-transparent">
      
      {/* Brand */}
      <div className="flex flex-col text-intel-white/90">
         <div className="flex items-center gap-3 font-display text-2xl tracking-tighter-command">
           <span className="font-bold uppercase tracking-widest-command">Bajrang Ban</span>
           <span className="font-light text-pulse-cyan opacity-80 uppercase tracking-widest">3D Intelligence</span>
         </div>
         <div className="flex items-center gap-2 mt-1">
            <div className="w-1 h-1 rounded-full bg-pulse-cyan animate-pulse" />
            <span className="font-mono text-[8px] tracking-[0.3em] text-intel-dim uppercase">
               SYSTEM PROTOCOL // REL-3D.OBSIDIAN
            </span>
         </div>
      </div>

      {/* Center Nav (HUD Readouts) */}
      <nav className="flex items-center gap-10 font-body text-xs">
         {activeTab === "intelligence" ? intelNavItems.map(item => {
           const isActive = subTab === item.id;
           return (
             <button
               key={item.id}
               onClick={() => onSubTabChange(item.id)}
               className={`relative py-2 tracking-widest-command uppercase transition-all duration-300 hover:text-white 
                 ${isActive ? "text-pulse-cyan text-glow-cyan scale-105" : "text-intel-muted"}`}
             >
               {item.label}
               {isActive && (
                 <motion.div 
                   layoutId="top-indicator-intel-v2"
                   className="absolute -bottom-1 left-0 right-0 h-[2px] bg-pulse-cyan rounded-full shadow-[0_0_10px_#00f0ff]"
                 />
               )}
             </button>
           )
         }) : activeTab === "human_intel" ? humanIntelNavItems.map(item => {
           const isActive = subTab === item.id;
           return (
             <button
               key={item.id}
               onClick={() => onSubTabChange(item.id)}
               className={`relative py-2 tracking-widest-command uppercase transition-all duration-300 hover:text-white 
                 ${isActive ? "text-pulse-cyan text-glow-cyan scale-105" : "text-intel-muted"}`}
             >
               {item.label}
               {isActive && (
                 <motion.div 
                   layoutId="top-indicator-human-v2"
                   className="absolute -bottom-1 left-0 right-0 h-[2px] bg-pulse-cyan rounded-full shadow-[0_0_10px_#00f0ff]"
                 />
               )}
             </button>
           )
         }) : activeTab === "hack_tools" ? hackToolsNavItems.map(item => {
           const isActive = subTab === item.id;
           return (
             <button
               key={item.id}
               onClick={() => onSubTabChange(item.id)}
               className={`relative py-2 tracking-widest-command uppercase transition-all duration-300 hover:text-white 
                 ${isActive ? "text-pulse-red text-glow-red scale-105" : "text-intel-muted"}`}
             >
               {item.label}
               {isActive && (
                 <motion.div 
                   layoutId="top-indicator-hack-v2"
                   className="absolute -bottom-1 left-0 right-0 h-[2px] bg-pulse-red rounded-full shadow-[0_0_10px_#ff003c]"
                 />
               )}
             </button>
           )
         }) : (
           <div className="font-mono text-[10px] tracking-widest-command uppercase opacity-30 italic">
              [ AUXILIARY DATAFLOW ACTIVE ]
           </div>
         )}
      </nav>

      {/* Right HUD States */}
      <div className="flex items-center gap-6">
         <div className="flex flex-col items-end mr-4">
            <span className="font-mono text-[9px] text-pulse-cyan uppercase tracking-widest">UPLINK_STABLE</span>
            <span className="font-mono text-[8px] text-intel-muted uppercase tracking-tighter">LATENCY: 14ms</span>
         </div>
         
         <button className="w-10 h-10 rounded-full obsidian-layer-3 flex items-center justify-center text-pulse-cyan shadow-xl hover:scale-105 transition-transform relative group">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11c1.29-.684 2.802-1.07 4.418-1.07 4.192 0 7.582 3.1 7.582 6.92V21M3 21v-4.15c0-1.745.712-3.328 1.862-4.522m2.812-3.141A7.962 7.962 0 0112 8c2.404 0 4.56.96 6.14 2.518"/></svg>
            <div className="absolute inset-0 bg-pulse-cyan/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
         </button>
         
         <div className="w-10 h-10 rounded-full obsidian-layer-3 flex items-center justify-center overflow-hidden border border-pulse-cyan/20">
             <div className="relative w-full h-full flex items-center justify-center">
                <svg className="w-6 h-6 text-pulse-cyan opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14v7m-4-7h8m-8 0a4 4 0 00-4 4v3m12-7a4 4 0 014 4v3" /></svg>
                <div className="absolute inset-x-0 bottom-0 h-1 bg-pulse-cyan group-hover:h-full transition-all opacity-20" />
             </div>
         </div>
      </div>
    </header>
  );
}

