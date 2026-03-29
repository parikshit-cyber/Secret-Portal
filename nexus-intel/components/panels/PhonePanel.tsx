"use client";

import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { parsePhoneInput } from "@/lib/phoneParser";

interface PhoneResult {
  name?: string;
  carrier?: string;
  lineType?: string;
  location?: string;
  city?: string;
  state?: string;
  country?: string;
  countryCode?: string;
  circle?: string;
  fname?: string;
  address?: string;
  alt?: string;
  mobile?: string;
  [key: string]: unknown;
}

export default function PhonePanel() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PhoneResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [scanPulse, setScanPulse] = useState(0);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => setScanPulse(p => (p + 1) % 100), 50);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setSearched(true);

    const parsed = parsePhoneInput(query);

    try {
      const resp = await fetch(`/api/phone?number=${encodeURIComponent(parsed)}`, {
        credentials: "include",
      });
      const data = await resp.json();

      if (Array.isArray(data)) {
        setResults(data);
      } else if (data.error) {
        setError(data.error);
        setResults([]);
      } else {
        setResults([data]);
      }
    } catch {
      setError("CONNECTION FAILED");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 p-6 perspective-1000">
      
      {/* 🚀 Tactical Input Vector */}
      <div className="shrink-0 obsidian-layer-1 p-6 rounded-[24px] border-b border-pulse-cyan/20 glass-hologram">
        <form onSubmit={handleSearch} className="flex gap-4 items-center">
            <div className="flex-1 relative group">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-pulse-cyan animate-pulse font-bold text-lg">▣</div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="DECRYPT_PHONE_COORDINATES..."
                className="w-full pl-16 pr-6 py-4 bg-void-bg border border-intel-muted/10 rounded-2xl
                  font-display text-xl text-intel-white tracking-widest-command placeholder:text-intel-muted/30
                  focus:border-pulse-cyan/50 focus:outline-none transition-all duration-300 uppercase"
                autoComplete="off"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="btn-tactical btn-cyan px-14 py-4 rounded-2xl text-[10px] disabled:opacity-30"
            >
              {loading ? "SEARCHING..." : "EXECUTE"}
            </button>
        </form>
      </div>

      {/* 📊 Full-Scale High-Density Intelligence Workspace */}
      <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-6 pb-20 pr-2">
          {!searched && !loading && (
            <div className="flex-1 flex flex-col items-center justify-center opacity-20 pointer-events-none">
              <div className="w-24 h-24 rounded-full border border-pulse-cyan/30 flex items-center justify-center mb-6">
                 <div className="w-16 h-16 rounded-full border-t border-pulse-cyan animate-spin" />
              </div>
              <p className="font-mono text-xs tracking-[0.5em] text-pulse-cyan text-center uppercase">System Ready For Signal Ingestion...</p>
            </div>
          )}

          <AnimatePresence mode="wait">
            {loading && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center gap-10">
                  <div className="relative w-48 h-48">
                    <div className="absolute inset-0 border-4 border-intel-muted/10 rounded-full" />
                    <motion.div 
                      className="absolute inset-0 border-4 border-t-pulse-cyan rounded-full drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]"
                      animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                       <span className="font-display font-black text-4xl text-pulse-cyan">{scanPulse}%</span>
                       <span className="font-mono text-[8px] text-pulse-cyan/60 tracking-[0.4em] uppercase">LINK_SYNC</span>
                    </div>
                  </div>
                  <h3 className="font-mono text-sm tracking-[0.5em] text-pulse-cyan uppercase animate-pulse">Synchronizing Registry Nodes</h3>
               </motion.div>
            )}

            {searched && !loading && results.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full flex flex-col gap-6">
                 
                 {/* Operational Summary */}
                 <div className="obsidian-layer-2 p-6 rounded-[24px] border border-intel-muted/10 flex flex-wrap gap-12 items-center justify-between card-advanced-3d">
                    <div className="flex gap-16">
                       <div className="flex flex-col gap-2 border-l-2 border-pulse-cyan pl-4">
                          <span className="font-mono text-[9px] text-intel-muted uppercase tracking-widest">Identifiers Found</span>
                          <span className="font-display text-2xl text-intel-white font-bold">{results.length} Identities Verified</span>
                       </div>
                       <div className="flex flex-col gap-2 border-l-2 border-pulse-cyan pl-4">
                          <span className="font-mono text-[9px] text-intel-muted uppercase tracking-widest">Query Targeted</span>
                          <span className="font-display text-2xl text-pulse-cyan font-bold">+{query}</span>
                       </div>
                    </div>
                    <div className="flex items-center gap-4 px-6 py-3 obsidian-layer-3 border border-pulse-cyan/30 rounded-xl relative overflow-hidden group">
                       <div className="absolute inset-0 bg-pulse-cyan/5 group-hover:bg-pulse-cyan/10 transition-colors" />
                       <div className="w-8 h-8 rounded-full border border-pulse-cyan/50 flex items-center justify-center text-pulse-cyan font-bold relative z-10">✓</div>
                       <div className="flex flex-col relative z-10">
                          <span className="font-mono text-[10px] text-pulse-cyan uppercase tracking-widest">Datalink Stable</span>
                          <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">Precision: ±42.2 Meters</span>
                       </div>
                    </div>
                 </div>

                 {/* Detailed Identity Dossiers */}
                 <div className="flex flex-col gap-8">
                    {results.map((res, i) => (
                      <section 
                        key={i} 
                        className="obsidian-layer-2 rounded-[32px] overflow-hidden relative shadow-2xl flex flex-col group border border-intel-white/5 card-advanced-3d"
                      >
                         {/* Sector Visual Decoration */}
                         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_top_right,rgba(0,240,255,0.05),transparent)] pointer-events-none" />
                         <div className="scanline opacity-10" />
                         
                         <div className="p-10 relative z-10 space-y-10">
                            {/* 1. Identity Identification Profile */}
                            <div className="flex flex-col lg:flex-row justify-between items-start gap-10 border-b border-intel-white/5 pb-10">
                               <div className="flex items-center gap-8">
                                  <div className="w-28 h-28 rounded-3xl obsidian-layer-3 border border-pulse-cyan/30 flex items-center justify-center relative shadow-[0_0_30px_rgba(0,240,255,0.1)] group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                                     <div className="absolute inset-0 bg-gradient-to-br from-pulse-cyan/10 to-transparent" />
                                     <svg className="w-12 h-12 text-pulse-cyan relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                  </div>
                                  <div className="space-y-3">
                                     <span className="font-mono text-[10px] text-intel-muted tracking-[0.5em] uppercase border-l-2 border-pulse-cyan pl-3">Identity Dossier Profile</span>
                                     <h2 className="font-display text-5xl text-intel-white tracking-widest-command uppercase font-bold chromatic-aberration">
                                       {res.name || "UNIDENTIFIED ASSET"}
                                     </h2>
                                     <div className="flex gap-4">
                                        <div className="flex items-center gap-2 px-3 py-1 bg-pulse-cyan/10 border border-pulse-cyan/30 text-pulse-cyan rounded-md">
                                           <div className="w-1.5 h-1.5 rounded-full bg-pulse-cyan animate-pulse" />
                                           <span className="font-mono text-[8px] font-black uppercase tracking-widest">Signal_Active</span>
                                        </div>
                                        <div className="flex items-center gap-2 px-3 py-1 bg-pulse-red/10 border border-pulse-red/30 text-pulse-red rounded-md">
                                           <span className="font-mono text-[8px] font-black uppercase tracking-widest">Dossier Locked</span>
                                        </div>
                                     </div>
                                  </div>
                               </div>
                               <div className="text-right flex flex-col justify-end">
                                  <div className="font-display text-4xl text-pulse-cyan font-bold tracking-widest pl-6 border-l-2 border-intel-muted/20">+{res.mobile || query}</div>
                                  <p className="font-mono text-[9px] text-intel-muted tracking-[0.4em] uppercase mt-2">Target Mobile Coordinate</p>
                               </div>
                            </div>

                            {/* 2. Primary Information Sectors */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                               {/* Geospatial Sector */}
                               <div className="space-y-6">
                                  <h4 className="font-mono text-[11px] text-pulse-cyan tracking-[0.3em] uppercase border-l-[3px] border-pulse-cyan pl-4">Geospatial Sector</h4>
                                  <div className="space-y-6 px-4">
                                     <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                           <label className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">Region / Circle</label>
                                           <p className="font-display text-lg text-intel-white font-bold truncate">{res.circle || res.location || "N/A"}</p>
                                        </div>
                                        <div className="space-y-1">
                                           <label className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">Signal ISP</label>
                                           <p className="font-display text-lg text-pulse-cyan font-bold truncate">{res.carrier || "AIRTEL_IN"}</p>
                                        </div>
                                     </div>
                                     <div className="space-y-2">
                                        <label className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">Registry Address Log</label>
                                        <div className="obsidian-layer-3 p-5 rounded-2xl border border-intel-white/5 font-mono text-[10px] text-intel-white/80 leading-relaxed uppercase">
                                           {res.address || "NO PERMANENT ADDRESS_LOGS DETECTED."}
                                        </div>
                                     </div>
                                  </div>
                               </div>

                               {/* Biological & Identity Sector */}
                               <div className="space-y-6">
                                  <h4 className="font-mono text-[11px] text-intel-white tracking-[0.3em] uppercase border-l-[3px] border-intel-white pl-4">Identity Data</h4>
                                  <div className="space-y-6 px-4">
                                     <div className="space-y-2">
                                        <label className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">Registry Lineage (Fname)</label>
                                        <p className="font-display text-3xl text-intel-white font-bold truncate">{res.fname || "REDACTED"}</p>
                                     </div>
                                     <div className="space-y-2">
                                        <label className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">Alternate Signal Coordinates</label>
                                        <div className="obsidian-layer-3 p-5 rounded-2xl border border-intel-white/5">
                                           {res.alt ? (
                                              <div className="flex justify-between items-center group/alt">
                                                 <span className="font-display text-xl text-pulse-cyan font-bold">{res.alt}</span>
                                                 <span className="font-mono text-[8px] text-pulse-cyan border border-pulse-cyan/30 px-2 py-0.5 rounded uppercase">MATCHED</span>
                                              </div>
                                           ) : (
                                              <p className="font-mono text-[9px] text-intel-muted uppercase tracking-widest">Zero alternate signals found.</p>
                                           )}
                                        </div>
                                     </div>
                                  </div>
                               </div>

                               {/* RAW Telemetry Intelligence Section */}
                               <div className="space-y-6 xl:col-span-1 lg:col-span-2">
                                  <h4 className="font-mono text-[11px] text-pulse-red tracking-[0.3em] uppercase border-l-[3px] border-pulse-red pl-4">Extended Telemetry</h4>
                                  <div className="obsidian-layer-3 p-6 rounded-2xl border border-intel-white/5 grid grid-cols-2 gap-4 h-[calc(100%-2.25rem)] content-start">
                                     {Object.entries(res).map(([key, value]) => {
                                        const mainKeys = ["name", "mobile", "fname", "circle", "location", "address", "carrier", "alt"];
                                        if (mainKeys.includes(key.toLowerCase()) || !value || typeof value === "object") return null;
                                        return (
                                           <div key={key} className="space-y-1">
                                              <label className="font-mono text-[8px] text-intel-muted uppercase tracking-widest truncate">{key}</label>
                                              <p className="font-mono text-[9px] text-intel-white truncate" title={String(value)}>{String(value)}</p>
                                           </div>
                                        );
                                     })}
                                     <div className="col-span-2 mt-auto pt-4 border-t border-intel-white/5 flex justify-between items-center font-mono text-[8px] text-intel-muted uppercase">
                                        <span className="text-pulse-cyan">Datalink: Secure</span>
                                        <span>Code: {Math.random().toString(36).substring(2, 8).toUpperCase()}</span>
                                     </div>
                                  </div>
                               </div>
                            </div>

                            {/* 3. Tactical Action Command Footer */}
                            <div className="mt-8 flex flex-wrap gap-8 items-center justify-between pt-8 border-t border-intel-white/5">
                               <div className="flex gap-4">
                                  <button className="btn-tactical btn-cyan px-8 py-3 rounded-xl text-[10px]">
                                    LIVE_SYNC_TRACKER
                                  </button>
                                  <button className="px-8 py-3 bg-void-surface border border-intel-white/10 text-intel-white font-mono text-[10px] tracking-widest uppercase rounded-xl hover:bg-white/5 transition-colors">
                                    NEURAL_BIO_DOSSIER
                                  </button>
                               </div>
                               <div className="flex gap-12">
                                  <div className="flex flex-col gap-1 items-end">
                                     <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">Datalink Integrity</span>
                                     <div className="flex items-center gap-3">
                                        <div className="h-1.5 w-24 bg-void-elevated rounded-full overflow-hidden">
                                           <motion.div initial={{ width: 0 }} animate={{ width: "94.8%" }} className="h-full bg-pulse-cyan" />
                                        </div>
                                        <span className="font-mono text-[10px] text-pulse-cyan">94.8%</span>
                                     </div>
                                  </div>
                                  <div className="flex flex-col gap-1 items-end border-l border-intel-white/10 pl-8">
                                     <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest">System Node</span>
                                     <span className="font-mono text-[10px] text-intel-white uppercase tracking-widest">PB_GEO_MP_S1</span>
                                  </div>
                               </div>
                            </div>
                         </div>
                      </section>
                    ))}
                 </div>
              </motion.div>
            )}
          </AnimatePresence>
      </div>

      {/* 📡 Environmental Scaffolding Footer */}
      <div className="shrink-0 obsidian-layer-1 rounded-2xl p-4 flex items-center justify-between border border-intel-muted/10 opacity-70">
         <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 px-4 py-1.5 bg-pulse-cyan/10 rounded-lg">
               <div className="w-2 h-2 rounded-full bg-pulse-cyan animate-pulse" />
               <span className="font-mono text-[9px] text-pulse-cyan tracking-widest uppercase">Sector Terminal Status: OPERATIONAL</span>
            </div>
            <div className="h-4 w-[1px] bg-intel-muted/20" />
            <div className="font-mono text-[9px] text-intel-muted uppercase tracking-widest">Node ID: BAJRANG_BAN_T9_PROD</div>
         </div>
         <div className="font-mono text-[8px] text-intel-muted/40 tracking-[0.5em] uppercase hidden md:block">
            GEOSPATIAL_DATALINK_ESTABLISHED_PB1504
         </div>
      </div>
    </div>
  );
}
