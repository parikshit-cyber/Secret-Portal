"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8005";

export default function GoogleIntelPanel() {
  const [activeMode, setActiveMode] = useState<"email" | "drive">("email");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Login states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [base64Creds, setBase64Creds] = useState("");

  const checkStatus = useCallback(async () => {
    try {
      const resp = await fetch(`${API_URL}/api/ghunt/status`);
      const data = await resp.json();
      setIsLoggedIn(data.authenticated);
      if(!data.authenticated) setShowLogin(true);
    } catch (e) {
      console.error("Status check failed", e);
    }
  }, []);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  const handleLogin = async () => {
    if(!base64Creds.trim()) return;
    setLoading(true);
    try {
      const resp = await fetch(`${API_URL}/api/ghunt/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64_creds: base64Creds })
      });
      const data = await resp.json();
      if(data.status === "success") {
        setIsLoggedIn(true);
        setShowLogin(false);
      } else {
        setError(data.message || "LOGIN_FAILED");
      }
    } catch (e) {
      setError("COMM_UPLINK_FAILURE");
    }
    setLoading(false);
  };

  const handleSearch = async () => {
    if(!query.trim()) return;
    setLoading(true);
    setResults(null);
    setError(null);
    try {
      const endpoint = activeMode === "email" ? "email" : "drive";
      const param = activeMode === "email" ? "email" : "link";
      const resp = await fetch(`${API_URL}/api/ghunt/${endpoint}?${param}=${encodeURIComponent(query)}`);
      const data = await resp.json();
      
      if(data.status === "error") {
        setError(data.message);
      } else {
        setResults(data);
      }
    } catch (e) {
      setError("GATEWAY_TIMEOUT: PIPELINE FAILURE");
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-7xl mx-auto p-6 relative perspective-1000">
      
      {/* Tactical Header */}
      <div className="flex justify-between items-end mb-8 relative z-10 obsidian-layer-1 p-6 rounded-[24px] border-b-2 border-pulse-red/30">
        <div>
          <div className="flex items-center gap-4 mb-1">
            <div className="w-1.5 h-10 bg-pulse-red shadow-[0_0_15px_#ff003c]" />
            <h1 className="text-4xl font-display font-bold text-intel-white tracking-widest-command uppercase chromatic-aberration">
              Google <span className="text-pulse-red">Intelligence</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-pulse-red animate-pulse" />
             <p className="font-mono text-[9px] text-intel-dim tracking-[0.4em] uppercase opacity-70">
               CORE_PROTOCOL // GHUNT-V2_OSINT_RECON
             </p>
          </div>
        </div>

        <div className="flex gap-2 p-1 obsidian-layer-2 rounded-xl">
          <button 
            onClick={() => setActiveMode("email")}
            className={`px-8 py-2 rounded-lg font-mono text-[10px] tracking-widest uppercase transition-all
              ${activeMode === 'email' ? 'bg-pulse-red text-white shadow-xl' : 'text-intel-muted hover:text-white'}`}
          >
            TARGET_EMAIL
          </button>
          <button 
            onClick={() => setActiveMode("drive")}
            className={`px-8 py-2 rounded-lg font-mono text-[10px] tracking-widest uppercase transition-all
              ${activeMode === 'drive' ? 'bg-pulse-red text-white shadow-xl' : 'text-intel-muted hover:text-white'}`}
          >
            DRIVE_SCAN
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden min-h-0">
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          
          {/* Tactical Terminal Input */}
          <div className="relative group obsidian-layer-2 rounded-2xl p-4 transition-all hover:bg-void-panel">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-pulse-red/40 to-transparent" />
            <div className="flex items-center gap-6 px-4 py-2">
              <span className="font-mono text-pulse-red text-lg font-bold">#</span>
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder={activeMode === 'email' ? "ANALYSIS_TARGET@GMAIL.COM" : "UPLINK_RESOURCE_LINK"}
                className="flex-1 bg-transparent border-none outline-none font-display text-xl tracking-widest text-intel-white placeholder:text-intel-muted/30"
              />
              <button 
                onClick={handleSearch}
                disabled={loading}
                className="btn-tactical btn-cyan px-14 py-4 rounded-xl text-[10px] disabled:opacity-30"
              >
                {loading ? "SEARCHING..." : "DEPLOY_RECON"}
              </button>
            </div>
          </div>

          {!isLoggedIn ? (
            <div className="flex-1 flex items-center justify-center obsidian-layer-2 rounded-[32px] glass-hologram">
                <div className="p-12 text-center max-w-md">
                    <div className="w-20 h-20 rounded-full border-2 border-pulse-red/20 mx-auto mb-8 flex items-center justify-center">
                       <svg className="w-10 h-10 text-pulse-red animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    </div>
                    <h3 className="text-intel-white font-display text-2xl mb-4 tracking-widest uppercase">Encryption_Lock</h3>
                    <p className="text-intel-dim font-mono text-xs mb-10 leading-relaxed tracking-widest">
                      GHUNT GATEWAY REQUIRES VALID AUTH_TOKEN UPLINK.
                    </p>
                    <textarea 
                      value={base64Creds}
                      onChange={(e) => setBase64Creds(e.target.value)}
                      placeholder="PASTE_BASE64_GHUNT_HASH..."
                      className="w-full h-32 obsidian-layer-3 border border-intel-muted/20 rounded-2xl p-6 font-mono text-[10px] text-intel-white outline-none focus:border-pulse-red transition-all mb-8 resize-none"
                    />
                    <button 
                      onClick={handleLogin}
                      disabled={loading}
                      className="w-full py-5 bg-pulse-red text-intel-white font-display text-xs tracking-widest-command rounded-2xl hover:brightness-125 active:scale-95 transition-all disabled:opacity-30"
                    >
                      INITIALIZE_UPLINK
                    </button>
                </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {loading && !results ? (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center obsidian-layer-2 rounded-[32px]"
                >
                   <div className="w-32 h-32 relative mb-8">
                      <div className="absolute inset-0 border-2 border-pulse-red/10 rounded-full animate-ping" />
                      <div className="absolute inset-0 border-t-2 border-pulse-red rounded-full animate-spin" />
                   </div>
                   <div className="font-mono text-[11px] text-pulse-red tracking-[0.6em] animate-pulse uppercase">
                      Intercepting_Gateway_Data_7...
                   </div>
                </motion.div>
              ) : results ? (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6"
                >
                  <div className="flex gap-6 h-full">
                     {/* Identity Card */}
                     <div className="flex-1 obsidian-layer-2 rounded-[32px] p-8 border-t border-intel-white/5 card-advanced-3d">
                        <div className="flex justify-between items-start mb-8">
                           <h2 className="font-display text-2xl text-intel-white tracking-widest uppercase border-l-4 border-pulse-red pl-4">Extraction_Profile</h2>
                           <div className="font-mono text-[8px] text-pulse-cyan bg-pulse-cyan/10 px-3 py-1 rounded">
                             SECURE_LAYER_7
                           </div>
                        </div>

                        {(() => {
                          const profile = results.PROFILE_CONTAINER?.profile || {};
                          const maps = results.PROFILE_CONTAINER?.maps || {};
                          
                          return (
                            <div className="space-y-8">
                               <div className="grid grid-cols-2 gap-10">
                                  <ResultItem label="Target Identity" value={profile.names?.PROFILE?.fullname || profile.name || results.owner_name || "NOT_OBTAINED"} />
                                  <ResultItem label="Global Gaia ID" value={profile.personId || results.gaiaID || "UID_UNKNOWN"} />
                               </div>
                               <div className="grid grid-cols-2 gap-10">
                                  <ResultItem label="Data Source" value={activeMode === 'email' ? "G-Account-Profile" : "Drive-Resource-Feed"} />
                                  <ResultItem label="Photo Uplink" value={profile.profilePhotos?.PROFILE?.url || results.profile_photo_url || "NONE_FOUND"} isLink />
                               </div>
                               
                               <div className="pt-8 border-t border-intel-muted/10">
                                  <h4 className="font-mono text-[9px] text-intel-muted tracking-widest-command uppercase mb-4">Metadata Payload</h4>
                                  <pre className="obsidian-layer-3 p-6 rounded-2xl font-mono text-[9px] text-pulse-cyan/70 max-h-[250px] overflow-auto border border-intel-white/5 scroll-sm">
                                    {JSON.stringify(results, null, 2)}
                                  </pre>
                               </div>
                            </div>
                          );
                        })()}
                     </div>

                     {/* Stats Sidebar inside Content Area */}
                     <div className="w-[320px] shrink-0 flex flex-col gap-6">
                        <div className="obsidian-layer-2 p-6 rounded-[24px] border-l-2 border-pulse-red">
                           <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest block mb-4">Network_Density</span>
                           <div className="text-4xl font-display text-intel-white mb-2">84.2<span className="text-pulse-red">%</span></div>
                           <div className="w-full h-1 bg-void-elevated rounded-full overflow-hidden">
                              <div className="h-full bg-pulse-red w-[84%]" />
                           </div>
                        </div>

                        <div className="flex-1 obsidian-layer-3 p-6 rounded-[24px] overflow-hidden relative">
                           <div className="scanline opacity-20" />
                           <span className="font-mono text-[8px] text-intel-muted uppercase tracking-widest block mb-6">Uplink_Log</span>
                           <div className="space-y-4 font-mono text-[8px] uppercase tracking-tighter text-pulse-cyan opacity-60">
                              <p className="border-l border-pulse-cyan pl-2">[OK] TARGET_ACQUIRED</p>
                              <p className="border-l border-pulse-cyan pl-2">[OK] GATEWAY_BYPASS_SDA</p>
                              <p className="border-l border-pulse-red pl-2 text-pulse-red">[!!] ENCRYPTION_FLUX</p>
                              <p className="border-l border-pulse-cyan pl-2">[OK] PAYLOAD_DECRYPTED</p>
                              <p className="border-l border-pulse-cyan pl-2 text-white animate-pulse">_LISTENING_FOR_FEED</p>
                           </div>
                        </div>
                     </div>
                  </div>
                </motion.div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center obsidian-layer-2 rounded-[32px] opacity-40">
                   <div className="font-mono text-xs tracking-widest uppercase italic">...STANDING BY FOR RECON_SIGNAL...</div>
                </div>
              )}
            </AnimatePresence>
          )}

        </div>
      </div>
    </div>
  );
}

function ResultItem({ label, value, isLink }: { label: string, value: string, isLink?: boolean }) {
  return (
    <div className="flex flex-col gap-2 p-2 border-b border-intel-muted/10">
      <span className="font-mono text-[9px] text-intel-muted uppercase tracking-widest">{label}</span>
      {isLink && value !== "NONE_FOUND" ? (
        <a href={value} target="_blank" rel="noreferrer" className="text-pulse-cyan font-mono text-[10px] hover:underline truncate">{value}</a>
      ) : (
        <span className="text-intel-white font-display text-lg tracking-widest truncate">{value}</span>
      )}
    </div>
  );
}
