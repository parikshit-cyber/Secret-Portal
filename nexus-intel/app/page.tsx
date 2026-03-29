"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";

const ParticleScene = dynamic(() => import("@/components/auth/ParticleScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#030608]" />,
});

const CodeInput = dynamic(() => import("@/components/auth/CodeInput"), {
  ssr: false,
});

const TabShell = dynamic(() => import("@/components/TabShell"), {
  ssr: false,
  loading: () => (
    <div className="h-screen w-screen bg-void-bg flex items-center justify-center">
      <div className="font-display text-pulse-cyan text-xs tracking-widest-command animate-pulse">
        INITIALIZING BAJRANG BAN CORE…
      </div>
    </div>
  ),
});

export default function EntryGate() {
  const [authed, setAuthed] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!authed ? (
        <motion.main
          key="auth"
          exit={{ opacity: 0, scale: 0.98, rotateX: 10 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-screen w-screen overflow-hidden bg-void-bg bg-neural-grid"
        >
          <div className="absolute inset-0 neural-grid opacity-30 pointer-events-none" />
          <div className="absolute inset-0 crt-overlay pointer-events-none" />
          <ParticleScene />

          {/* Center content */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center scale-110">
            <CodeInput onSuccess={() => setAuthed(true)} />
          </div>

          {/* Corner decorations */}
          <div className="absolute top-10 left-10 z-10 flex items-center gap-4">
            <div className="w-3 h-10 bg-pulse-cyan shadow-[0_0_15px_#00f0ff]" />
            <div className="flex flex-col">
              <span className="font-display text-lg tracking-widest-command text-intel-white uppercase chromatic-aberration">
                BAJRANG BAN
              </span>
              <span className="font-mono text-[8px] tracking-[0.5em] text-pulse-cyan opacity-60">
                OFFENSIVE_OSINT_NODE_7
              </span>
            </div>
          </div>
          
          <div className="absolute bottom-10 right-10 z-10 text-right">
            <div className="font-mono text-[9px] tracking-[0.4em] text-intel-muted opacity-40 mb-2">
              BUILD_REF: v4.2.0-STITCH
            </div>
            <div className="w-48 h-[1px] bg-gradient-to-l from-pulse-cyan/30 to-transparent" />
          </div>
          
          <div className="absolute bottom-10 left-10 z-10 flex items-end gap-3 font-mono text-[9px] tracking-[0.4em] text-intel-muted opacity-40">
            <div className="flex flex-col gap-1">
               <div className="w-1 h-1 bg-pulse-cyan" />
               <div className="w-1 h-1 bg-pulse-cyan opacity-50" />
               <div className="w-1 h-1 bg-pulse-cyan opacity-20" />
            </div>
            UPLINK_STATUS: AWAITING_ENCRYPTION_KEY
          </div>
        </motion.main>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-screen w-screen"
        >
          <TabShell onLogout={() => setAuthed(false)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

