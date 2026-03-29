"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { motion, AnimatePresence } from "framer-motion";

const GRID_CHANNELS = [
  { name: "AAJ TAK", url: "https://aajtakhdlive-amd.akamaized.net/hls/live/2014415/aajtakhd/aajtakhdlive/playlist.m3u8", sector: "IN-HINDI-1" },
  { name: "REPUBLIC BHARAT", url: "https://republic.pc.cdn.bitgravity.com/live/bharat_hls/master.m3u8", sector: "IN-HINDI-2" },
  { name: "ABP NEWS", url: "https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/abpnews-livetv/master.m3u8", sector: "IN-HINDI-3" },
  { name: "INDIA TODAY", url: "https://indiatodaylive-lh.akamaihd.net/i/indiatodaylive_1@523077/index_1_av-p.m3u8", sector: "IN-GLOBAL" },
  { name: "AL JAZEERA", url: "https://live-hls-web-aje.getaj.net/AJE/01.m3u8", sector: "GLOBAL-1" },
  { name: "ABC NEWS", url: "https://content.uplynk.com/channel/3324f2467c414329b3b0cc5cd987b6be.m3u8", sector: "US-EAST" },
  { name: "NBC NOW", url: "https://d1bl6tskrpq9ze.cloudfront.net/hls/master.m3u8?ads.xumo_channelId=99984003", sector: "US-WEST" },
  { name: "FRANCE 24", url: "https://stream.france24.com/live/hls/f24-eng-hls-web/live/master.m3u8", sector: "EU-WEST" },
  { name: "EURONEWS", url: "https://euronews.alteox.app/hls/en_stream.m3u8", sector: "EU-CENTRAL" },
  { name: "DW ENGLISH", url: "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8", sector: "EU-NORTH" },
];

