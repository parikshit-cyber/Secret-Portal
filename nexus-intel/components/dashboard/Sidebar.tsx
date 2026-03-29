"use client";

import { motion } from "framer-motion";

type TabId = "phone" | "ip" | "live" | "map" | "audit" | "news";

const tabs: { id: TabId; label: string; icon: string; shortcut: string }[] = [
  { id: "phone", label: "PHONE", icon: "📞", shortcut: "F1" },
  { id: "ip", label: "IP TRACE", icon: "🌐", shortcut: "F2" },
  { id: "live", label: "LIVE FEED", icon: "📡", shortcut: "F3" },
  { id: "map", label: "GEO MAP", icon: "🗺️", shortcut: "F4" },
  { id: "audit", label: "AUDIT", icon: "📋", shortcut: "F5" },
  { id: "news", label: "NEWS", icon: "📰", shortcut: "F6" },
];

interface SidebarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="w-[72px] h-full flex flex-col items-center py-4 bg-[#060c14]/80 border-r border-[rgba(0,240,255,0.08)]">
      {/* Logo */}
      <div className="mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-nx-cyan/30 flex items-center justify-center text-nx-cyan font-display font-black text-sm">
          BB
        </div>
      </div>

      {/* Tabs */}
      <nav className="flex-1 flex flex-col gap-1 w-full px-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative w-full aspect-square rounded-lg flex flex-col items-center justify-center gap-0.5 transition-all duration-200 group
                ${
                  isActive
                    ? "bg-gradient-to-br from-cyan-500/15 to-blue-500/10 border border-nx-cyan/30 text-nx-cyan"
                    : "hover:bg-white/5 text-nx-text-dim border border-transparent hover:text-nx-text"
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="absolute left-0 top-1/4 bottom-1/4 w-[2px] rounded-r bg-nx-cyan shadow-[0_0_8px_rgba(0,240,255,0.6)]"
                />
              )}

              <span className="text-base">{tab.icon}</span>
              <span className="text-[8px] font-mono tracking-wider">{tab.label}</span>
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom status */}
      <div className="mt-auto flex flex-col items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-nx-green animate-pulse" />
        <span className="text-[8px] font-mono text-nx-text-dim/40 tracking-widest">LIVE</span>
      </div>
    </aside>
  );
}
