"use client";

import { useState, useEffect } from "react";

type TabId = "phone" | "ip" | "live" | "map" | "audit" | "news";

const tabLabels: Record<TabId, string> = {
  phone: "PHONE INTELLIGENCE",
  ip: "IP GEOLOCATION TRACE",
  live: "LIVE STREAM FEEDS",
  map: "GEOSPATIAL ANALYSIS",
  audit: "AUDIT TRAIL LOG",
  news: "NEWS INTELLIGENCE",
};

export default function TopBar({ activeTab }: { activeTab: TabId }) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-GB", { hour12: false }));
      setDate(now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase());
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-12 flex items-center justify-between px-5 border-b border-[rgba(0,240,255,0.08)] bg-[#060c14]/60">
      {/* Left: Tab label */}
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-nx-cyan animate-pulse" />
        <h1 className="font-display text-sm tracking-[0.2em] text-nx-cyan">
          {tabLabels[activeTab]}
        </h1>
      </div>

      {/* Right: Clock */}
      <div className="flex items-center gap-4 font-mono text-xs tracking-wider text-nx-text-dim">
        <span>{date}</span>
        <span className="text-nx-cyan">{time}</span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-nx-green" />
          <span className="text-nx-green text-[10px]">SECURE</span>
        </div>
      </div>
    </header>
  );
}
