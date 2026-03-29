"use client";

import { motion } from "framer-motion";

export default function MapPanel() {
  return (
    <div className="h-full flex flex-col gap-4">
      <div className="glass p-4 flex-1 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Simulated map grid */}
        <div className="absolute inset-0 animated-grid opacity-50" />

        {/* Center content */}
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6"
          >
            <div className="w-32 h-32 rounded-full border-2 border-nx-cyan/30 flex items-center justify-center mx-auto relative">
              <div className="w-24 h-24 rounded-full border border-nx-cyan/20 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-nx-cyan/10 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-nx-cyan/60 animate-pulse" />
                </div>
              </div>
              {/* Scanning line */}
              <motion.div
                className="absolute inset-0 border-t-2 border-nx-cyan/40 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>

          <h3 className="font-display text-xl tracking-[0.2em] text-nx-cyan mb-2">
            GEOSPATIAL MODULE
          </h3>
          <p className="font-mono text-xs text-nx-text-dim tracking-wider max-w-md mx-auto">
            REAL-TIME SATELLITE MAPPING & TARGET VISUALIZATION
          </p>
          <p className="font-mono text-[10px] text-nx-text-dim/40 tracking-wider mt-4">
            IP TRACE RESULTS WILL DISPLAY COORDINATES HERE
          </p>

          {/* Simulated data points */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            {["NODE α-1", "NODE β-3", "NODE γ-7"].map((node, idx) => (
              <motion.div
                key={node}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + idx * 0.2 }}
                className="glass p-3 rounded-lg"
              >
                <div className="text-[8px] font-mono tracking-widest text-nx-text-dim mb-1">{node}</div>
                <div className="flex items-center gap-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${idx === 2 ? "bg-nx-orange animate-pulse" : "bg-nx-green"}`} />
                  <span className={`text-[10px] font-mono ${idx === 2 ? "text-nx-orange" : "text-nx-green"}`}>
                    {idx === 2 ? "ALERT" : "ONLINE"}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
