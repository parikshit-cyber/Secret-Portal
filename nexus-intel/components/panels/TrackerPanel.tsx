"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { v4 as uuidv4 } from "uuid";

interface TrackLog {
  lat: number | null;
  lng: number | null;
  accuracy: number | null;
  device: any;
  ip: string;
  server_time: string;
  image?: string | null;
  isp?: string;
}

export default function TrackerPanel() {
  const [sessionID, setSessionID] = useState("");
  const [redirectURL, setRedirectURL] = useState("https://google.com");
  const [logs, setLogs] = useState<TrackLog[]>([]);
  const [tracking, setTracking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    setSessionID(uuidv4().substring(0, 8).toUpperCase());
  }, []);

  useEffect(() => {
    let interval: any;
    if (tracking && initialized) {
      interval = setInterval(fetchLogs, 5000);
    }
    return () => clearInterval(interval);
  }, [tracking, sessionID, initialized]);

  const fetchLogs = async () => {
    try {
      const resp = await fetch(`/api/track/${sessionID}/logs`);
      if (resp.ok) {
        const data = await resp.json();
        setLogs(Array.isArray(data) ? data : []);
      }
    } catch (e) {
      console.error("Fetch failed");
    }
  };

  const initSession = async () => {
    try {
      await fetch(`/api/track/${sessionID}/init`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ redirect_url: redirectURL })
      });
      setInitialized(true);
      setTracking(true);
    } catch (e) {
      console.error("Init failed");
    }
  };

  const trackingLink = `http://localhost:3000/track/${sessionID}`;

  const copyLink = () => {
    navigator.clipboard.writeText(trackingLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TRACK_LOG_${sessionID}_${new Date().toISOString()}.json`;
    a.click();
  };

  return (
    <div className="h-full flex flex-col gap-8 p-10 overflow-hidden">
       {/* Control Header */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="glass p-10 rounded-[3rem] border border-nx-purple/30 space-y-8 flex flex-col">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-nx-purple/10 border border-nx-purple/40 flex items-center justify-center text-2xl">🛰️</div>
                <div className="space-y-1">
                   <h3 className="font-mono text-xs text-nx-purple tracking-[0.5em] font-black uppercase">Operation: Shadow Track</h3>
                   <p className="font-mono text-[9px] text-nx-text-dim uppercase tracking-widest opacity-60">Generate secure tracking vector</p>
                </div>
             </div>

             <div className="space-y-4">
                <label className="font-mono text-[8px] text-nx-text-dim uppercase tracking-[0.4em]">Decoy Redirect URL (Target Destination)</label>
                <input 
                   type="text"
                   value={redirectURL}
                   onChange={(e) => setRedirectURL(e.target.value)}
                   placeholder="e.g. https://google.com"
                   className="w-full bg-nx-darker/80 border border-nx-panel-border/40 rounded-2xl px-6 py-4 font-mono text-xs text-nx-purple placeholder:text-nx-purple/20 focus:outline-none focus:border-nx-purple/60"
                />
             </div>

             <div className="space-y-4">
                <label className="font-mono text-[8px] text-nx-text-dim uppercase tracking-[0.4em]">Target Link (Tracking Vector)</label>
                <div className="flex gap-4">
                   <div className="flex-1 bg-nx-darker/80 border border-nx-panel-border/40 rounded-2xl px-6 py-4 font-mono text-xs text-nx-cyan truncate">
                      {trackingLink}
                   </div>
                   <button 
                     onClick={copyLink}
                     className={`px-8 border rounded-2xl font-mono text-[10px] tracking-widest transition-all ${copied ? "border-nx-green text-nx-green" : "border-nx-purple/40 text-nx-purple hover:bg-nx-purple/10"}`}
                   >
                     {copied ? "COPIED" : "COPY"}
                   </button>
                </div>
             </div>

             <div className="flex gap-4 pt-4 border-t border-nx-panel-border/20">
                <button 
                  onClick={initSession}
                  disabled={initialized}
                  className={`flex-1 py-4 rounded-2xl font-mono text-[10px] font-black tracking-widest transition-all uppercase ${initialized ? "bg-nx-green/20 text-nx-green border border-nx-green/40" : "bg-nx-purple text-nx-white shadow-glow-purple"}`}
                >
                  {initialized ? "SESSION_READY" : "INITIATE_SESSION"}
                </button>
             </div>
          </div>

          <div className="glass p-10 border border-nx-cyan/20 rounded-[3rem] flex flex-col justify-between">
             <div className="space-y-6">
                <h4 className="font-mono text-[10px] text-nx-cyan tracking-[0.4em] uppercase font-black">Live Intelligence Feed</h4>
                <div className="grid grid-cols-2 gap-8">
                   <div className="space-y-1">
                      <span className="font-mono text-[8px] text-nx-text-dim uppercase tracking-widest opacity-60">Synchronized Logs</span>
                      <p className="font-mono text-2xl text-nx-text-bright font-black">{logs.length}</p>
                   </div>
                   <div className="space-y-1 border-l border-nx-panel-border/40 pl-6">
                      <span className="font-mono text-[8px] text-nx-text-dim uppercase tracking-widest opacity-60">Signal Quality</span>
                      <p className="font-mono text-xs text-nx-green font-black uppercase">Nominal</p>
                   </div>
                </div>
             </div>
             <button 
               onClick={downloadJSON}
               disabled={logs.length === 0}
               className="w-full py-4 border border-nx-cyan/40 text-nx-cyan rounded-2xl font-mono text-[9px] font-black tracking-widest hover:bg-nx-cyan/10 disabled:opacity-20 transition-all uppercase"
             >
               Export Intelligence_JSON (RAW)
             </button>
          </div>
       </div>

       {/* Log Feed */}
       <div className="flex-1 overflow-hidden flex flex-col gap-6">
          <h4 className="font-mono text-[10px] text-nx-text-dim tracking-[0.4em] uppercase font-black px-4">Sector Logs Output</h4>
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-4">
             <AnimatePresence mode="popLayout">
                {logs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center opacity-10 grayscale pointer-events-none">
                     <div className="text-[100px] mb-6">📡</div>
                     <p className="font-mono text-xs tracking-[1em] text-nx-cyan text-center uppercase">Awaiting Target Signal</p>
                  </div>
                ) : (
                  [...logs].reverse().map((log, i) => (
                    <motion.div 
                      key={log.server_time} 
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      className="glass-bright p-8 rounded-[2.5rem] border border-nx-panel-border/30 grid grid-cols-12 gap-8"
                    >
                       <div className="col-span-12 lg:col-span-3 space-y-4">
                          <label className="font-mono text-[9px] text-nx-cyan tracking-[0.4em] uppercase">Geo-Coordinate Lock</label>
                          <div className="space-y-2">
                             <div className="flex justify-between font-mono text-[10px] text-nx-text-bright border-b border-nx-panel-border/10 pb-1">
                                <span>LAT</span>
                                <span className="text-nx-green font-bold">{log.lat?.toFixed(6) || "BLOCKED"}</span>
                             </div>
                             <div className="flex justify-between font-mono text-[10px] text-nx-text-bright border-b border-nx-panel-border/10 pb-1">
                                <span>LNG</span>
                                <span className="text-nx-green font-bold">{log.lng?.toFixed(6) || "BLOCKED"}</span>
                             </div>
                             <div className="flex justify-between font-mono text-[10px] text-nx-text-dim">
                                <span>ACCURACY</span>
                                <span>±{log.accuracy?.toFixed(1) || "?"}M</span>
                             </div>
                          </div>
                          <div className="pt-2">
                             <span className="font-mono text-[8px] text-nx-text-dim uppercase tracking-widest">Server Time: {new Date(log.server_time).toLocaleString()}</span>
                          </div>
                       </div>
                       
                        <div className="col-span-12 lg:col-span-4 space-y-4 border-l border-nx-panel-border/20 pl-8">
                           <label className="font-mono text-[9px] text-nx-purple tracking-[0.4em] uppercase">Device Fingerprint</label>
                           <div className="grid grid-cols-2 gap-y-2 gap-x-6 mb-4">
                              {Object.entries(log.device || {}).map(([k, v]) => (
                                <div key={k} className="space-y-1">
                                   <span className="font-mono text-[7px] text-nx-text-dim uppercase tracking-widest">{k}</span>
                                   <p className="font-mono text-[8px] text-nx-text-bright truncate" title={String(v)}>{String(v)}</p>
                                </div>
                              ))}
                           </div>
                           <div className="border-t border-nx-panel-border/10 pt-4">
                               <div className="flex justify-between font-mono text-[10px] text-nx-text-bright">
                                  <span>ISP</span>
                                  <span className="text-nx-yellow font-bold">{log.isp || "Unknown"}</span>
                               </div>
                           </div>
                           <div className="border-t border-nx-panel-border/10 pt-4">
                               <div className="flex justify-between font-mono text-[10px] text-nx-text-bright">
                                  <span>IP ADDRESS</span>
                                  <span className="text-nx-yellow font-bold">{log.ip}</span>
                               </div>
                           </div>
                        </div>

                       <div className="col-span-12 lg:col-span-5 border-l border-nx-panel-border/20 pl-8 space-y-4">
                          <label className="font-mono text-[9px] text-nx-yellow tracking-[0.4em] uppercase">Surveillance Feed</label>
                          <div className="w-full aspect-video bg-black/50 border border-nx-panel-border/30 rounded-2xl overflow-hidden relative flex items-center justify-center">
                             {log.image ? (
                                <img src={log.image} alt="Target Surveillance" className="object-cover w-full h-full opacity-80" />
                             ) : (
                                <div className="text-nx-text-dim/30 font-mono text-[8px] tracking-widest uppercase flex flex-col items-center gap-2">
                                   <span className="text-xl">📷</span>
                                   NO VISUAL FEED
                                </div>
                             )}
                             <div className="absolute top-2 right-2 flex items-center gap-2 px-2 py-1 bg-black/60 rounded">
                                <div className={`w-1.5 h-1.5 rounded-full ${log.image ? "bg-nx-green animate-pulse" : "bg-nx-text-dim/50"}`} />
                                <span className="font-mono text-[6px] tracking-widest text-nx-white uppercase">{log.image ? "LIVE" : "OFFLINE"}</span>
                             </div>
                          </div>
                       </div>
                    </motion.div>
                  ))
                )}
             </AnimatePresence>
          </div>
       </div>
    </div>
  );
}
