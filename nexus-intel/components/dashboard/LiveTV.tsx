"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { STREAM_CHANNELS } from "@/config/streams.config";
import { motion, AnimatePresence } from "framer-motion";

export default function LiveTV({ audioEnabled = false }: { audioEnabled?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [activeChannel, setActiveChannel] = useState(STREAM_CHANNELS[0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      containerRef.current.requestFullscreen();
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !audioEnabled;
    }
  }, [audioEnabled]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setLoading(true);
    setError(false);

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        fragLoadingMaxRetry: 3,
        manifestLoadingMaxRetry: 3,
      });
      hls.loadSource(activeChannel.url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setLoading(false);
        video.play().catch(() => {
          // Auto-play might be blocked
          console.log("Autoplay blocked");
        });
      });
      hls.on(Hls.Events.ERROR, () => {
        // Simple error retry logic could go here
        setLoading(false);
        setError(true);
      });
      hlsRef.current = hls;
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native Safari HLS support
      video.src = activeChannel.url;
      video.onloadedmetadata = () => {
        setLoading(false);
        video.play();
      };
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, [activeChannel]);

  return (
    <div className="h-full flex flex-col gap-3 group">
      {/* Feed Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-nx-red animate-pulse" />
          <span className="font-mono text-[10px] tracking-widest text-nx-red">LIVE TV FEED</span>
        </div>
        <span className="font-mono text-[10px] text-nx-text-dim/60">SOURCE: {activeChannel.name}</span>
      </div>

      {/* Video Container */}
      <div ref={containerRef} className="relative aspect-video rounded-xl overflow-hidden glass border-nx-panel-border/60 bg-black">
        <video
          ref={videoRef}
          className="w-full h-full object-cover bg-black/40 shadow-inner"
          playsInline
        />

        {/* Global Controls Overlay */}
        <div className="absolute top-3 right-3 z-10">
          <button 
            onClick={toggleFullscreen}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-black/40 backdrop-blur-md border border-white/10 text-white/40 hover:text-nx-cyan hover:border-nx-cyan transition-all"
            title="FULLSCREEN MODE"
          >
            ⛶
          </button>
        </div>

        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            >
              <div className="loading-bar w-32" />
            </motion.div>
          )}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-nx-red/10 backdrop-blur-md"
            >
              <span className="text-nx-red text-2xl mb-2">⚠</span>
              <span className="font-mono text-[9px] text-nx-text">UPLINK FAILED</span>
              <button
                onClick={() => setActiveChannel({...activeChannel})}
                className="mt-3 px-3 py-1 rounded border border-nx-red/30 text-[9px] font-mono text-nx-red hover:bg-nx-red/10 transition-all"
              >
                RETRY
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scanlines overlay on video */}
        <div className="absolute inset-0 pointer-events-none scanlines opacity-30" />
      </div>

      {/* Channel Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 overflow-y-auto max-h-48 pr-2">
        {STREAM_CHANNELS.map((channel) => (
          <button
            key={channel.name}
            onClick={() => setActiveChannel(channel)}
            className={`px-3 py-2 rounded-lg border font-mono text-[9px] tracking-widest text-left transition-all
              ${activeChannel.name === channel.name
                ? "bg-nx-cyan/10 border-nx-cyan/40 text-nx-cyan glow-cyan"
                : "bg-nx-darker/60 border-nx-panel-border hover:border-nx-cyan/20 text-nx-text-dim hover:text-nx-text"}`}
          >
            {channel.name}
          </button>
        ))}
      </div>
      
      {/* Decorative */}
      <div className="mt-auto pt-2 border-t border-nx-panel-border/20 flex justify-between items-center opacity-40 pointer-events-none">
        <div className="flex gap-4">
          <span className="font-mono text-[8px] tracking-wider uppercase">DECRYPT: AES-256</span>
          <span className="font-mono text-[8px] tracking-wider uppercase">SAT: L-BAND 12.2GHZ</span>
        </div>
        <div className="w-1.5 h-1.5 rounded-full bg-nx-green" />
      </div>
    </div>
  );
}
