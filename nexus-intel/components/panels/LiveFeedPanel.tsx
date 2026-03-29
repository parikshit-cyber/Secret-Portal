"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { STREAMS } from "@/lib/streamsConfig";

type FeedSource = keyof typeof STREAMS;

interface FeedEntry {
  id: string;
  time: string;
  source: string;
  type: "INFO" | "ALERT" | "CRITICAL" | "DATA";
  message: string;
}

const typeColors: Record<FeedEntry["type"], string> = {
  INFO: "text-nx-cyan",
  ALERT: "text-nx-orange",
  CRITICAL: "text-nx-red",
  DATA: "text-nx-green",
};

const sampleMessages: { type: FeedEntry["type"]; message: string }[] = [
  { type: "INFO", message: "Encrypted channel established — TLS 1.3 handshake complete" },
  { type: "DATA", message: "Incoming data packet intercepted — 2.4 KB payload" },
  { type: "ALERT", message: "Anomalous traffic pattern detected on node γ-7" },
  { type: "INFO", message: "DNS resolution completed for target domain cluster" },
  { type: "CRITICAL", message: "Firewall breach attempt detected — source quarantined" },
  { type: "DATA", message: "Metadata extraction complete — 47 fields parsed" },
  { type: "INFO", message: "Satellite uplink synchronized — latency 23ms" },
  { type: "ALERT", message: "Unusual geolocation shift detected for tracked entity" },
  { type: "DATA", message: "Signal intelligence stream buffered — awaiting analysis" },
  { type: "INFO", message: "Heartbeat received from all monitoring nodes" },
  { type: "CRITICAL", message: "Unauthorized access attempt — credential replay detected" },
  { type: "DATA", message: "Cross-reference complete — 3 matching records found" },
];

export default function LiveFeedPanel() {
  const [entries, setEntries] = useState<FeedEntry[]>([]);
  const [paused, setPaused] = useState(false);
  const [activeSource, setActiveSource] = useState<FeedSource | "ALL">("ALL");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      const sample = sampleMessages[Math.floor(Math.random() * sampleMessages.length)];
      const sources = Object.keys(STREAMS) as FeedSource[];
      const source = sources[Math.floor(Math.random() * sources.length)];

      const entry: FeedEntry = {
        id: crypto.randomUUID(),
        time: new Date().toLocaleTimeString("en-GB", { hour12: false }),
        source: source as string,
        type: sample.type,
        message: sample.message,
      };

      setEntries((prev) => [...prev.slice(-100), entry]);
    }, 1500 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, [paused]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current && !paused) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, paused]);

  const filtered = activeSource === "ALL"
    ? entries
    : entries.filter((e) => e.source === activeSource);

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Controls */}
      <div className="glass p-3 flex items-center justify-between">
        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveSource("ALL")}
            className={`px-3 py-1 rounded text-[10px] font-mono tracking-wider transition-all
              ${activeSource === "ALL" ? "bg-nx-cyan/20 text-nx-cyan border border-nx-cyan/30" : "text-nx-text-dim hover:text-nx-text"}`}
          >
            ALL
          </button>
          {(Object.keys(STREAMS) as FeedSource[]).map((src) => (
            <button
              key={src as string}
              onClick={() => setActiveSource(src)}
              className={`px-3 py-1 rounded text-[10px] font-mono tracking-wider transition-all whitespace-nowrap
                ${activeSource === src ? "bg-nx-cyan/20 text-nx-cyan border border-nx-cyan/30" : "text-nx-text-dim hover:text-nx-text"}`}
            >
              {src as string}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 ml-4">
          <motion.button
            onClick={() => setPaused(!paused)}
            className={`px-3 py-1 rounded text-[10px] font-mono tracking-wider border transition-all
              ${paused ? "border-nx-green/40 text-nx-green" : "border-nx-orange/40 text-nx-orange"}`}
            whileTap={{ scale: 0.95 }}
          >
            {paused ? "▶ RESUME" : "⏸ PAUSE"}
          </motion.button>
          <button
            onClick={() => setEntries([])}
            className="px-3 py-1 rounded text-[10px] font-mono tracking-wider text-nx-red/60 hover:text-nx-red transition-all"
          >
            CLEAR
          </button>
        </div>
      </div>

      {/* Feed */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-auto glass p-3 font-mono text-xs space-y-0.5"
      >
        {filtered.length === 0 && (
          <div className="text-center text-nx-text-dim py-8">
            {paused ? "FEED PAUSED" : "WAITING FOR DATA..."}
          </div>
        )}
        {filtered.map((entry) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3 py-1 border-b border-nx-panel-border/30 last:border-0"
          >
            <span className="text-nx-text-dim/50 shrink-0">{entry.time}</span>
            <span className={`shrink-0 w-[68px] text-right ${typeColors[entry.type]}`}>
              [{entry.type}]
            </span>
            <span className="text-nx-cyan/60 shrink-0 w-[80px] truncate">
              {entry.source}
            </span>
            <span className="text-nx-text/80">{entry.message}</span>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 font-mono text-[10px] tracking-wider text-nx-text-dim/50">
        <span>ENTRIES: {entries.length}</span>
        <span>•</span>
        <span>FILTERED: {filtered.length}</span>
        <span>•</span>
        <span>{paused ? "⏸ PAUSED" : "▶ STREAMING"}</span>
      </div>
    </div>
  );
}
