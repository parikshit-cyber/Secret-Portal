"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IPResult {
  ip?: string;
  city?: string;
  region?: string;
  country_name?: string;
  country_code?: string;
  continent_code?: string;
  timezone?: string;
  utc_offset?: string;
  org?: string;
  asn?: string;
  latitude?: number;
  longitude?: number;
  postal?: string;
  currency?: string;
  languages?: string;
  [key: string]: unknown;
}

export default function IPPanel() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<IPResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const resp = await fetch(`/api/ip?ip_address=${encodeURIComponent(query.trim())}`, {
        credentials: "include",
      });
      const data = await resp.json();
      if (data.error) {
        setError(typeof data.error === "string" ? data.error : "Lookup failed");
      } else {
        setResult(data);
      }
    } catch {
      setError("CONNECTION FAILED");
    } finally {
      setLoading(false);
    }
  };

  const importantFields = [
    { key: "ip", label: "IP ADDRESS", color: "text-pulse-cyan text-glow-cyan" },
    { key: "city", label: "CITY", color: "text-intel-white" },
    { key: "region", label: "REGION", color: "text-intel-white" },
    { key: "country_name", label: "COUNTRY", color: "text-pulse-cyan" },
    { key: "org", label: "ORGANIZATION", color: "text-pulse-cyan opacity-80" },
    { key: "asn", label: "ASN", color: "text-pulse-red opacity-80" },
    { key: "timezone", label: "TIMEZONE", color: "text-intel-muted" },
    { key: "postal", label: "POSTAL", color: "text-intel-muted" },
  ];

  return (
    <div className="h-full flex flex-col gap-6 p-6 perspective-1000">
      
      {/* Search HUD */}
      <div className="obsidian-layer-1 p-8 rounded-[32px] border-b border-pulse-cyan/20 glass-hologram">
        <form onSubmit={handleSearch} className="flex gap-6">
          <div className="flex-1 relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-pulse-cyan animate-pulse font-bold text-lg">::</div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ENTER_UPLINK_IP_TO_TRACE"
              className="w-full pl-16 pr-6 py-4 bg-void-bg border border-intel-muted/10 rounded-2xl
                font-display text-xl text-intel-white tracking-widest-command placeholder:text-intel-muted/30
                focus:border-pulse-cyan/50 focus:outline-none transition-all duration-300"
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="btn-tactical btn-cyan px-14 py-4 rounded-2xl text-[10px] disabled:opacity-30 flex items-center gap-3"
          >
            {loading ? "INITIALIZING_TRACE..." : "DEPLOY_SENTINEL"}
            <div className="w-2 h-2 rounded-full bg-void-bg animate-pulse" />
          </button>
        </form>
      </div>

      {/* Trajectory visualization area */}
      <div className="flex-1 flex gap-6 overflow-hidden min-h-0">
        
        {/* Main Result Grid */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="obsidian-layer-2 p-6 rounded-2xl text-center text-pulse-red font-mono text-[10px] tracking-widest uppercase border border-pulse-red/30"
              >
                ⚠ SYSTEM_ALERT: {error}
              </motion.div>
            )}

            {loading && !result ? (
               <motion.div 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                 className="h-full flex flex-col items-center justify-center obsidian-layer-2 rounded-[32px] gap-6"
               >
                  <div className="w-16 h-1 bg-void-elevated rounded-full overflow-hidden">
                     <div className="h-full bg-pulse-cyan animate-[loading_2s_ease-in-out_infinite]" />
                  </div>
                  <span className="font-mono text-[9px] text-pulse-cyan tracking-[0.6em] uppercase">Pinging_Satellite_Relay_7...</span>
               </motion.div>
            ) : result ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {importantFields.map((field) => {
                    const value = result[field.key];
                    if (value === null || value === undefined) return null;
                    return (
                      <div key={field.key} className="obsidian-layer-2 p-5 rounded-2xl border-t border-intel-white/5 transition-all hover:bg-void-panel card-advanced-3d">
                        <div className="text-[8px] font-mono tracking-widest text-intel-muted mb-2 uppercase opacity-60">
                          {field.label}
                        </div>
                        <div className={`font-display text-lg tracking-widest truncate ${field.color}`}>
                          {String(value)}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Tactical Coordinates Card */}
                {result.latitude && result.longitude && (
                  <div className="obsidian-layer-3 p-10 rounded-[40px] border-l-4 border-pulse-cyan flex justify-between items-center relative overflow-hidden group">
                    <div className="scanline opacity-10" />
                    <div className="absolute top-0 right-0 w-64 h-64 bg-pulse-cyan/5 rounded-full blur-[100px] pointer-events-none" />
                    
                    <div className="relative z-10">
                      <div className="text-[10px] font-mono tracking-[0.4em] text-intel-muted mb-3 uppercase">GEOSPATIAL_FIX</div>
                      <div className="font-display text-5xl text-intel-white tracking-tighter-command chromatic-aberration group-hover:scale-105 transition-transform duration-700">
                        {result.latitude}°N <span className="text-pulse-cyan opacity-40">/</span> {result.longitude}°E
                      </div>
                    </div>
                    
                    <div className="w-24 h-24 rounded-full border border-pulse-cyan/20 flex items-center justify-center relative">
                       <div className="absolute inset-0 border-t-2 border-pulse-cyan rounded-full animate-spin opacity-40" />
                       <svg className="w-10 h-10 text-pulse-cyan opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
               <div className="h-full flex flex-col items-center justify-center obsidian-layer-2 rounded-[32px] opacity-20">
                  <span className="font-mono text-xs tracking-widest uppercase italic">...AWAITING_SIGNAL_LOCK...</span>
               </div>
            )}
          </AnimatePresence>
        </div>

        {/* Tactical Status Sidebar */}
        <div className="w-[300px] shrink-0 flex flex-col gap-6">
           <div className="obsidian-layer-2 p-6 rounded-[24px] border-l-2 border-pulse-cyan">
              <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest block mb-4">Signal_Stability</span>
              <div className="text-4xl font-display text-intel-white mb-2">91.4<span className="text-pulse-cyan">%</span></div>
              <div className="w-full h-1 bg-void-elevated rounded-full overflow-hidden">
                 <div className="h-full bg-pulse-cyan w-[91%]" />
              </div>
           </div>

           <div className="flex-1 obsidian-layer-3 p-6 rounded-[24px] overflow-hidden relative">
              <div className="scanline opacity-20" />
              <div className="neural-grid absolute inset-0 opacity-20" />
              <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest block mb-6 px-2">Hop_Trajectory_Log</span>
              <div className="space-y-4 font-mono text-[8px] uppercase tracking-tighter text-pulse-cyan opacity-50 px-2">
                 <p className="border-l border-pulse-cyan pl-2">HOP_1: SATELLITE_LINK_A</p>
                 <p className="border-l border-pulse-cyan pl-2">HOP_2: ISP_BACKBONE_9</p>
                 <p className="border-l border-pulse-red pl-2 text-pulse-red">HOP_3: TOR_ENCRYPTION_DETECTED</p>
                 <p className="border-l border-pulse-cyan pl-2">HOP_4: TERMINAL_UPLINK_ACQUIRED</p>
                 <p className="text-white animate-pulse">_REFRESHING_FEED...</p>
              </div>
           </div>
        </div>
      </div>
      
      <style jsx global>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}