function MiniPlayer({ 
  channel, 
  index, 
  globalAudio, 
  isLarge = false,
  setFocusedIdx 
}: { 
  channel: typeof GRID_CHANNELS[0], 
  index: number, 
  globalAudio: boolean,
  isLarge?: boolean,
  setFocusedIdx?: (idx: number | null) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      containerRef.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !globalAudio || isMuted;
    }
  }, [globalAudio, isMuted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls({ enableWorker: true });
      hls.loadSource(channel.url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setLoading(false);
        video.play().catch(() => {});
      });
      hls.on(Hls.Events.ERROR, () => {
        setLoading(false);
        setError(true);
      });
      hlsRef.current = hls;
    }

    return () => {
      if (hlsRef.current) hlsRef.current.destroy();
    };
  }, [channel]);

  return (
    <div ref={containerRef} className={`relative aspect-video glass-bright border border-nx-panel-border/30 rounded-lg overflow-hidden group bg-black transition-all ${isLarge ? 'shadow-[0_0_50px_rgba(0,240,255,0.15)] ring-1 ring-nx-cyan/30' : ''}`}>
      <video ref={videoRef} className={`w-full h-full object-cover group-hover:grayscale-0 transition-all opacity-80 group-hover:opacity-100 ${isLarge ? 'grayscale-0' : 'grayscale-[0.4]'}`} playsInline />
      
      {/* Tactical Overlays (Top Right) */}
      <div className="absolute top-2 right-2 z-10 flex gap-2">
        <button 
          onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }}
          className={`p-1.5 rounded-md backdrop-blur-md border transition-all
            ${isMuted ? "bg-black/40 border-white/10 text-white/40" : "bg-nx-cyan/20 border-nx-cyan text-nx-cyan glow-cyan"}
            ${isLarge ? "text-sm p-2" : "text-[10px]"}`}
          title={isMuted ? "RESTORE AUDIO" : "MUTE SIGNAL"}
        >
          {isMuted ? "🔇" : "🔊"}
        </button>
        {setFocusedIdx && (
          <button 
            onClick={(e) => { e.stopPropagation(); setFocusedIdx(isLarge ? null : index); }}
            className={`p-1.5 rounded-md backdrop-blur-md border transition-all
              ${isLarge ? "bg-nx-cyan/20 border-nx-cyan text-nx-cyan text-sm p-2" : "bg-black/40 border-white/10 text-white/40 hover:text-nx-cyan hover:border-nx-cyan text-[10px]"}`}
            title={isLarge ? "EXIT FOCUS" : "FOCUS SIGNAL"}
          >
            {isLarge ? "🔳" : "🔲"}
          </button>
        )}
        <button 
          onClick={toggleFullscreen}
          className={`p-1.5 rounded-md bg-black/40 backdrop-blur-md border border-white/10 text-white/40 hover:text-nx-cyan hover:border-nx-cyan transition-all
            ${isLarge ? "text-sm p-2" : "text-[10px]"}`}
          title="EXPAND SIGNAL"
        >
          ⛶
        </button>
      </div>

      {/* HUD Overlays */}
      <div className={`absolute top-2 left-2 flex items-center gap-2 ${isLarge ? 'scale-125 origin-top-left ml-2 mt-2' : ''}`}>
        <div className="w-1 h-1 rounded-full bg-nx-red animate-pulse" />
        <span className="font-mono text-[8px] text-nx-red tracking-widest">LIVE</span>
        <span className="font-mono text-[8px] text-nx-text-dim/60 ml-2 uppercase">CH-{String(index+1).padStart(2, '0')} // SECTOR-MONITOR</span>
      </div>
      
      <div className={`absolute bottom-2 left-2 flex flex-col gap-0.5 ${isLarge ? 'scale-150 origin-bottom-left ml-4 mb-4' : ''}`}>
        <span className="font-mono text-[10px] font-bold text-nx-text tracking-tighter shadow-black drop-shadow-md">{channel.name}</span>
        <span className="font-mono text-[7px] text-nx-cyan/60 tracking-[0.2em]">{channel.sector}</span>
      </div>

      {isLarge && (
        <div className="absolute bottom-4 right-4 font-mono text-[8px] text-nx-cyan/40 text-right uppercase pointer-events-none hidden md:block">
           <p>FREQ: 12.2 GHZ</p>
           <p>BITRATE: 8.5 MBPS</p>
           <p>ENC: AES-256 GCM</p>
        </div>
      )}

      <div className={`absolute inset-0 scanlines opacity-10 pointer-events-none ${isLarge ? 'opacity-20' : ''}`} />
      
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-8 h-[1px] bg-nx-cyan animate-pulse" />
        </div>
      )}
      
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-nx-red/10">
          <span className="font-mono text-[8px] text-nx-red">OFFLINE</span>
        </div>
      )}
    </div>
  );
}

