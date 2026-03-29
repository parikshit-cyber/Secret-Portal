"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import NeuralSidebar from "./dashboard/NeuralSidebar";
import NeuralTopNav from "./dashboard/NeuralTopNav";

// Dynamic imports
const GlobeScene = dynamic(() => import("./dashboard/GlobeScene"), { 
  ssr: false, 
  loading: () => <div className="h-full w-full bg-nx-darker/40 animate-pulse" /> 
});
const LiveTV = dynamic(() => import("./dashboard/LiveTV"), { ssr: false });
const NewsPanel = dynamic(() => import("./panels/NewsPanel"), { ssr: false });
const AuditPanel = dynamic(() => import("./panels/AuditPanel"), { ssr: false });
const PhonePanel = dynamic(() => import("./panels/PhonePanel"), { ssr: false });
const EmailPanel = dynamic(() => import("./panels/EmailPanel"), { ssr: false });
const PhotoPanel = dynamic(() => import("./panels/PhotoPanel"), { ssr: false });
const CarPanel = dynamic(() => import("./panels/CarPanel"), { ssr: false });
const AadharPanel = dynamic(() => import("./panels/AadharPanel"), { ssr: false });
const IPPanel = dynamic(() => import("./panels/IPPanel"), { ssr: false });
const MapPanel = dynamic(() => import("./panels/MapPanel"), { ssr: false });
const TrackerPanel = dynamic(() => import("./panels/TrackerPanel"), { ssr: false });
const MetadataPanel = dynamic(() => import("./panels/MetadataPanel"), { ssr: false });
const LocalIntelPanel = dynamic(() => import("./panels/LocalIntelPanel"), { ssr: false });
const GoogleIntelPanel = dynamic(() => import("./panels/GoogleIntelPanel"), { ssr: false });
const MultiFeedPanel = dynamic<any>(() => import("./panels/MultiFeedPanel"), { ssr: false });
const NewsHubPanel = dynamic<any>(() => import("./panels/NewsHubPanel"), { ssr: false });
const NetworkEvolutionMap = dynamic(() => import("./dashboard/NetworkEvolutionMap"), { ssr: false, loading: () => <div className="h-full w-full pulse-breath bg-nx-darker/40" />});

type DashTab = "intelligence" | "human_intel" | "sensors" | "hack_tools" | "settings";

interface Props {
  onLogout: () => void;
}

