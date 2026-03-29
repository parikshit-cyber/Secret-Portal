"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type NavTab = "intelligence" | "search" | "social" | "hack" | "others";

interface Props {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  intelSubTab: string;
  onIntelSubTabChange: (tab: string) => void;
  searchSubTab: string;
  onSearchSubTabChange: (tab: string) => void;
  hackSubTab: string;
  onHackSubTabChange: (tab: string) => void;
  onLogout: () => void;
}

const intelSubItems = [
  { id: "global", label: "NEURAL NETWORK", icon: "🧠" },
  { id: "mission", label: "SYNAPSE PANEL", icon: "🧬" },
  { id: "news", label: "DATA STREAM", icon: "🌊" },
] as const;

const searchSubItems = [
  { id: "phone", label: "PHONE", icon: "📞" },
  { id: "email", label: "EMAIL", icon: "📧" },
  { id: "photo", label: "PHOTO", icon: "🖼️" },
  { id: "car", label: "CAR", icon: "🚗" },
  { id: "aadhar", label: "AADHAR", icon: "🆔" },
] as const;

const hackSubItems = [
  { id: "ip", label: "IP TRACE", icon: "🌐" },
  { id: "tracker", label: "LIVE TRACKER", icon: "🛰️" },
] as const;

export default function DashHeader({ 
  activeTab, 
  onTabChange, 
  intelSubTab, 
  onIntelSubTabChange,
  searchSubTab,
  onSearchSubTabChange,
  hackSubTab,
  onHackSubTabChange,
  onLogout 
}: Props) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-GB", { hour12: false }));
      setDate(now.toLocaleDateString("en-GB", { 
        day: "2-digit", month: "short", year: "numeric" 
      }).toUpperCase());
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: "intelligence", label: "NEURAL CORE", icon: "👁️‍🗨️" },
    { id: "search", label: "BIOMETRIC SEARCH", icon: "🧬" },
    { id: "social", label: "SYNAPSE TRACE", icon: "🕸️" },
    { id: "hack", label: "CYBER TOOLS", icon: "⚔️" },
    { id: "others", label: "AUXILIARY", icon: "🛡️" },
  ] as const;

  return (
    <header className="shrink-0 flex flex-col border-b border-nx-panel-border/40 bg-nx-darker/60 backdrop-blur-xl z-50">
      {/* Top Main Row */}
      <div className="h-16 flex items-center justify-between px-8">
        {/* Brand */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <h1 className="font-display text-xl tracking-widest text-nx-cyan pulse-breath">
              NEURAL CONSOLE
            </h1>
            <p className="text-[10px] font-mono tracking-widest text-nx-text-dim mt-0.5">
              BIOMETRIC COMMAND LINK
            </p>
          </div>
          <div className="w-[1px] h-8 bg-nx-panel-border/60 mx-2" />
        </div>

        {/* Nav */}
        <nav className="flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`relative py-5 px-2 flex items-center gap-2 group transition-all
                  ${isActive ? "text-nx-cyan glow-cyan" : "text-nx-text-dim hover:text-nx-text"}`}
              >
                <span className="text-sm opacity-60 group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="font-mono text-xs font-bold tracking-[0.2em]">
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="header-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-nx-cyan shadow-[0_0_10px_rgba(0,240,255,0.6)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Stats & Tools */}
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-end gap-0.5">
            <span className="font-mono text-xs tracking-widest text-nx-cyan text-glow-cyan uppercase">
              {time}
            </span>
            <span className="font-mono text-[9px] tracking-widest text-nx-text-dim">
              {date}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end gap-1">
              <div className="flex items-center gap-2">
                <span className="text-[8px] font-mono text-nx-green tracking-widest">ENCRYPTED</span>
                <div className="w-1.5 h-1.5 rounded-full bg-nx-green animate-pulse" />
              </div>
              <span className="text-[8px] font-mono text-nx-text-dim/40 tracking-widest">AES-256 GCM</span>
            </div>

            <button
              onClick={onLogout}
              className="w-10 h-10 rounded-lg border border-nx-red/20 bg-nx-red/5 hover:bg-nx-red/10 text-nx-red flex items-center justify-center transition-all liquid-metal-hover"
              title="SEVER CONNECTION"
            >
              ⏻
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Nav for Intelligence */}
      <AnimatePresence>
        {activeTab === "intelligence" && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 40, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-nx-panel-border/20 bg-nx-black/40"
          >
            <div className="h-full flex items-center justify-center gap-8 px-8">
              {intelSubItems.map((item) => {
                const isSubActive = intelSubTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onIntelSubTabChange(item.id)}
                    className={`flex items-center gap-2 px-3 py-1 rounded-md transition-all
                      ${isSubActive 
                        ? "bg-nx-cyan/10 text-nx-cyan border border-nx-cyan/20" 
                        : "text-nx-text-dim hover:text-nx-text border border-transparent"}`}
                  >
                    <span className="text-xs">{item.icon}</span>
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em]">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sub-Nav for Search Hub */}
      <AnimatePresence>
        {activeTab === "search" && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 40, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-nx-panel-border/20 bg-nx-black/40"
          >
            <div className="h-full flex items-center justify-center gap-8 px-8">
              {searchSubItems.map((item) => {
                const isSubActive = searchSubTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSearchSubTabChange(item.id)}
                    className={`flex items-center gap-2 px-3 py-1 rounded-md transition-all
                      ${isSubActive 
                        ? "bg-nx-cyan/10 text-nx-cyan border border-nx-cyan/20" 
                        : "text-nx-text-dim hover:text-nx-text border border-transparent"}`}
                  >
                    <span className="text-xs">{item.icon}</span>
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em]">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sub-Nav for Hack Tools */}
      <AnimatePresence>
        {activeTab === "hack" && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 40, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-nx-panel-border/20 bg-nx-black/40"
          >
            <div className="h-full flex items-center justify-center gap-8 px-8">
              {hackSubItems.map((item) => {
                const isSubActive = hackSubTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onHackSubTabChange(item.id)}
                    className={`flex items-center gap-2 px-3 py-1 rounded-md transition-all
                      ${isSubActive 
                        ? "bg-nx-purple/10 text-nx-purple border border-nx-purple/20" 
                        : "text-nx-text-dim hover:text-nx-text border border-transparent"}`}
                  >
                    <span className="text-xs">{item.icon}</span>
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em]">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
