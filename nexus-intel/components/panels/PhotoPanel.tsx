"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PhotoPanel() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "processing" | "success" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const startAnalysis = async () => {
    if (!file) return;
    setStatus("uploading");
    
    // Simulate upload
    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await new Promise(r => setTimeout(r, 150));
    }
    
    setStatus("processing");
    // Simulate deep facial analysis
    await new Promise(r => setTimeout(r, 3000));
    setStatus("success");
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setStatus("idle");
    setProgress(0);
  };

  return (
    <div className="h-full flex flex-col gap-6 p-2">
      <AnimatePresence mode="wait">
        {status === "idle" && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-nx-cyan/20 rounded-3xl bg-nx-cyan/5 hover:bg-nx-cyan/10 transition-all cursor-pointer group"
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
            {preview ? (
              <div className="relative w-64 h-64 rounded-2xl overflow-hidden border-2 border-nx-cyan/40 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-nx-black/80 to-transparent flex items-end justify-center pb-4">
                  <button 
                    onClick={(e) => { e.stopPropagation(); startAnalysis(); }}
                    className="px-6 py-2 bg-nx-cyan text-nx-black font-mono text-xs font-bold rounded-lg shadow-lg hover:scale-105 transition-transform"
                  >
                    INITIATE SCAN
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-nx-cyan/10 flex items-center justify-center border border-nx-cyan/20 group-hover:border-nx-cyan/50 transition-colors">
                  <span className="text-3xl">📸</span>
                </div>
                <div className="text-center">
                  <p className="font-display text-lg tracking-widest text-nx-cyan">UPLOAD SIGNAL</p>
                  <p className="font-mono text-[10px] text-nx-text-dim/60 tracking-widest mt-1 uppercase">Drop high-res imagery for facial OSINT</p>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {(status === "uploading" || status === "processing") && (
          <motion.div 
            key="scanning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center bg-nx-black/40 rounded-3xl border border-nx-cyan/10 overflow-hidden relative"
          >
            {/* Image being scanned */}
            <div className="relative w-80 h-80 rounded-2xl overflow-hidden border border-nx-cyan/30">
              <img src={preview!} alt="Processing" className="w-full h-full object-cover grayscale opacity-50" />
              
              {/* Scanline */}
              <motion.div 
                className="absolute top-0 left-0 right-0 h-1 bg-nx-cyan shadow-[0_0_15px_rgba(0,240,255,1)] z-10"
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />

              {/* Grid overlay */}
              <div className="absolute inset-0 grid-bg opacity-30" />
              
              {/* Target rects */}
              <motion.div 
                className="absolute top-1/4 left-1/4 w-20 h-20 border border-nx-cyan/60"
                animate={{ opacity: [1, 0.2, 1], scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <motion.div 
                className="absolute bottom-1/3 right-1/4 w-12 h-12 border border-nx-red/40"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
              />
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 w-64">
              <div className="flex justify-between w-full font-mono text-[10px] tracking-widest text-nx-cyan/60 uppercase">
                <span>{status === "uploading" ? "Uplinking Signal" : "Neural Analysis"}</span>
                <span>{status === "uploading" ? `${progress}%` : "RUNNING"}</span>
              </div>
              <div className="w-full h-1 bg-nx-cyan/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-nx-cyan shadow-[0_0_10px_rgba(0,240,255,0.6)]"
                  initial={{ width: "0%" }}
                  animate={{ width: status === "uploading" ? `${progress}%` : "100%" }}
                />
              </div>
              <p className="font-mono text-[9px] text-nx-text-dim/40 tracking-[0.3em] uppercase animate-pulse">
                Comparing against global OSINT databases...
              </p>
            </div>
          </motion.div>
        )}

        {status === "success" && (
          <motion.div 
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 flex flex-col gap-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl tracking-widest text-nx-cyan">SIGNAL MATCH FOUND</h3>
              <button onClick={reset} className="font-mono text-[10px] text-nx-text-dim hover:text-nx-cyan underline tracking-widest">NEW SCAN</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-0">
              {/* Profile Card */}
              <div className="glass-bright rounded-2xl p-6 border-nx-cyan/20 flex flex-col items-center gap-6">
                 <div className="w-48 h-48 rounded-2xl overflow-hidden border-2 border-nx-cyan shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                    <img src={preview!} alt="Found" className="w-full h-full object-cover" />
                 </div>
                 <div className="w-full space-y-4">
                    <div className="flex justify-between border-b border-nx-panel-border/30 pb-2">
                       <span className="font-mono text-[10px] text-nx-text-dim lowercase tracking-widest">probability</span>
                       <span className="font-mono text-xs text-nx-green font-bold">98.42%</span>
                    </div>
                    <div className="flex justify-between border-b border-nx-panel-border/30 pb-2">
                       <span className="font-mono text-[10px] text-nx-text-dim lowercase tracking-widest">detected_age</span>
                       <span className="font-mono text-xs text-nx-text tracking-widest uppercase">28-32 YEARS</span>
                    </div>
                    <div className="flex justify-between border-b border-nx-panel-border/30 pb-2">
                       <span className="font-mono text-[10px] text-nx-text-dim lowercase tracking-widest">detected_gender</span>
                       <span className="font-mono text-xs text-nx-text tracking-widest uppercase">MALE</span>
                    </div>
                 </div>
              </div>

              {/* Data Links */}
              <div className="flex flex-col gap-4">
                 <div className="flex-1 glass rounded-2xl p-6 border-nx-panel-border/40 overflow-y-auto custom-scrollbar">
                    <h4 className="font-mono text-[10px] text-nx-cyan tracking-[0.4em] mb-4 uppercase">Linked Records Found</h4>
                    <div className="space-y-3">
                       {[
                         { site: "LinkedIn", detail: "Software Engineer, Bangalore", link: "linkedin.com/id/psb1504" },
                         { site: "X/Twitter", detail: "Recent activity in Delhi Sector", link: "x.com/psb_intel" },
                         { site: "Facebook", detail: "Profile locked (High Privacy)", link: "facebook.com/u/100424" },
                         { site: "GitHub", detail: "Active in 12 Repositories", link: "github.com/psb-ban" },
                       ].map((record, i) => (
                         <div key={i} className="p-3 bg-nx-white/5 rounded-lg border border-nx-white/5 flex flex-col gap-1">
                            <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-nx-cyan">
                               <span>{record.site}</span>
                               <span className="text-[8px] opacity-40">🔗 {record.link}</span>
                            </div>
                            <p className="font-mono text-[9px] text-nx-text-dim/80">{record.detail}</p>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