export default function TabShell({ onLogout }: Props) {
  const [activeTab, setActiveTab] = useState<DashTab>("intelligence");
  const [intelSubTab, setIntelSubTab] = useState("news");
  const [humanIntelSubTab, setHumanIntelSubTab] = useState("phone");
  const [hackToolsSubTab, setHackToolsSubTab] = useState("ip");
  const [audioEnabled, setAudioEnabled] = useState(false);

  const renderContent = () => {
    if (activeTab === "intelligence") {
      switch (intelSubTab) {
        case "network":
          return <NetworkEvolutionMap />;
        case "global":
           return (
             <div className="h-full w-full overflow-hidden p-6 relative">
               <div className="absolute inset-x-0 bottom-0 top-0 m-6 rounded-[32px] overflow-hidden border border-nx-cyan/20 card-3d glass-bright shadow-[0_0_50px_rgba(0,255,209,0.1)]">
                 <iframe 
                   src="/atlas.html" 
                   title="ATLAS Intelligence Globe"
                   className="w-full h-full border-none pointer-events-auto"
                   allow="geolocation; microphone; camera"
                 />
                 <div className="absolute top-4 left-4 z-50 pointer-events-none">
                   <div className="px-3 py-1 rounded-full bg-nx-cyan/10 border border-nx-cyan/30 text-nx-cyan font-mono text-[10px] tracking-widest uppercase flex items-center gap-2">
                     <div className="w-1.5 h-1.5 rounded-full bg-nx-cyan pulse-breath" />
                     BAJRANG BAN INTELLIGENCE // GLOBE + MAP + NEWS
                   </div>
                 </div>
               </div>
             </div>
           );
        case "mission":
          return <MultiFeedPanel audioEnabled={audioEnabled} setAudioEnabled={setAudioEnabled} />;
        case "news":
          return <NewsHubPanel audioEnabled={audioEnabled} setAudioEnabled={setAudioEnabled} />;
        default: 
          return <NetworkEvolutionMap />;
      }
    }

    if (activeTab === "human_intel") return (
      <div className="flex h-full w-full max-w-[1400px] mx-auto overflow-hidden p-8 gap-10 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-nx-purple/5 rounded-full blur-[150px] pointer-events-none z-0 pulse-breath" />

        {/* Info panel left */}
        <div className="w-[380px] shrink-0 h-full flex flex-col gap-8 relative z-10">
           <div>
              <div className="inline-block px-3 py-1 rounded bg-nx-purple text-[#ffffff] font-mono text-[9px] font-bold tracking-widest mb-3 uppercase">
                 Identity Matrix
              </div>
              <h1 className="text-4xl font-display font-bold text-white tracking-tight leading-tight">Human <br/><span className="text-nx-purple text-glow-purple">Intelligence</span></h1>
              <p className="font-mono text-[10px] text-nx-text-dim/80 mt-4 leading-relaxed tracking-widest uppercase">
                 Cross-referencing biometric, communication, and digital footprint databases across Layer 3 and Layer 7 protocols.
              </p>
           </div>
           
           <div className="glass-bright rounded-3xl p-6 bg-[#18181e]/80 border-[#2f2f3a] liquid-metal-hover flex-1 mt-4">
              <h4 className="font-bold tracking-wider text-sm mb-6 flex items-center gap-2">
                 <svg className="w-4 h-4 text-nx-purple pulse-breath" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                 DATABASE STATUS
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-nx-text-dim">COMMS TRACE</span>
                  <span className="font-mono text-[10px] text-nx-purple tracking-widest">ONLINE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-nx-text-dim">DIGITAL ID</span>
                  <span className="font-mono text-[10px] text-nx-purple tracking-widest">ONLINE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-nx-text-dim">VISION MATCH</span>
                  <span className="font-mono text-[10px] text-nx-purple tracking-widest">ONLINE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-nx-text-dim">UIDAI ORACLE</span>
                  <span className="font-mono text-[10px] text-nx-cyan tracking-widest">ENCRYPTED</span>
                </div>
              </div>
           </div>
        </div>

        {/* Main query tool area */}
        <div className="flex-1 min-w-0 h-full relative z-10 flex flex-col glass-bright bg-[#121216]/60 rounded-[32px] border border-[#2f2f3a] p-8 card-3d overflow-y-auto">
           {humanIntelSubTab === "phone" && <PhonePanel />}
           {humanIntelSubTab === "email" && <EmailPanel />}
           {humanIntelSubTab === "photo" && <PhotoPanel />}
           {humanIntelSubTab === "car" && <CarPanel />}
           {humanIntelSubTab === "aadhar" && <AadharPanel />}
        </div>
      </div>
    );

    if (activeTab === "sensors") return (
       <div className="h-full w-full">
         <LocalIntelPanel />
       </div>
    );

    if (activeTab === "hack_tools") return (
      <div className="flex h-full w-full max-w-[1400px] mx-auto overflow-hidden p-8 gap-10 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-nx-red/5 rounded-full blur-[150px] pointer-events-none z-0 pulse-breath" />

        <div className="w-[380px] shrink-0 h-full flex flex-col gap-8 relative z-10">
           <div>
              <div className="inline-block px-3 py-1 rounded bg-nx-red text-[#ffffff] font-mono text-[9px] font-bold tracking-widest mb-3 uppercase">
                 Offensive Tools
              </div>
              <h1 className="text-4xl font-display font-bold text-white tracking-tight leading-tight">Cyber <br/><span className="text-nx-red text-glow-red">Tactics</span></h1>
              <p className="font-mono text-[10px] text-nx-text-dim/80 mt-4 leading-relaxed tracking-widest uppercase">
                 Deploy proactive and reactive digital countermeasures. Monitor inbound and outbound proxy trajectories.
              </p>
           </div>

           <div className="glass-bright rounded-3xl p-6 bg-[#18181e]/80 border-[#2f2f3a] liquid-metal-hover flex-1 mt-4">
              <h4 className="font-bold tracking-wider text-sm mb-6 flex items-center gap-2">
                 <svg className="w-4 h-4 text-nx-red pulse-breath" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                 SECURITY STATUS
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-nx-text-dim">PROXY TRAJECTORY</span>
                  <span className="font-mono text-[10px] text-nx-red tracking-widest">LIVE TRACE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-nx-text-dim">GPS SENTINEL</span>
                  <span className="font-mono text-[10px] text-nx-red tracking-widest">ARMED</span>
                </div>
              </div>
           </div>
        </div>

        <div className="flex-1 min-w-0 h-full relative z-10 flex flex-col glass-bright bg-[#121216]/60 rounded-[32px] border border-[#2f2f3a] p-8 card-3d overflow-y-auto">
           {hackToolsSubTab === "ip" && <IPPanel />}
           {hackToolsSubTab === "tracker" && <TrackerPanel />}
           {hackToolsSubTab === "metadata" && <MetadataPanel />}
           {hackToolsSubTab === "ghunt" && <GoogleIntelPanel />}
        </div>
      </div>
    );

    return (
      <div className="flex items-center justify-center h-full text-nx-text-dim/50 font-mono tracking-widest uppercase">
         SECTOR OFFLINE OR IN DEVELOPMENT
      </div>
    );
  };

  return (
    <div className="h-screen w-screen bg-void-bg text-intel-white overflow-hidden flex font-display relative preserve-3d">
      <div className="absolute inset-0 neural-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 crt-overlay pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-pulse-cyan/10 animate-scanline pointer-events-none" />

      <NeuralSidebar 
        activeTab={activeTab} 
        onTabChange={(t) => setActiveTab(t as DashTab)} 
        onLogout={onLogout} 
      />

      <div className="flex-1 flex flex-col min-w-0 relative z-10 glass-hologram shadow-2xl">
        <NeuralTopNav 
           activeTab={activeTab} 
           subTab={activeTab === "intelligence" ? intelSubTab : activeTab === "human_intel" ? humanIntelSubTab : hackToolsSubTab} 
           onSubTabChange={(val) => {
             if (activeTab === "intelligence") setIntelSubTab(val);
             else if (activeTab === "human_intel") setHumanIntelSubTab(val);
             else if (activeTab === "hack_tools") setHackToolsSubTab(val);
           }} 
           onLogout={onLogout} 
        />

        <main className="flex-1 overflow-hidden relative p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${activeTab === "intelligence" ? intelSubTab : activeTab === "human_intel" ? humanIntelSubTab : hackToolsSubTab}`}
              initial={{ opacity: 0, scale: 0.95, rotateX: 5 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.95, rotateX: -5 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="h-full min-h-0 perspective-1000"
            >
              <div className="h-full w-full rounded-[24px] overflow-hidden">
                {renderContent()}
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* 3D Focal Ambient Glows */}
      <div className="fixed top-1/2 left-0 w-[500px] h-[500px] bg-pulse-cyan/5 rounded-full blur-[150px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-pulse-red/5 rounded-full blur-[150px] translate-y-1/2 translate-x-1/2 pointer-events-none" />
    </div>
  );
}