export default function MultiFeedPanel({ audioEnabled, setAudioEnabled }: { audioEnabled: boolean, setAudioEnabled: (v: boolean) => void }) {
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Control Bar */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-4">
          <h2 className="font-display text-2xl tracking-[0.4em] text-nx-cyan text-glow-cyan">WORLD PANEL</h2>
          <div className="flex items-center gap-2 px-3 py-1 glass rounded-full border-nx-cyan/20">
            <div className={`w-2 h-2 rounded-full ${audioEnabled ? 'bg-nx-cyan animate-pulse' : 'bg-nx-text-dim'}`} />
            <span className="font-mono text-[10px] text-nx-cyan/80 tracking-widest uppercase">
               Mode: {focusedIdx !== null ? 'Sector Focus' : 'Global Grid'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
           {focusedIdx !== null && (
             <button 
               onClick={() => setFocusedIdx(null)}
               className="px-4 py-2 glass border border-nx-cyan text-nx-cyan font-mono text-[10px] glow-cyan animate-pulse"
             >
               RESTORE GRID
             </button>
           )}
           <button 
             onClick={() => setAudioEnabled(!audioEnabled)}
             className={`px-4 py-2 glass border font-mono text-[10px] transition-all
               ${audioEnabled ? "bg-nx-cyan/10 border-nx-cyan text-nx-cyan glow-cyan" : "bg-black/40 border-nx-panel-border text-nx-text-dim"}`}
           >
             {audioEnabled ? "🔈 MASTER MUTE" : "🔊 MASTER UNMUTE"}
           </button>
           <button 
             onClick={() => window.location.reload()}
             className="px-4 py-2 glass hover:bg-nx-cyan/10 border border-nx-panel-border text-nx-text-dim font-mono text-[10px] transition-all"
           >
             REFRESH ALL
           </button>
        </div>
      </div>

      {/* Dynamic Content */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {focusedIdx !== null ? (
          <div className="h-full flex gap-6 overflow-hidden">
             {/* Big Focused Player */}
             <div className="flex-1 h-full min-h-0">
                <div className="h-full glass-bright rounded-2xl overflow-hidden border border-nx-cyan/40 p-1 relative bg-black/40 shadow-2xl">
                   <MiniPlayer 
                     channel={GRID_CHANNELS[focusedIdx]} 
                     index={focusedIdx} 
                     globalAudio={audioEnabled} 
                     isLarge={true}
                   />
                </div>
             </div>
             
             {/* Sidebar of other feeds */}
             <div className="w-[380px] h-full flex flex-col gap-3 overflow-y-auto pr-3 scroll-sm">
                <div className="flex items-center justify-between px-1 mb-1">
                   <span className="font-mono text-[9px] text-nx-text-dim/60 tracking-widest uppercase">Peripheral Sectors</span>
                   <span className="font-mono text-[8px] text-nx-cyan/40 px-2 border border-nx-cyan/20 rounded">Grid Mode: Active</span>
                </div>
                {GRID_CHANNELS.map((channel, idx) => idx !== focusedIdx && (
                  <div key={channel.url} className="shrink-0 cursor-pointer transform hover:scale-[1.02] transition-transform duration-200" onClick={() => setFocusedIdx(idx)}>
                    <MiniPlayer 
                      channel={channel} 
                      index={idx} 
                      globalAudio={audioEnabled} 
                      setFocusedIdx={setFocusedIdx}
                    />
                  </div>
                ))}
             </div>
          </div>
        ) : (
          /* Grid Wall */
          <div className="h-full overflow-y-auto pr-4 scroll-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 h-fit pb-12">
              {GRID_CHANNELS.map((channel, idx) => (
                <div key={channel.url} className="cursor-pointer group" onClick={(e) => {
                  if ((e.target as HTMLElement).tagName !== 'BUTTON') {
                    setFocusedIdx(idx);
                  }
                }}>
                  <MiniPlayer channel={channel} index={idx} globalAudio={audioEnabled} setFocusedIdx={setFocusedIdx} />
                </div>
              ))}

              {/* Technical Indicator to fill grid */}
              <div className="aspect-video glass border border-nx-cyan/10 rounded-lg flex flex-col items-center justify-center p-6 opacity-30 group">
                 <div className="w-12 h-12 rounded-full border-2 border-dashed border-nx-cyan/20 animate-spin-slow flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-nx-cyan/40" />
                 </div>
                 <span className="mt-4 font-mono text-[8px] tracking-[0.3em] text-nx-cyan">SCANNING SEC-4</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Meta (Minimalized to avoid cutting) */}
      <div className="shrink-0 h-6 flex items-center justify-between px-4 opacity-30 font-mono text-[8px] border-t border-nx-panel-border/20 mt-auto">
        <div className="flex gap-10">
           <span className="flex items-center gap-2 font-bold"><div className="w-1 h-1 bg-nx-cyan" /> UPLINK: BRAVO-1 ACTIVE</span>
           <span>LATENCY: 42MS [DIRECT]</span>
           <span>DECRYPT: AES-256 GCM</span>
        </div>
        <div className="flex gap-6">
           <span>LOC: 28.61N 77.20E</span>
           <span>MISSION ELAPSED: 04:22:12</span>
        </div>
      </div>
    </div>
  );
}
