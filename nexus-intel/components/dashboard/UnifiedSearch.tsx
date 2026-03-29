"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type SearchType = "phone" | "email" | "photo" | "car" | "aadhar";

interface ToolDef {
  id: SearchType;
  label: string;
  icon: string;
  placeholder: string;
}

const tools: ToolDef[] = [
  { id: "phone", label: "PHONE", icon: "📞", placeholder: "Enter number..." },
  { id: "email", label: "EMAIL", icon: "📧", placeholder: "Enter email address..." },
  { id: "photo", label: "PHOTO", icon: "🖼️", placeholder: "Enter image URL..." },
  { id: "car", label: "CAR", icon: "🚗", placeholder: "Enter vehicle number..." },
  { id: "aadhar", label: "AADHAR", icon: "🆔", placeholder: "Enter 12-digit number..." },
];

interface Props {
  activeType?: SearchType;
}

export default function UnifiedSearch({ activeType }: Props) {
  const [activeTool, setActiveTool] = useState<SearchType>(activeType || "phone");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  // Sync with prop if it changes
  useEffect(() => {
    if (activeType) setActiveTool(activeType);
  }, [activeType]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setStatus("INITIATING SCAN...");

    // Simulated scanning logic
    setTimeout(() => setStatus("CROSS-REFERENCING DATABASE..."), 800);
    setTimeout(() => {
      setLoading(false);
      setStatus("MATCH FOUND: [ REDACTED ]");
      setQuery("");
    }, 2500);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Tool Selector - Hidden if activeType is provided externally */}
      {!activeType && (
        <div className="flex gap-2 p-1 glass-bright rounded-xl overflow-x-auto no-scrollbar">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => {
                setActiveTool(tool.id);
                setStatus("");
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-[9px] tracking-widest transition-all
                ${activeTool === tool.id 
                  ? "bg-nx-cyan/20 border border-nx-cyan/40 text-nx-cyan glow-cyan" 
                  : "text-nx-text-dim hover:text-nx-text border border-transparent"}`}
            >
              <span>{tool.icon}</span>
              <span>{tool.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Search Input */}
      <form onSubmit={handleSearch} className="relative group">
        <div className="glass p-1 rounded-xl border border-nx-panel-border transition-all focus-within:border-nx-cyan/40 focus-within:shadow-[0_0_30px_rgba(0,240,255,0.1)]">
          <div className="flex items-center gap-3 px-4 py-3">
            <span className="text-nx-cyan font-mono text-xs opacity-60">▶</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={loading}
              placeholder={tools.find(t => t.id === activeTool)?.placeholder}
              className="flex-1 bg-transparent outline-none font-mono text-sm tracking-wider text-nx-text placeholder:text-nx-text-dim/30 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="px-4 py-1.5 rounded-lg font-mono text-[9px] tracking-widest bg-nx-cyan/10 border border-nx-cyan/20 text-nx-cyan hover:bg-nx-cyan/20 transition-all disabled:opacity-30"
            >
              {loading ? "SCANNING" : "SCAN"}
            </button>
          </div>
        </div>
      </form>

      {/* Status */}
      <AnimatePresence mode="wait">
        {status && (
          <motion.div
            key={status}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className={`text-center font-mono text-[9px] tracking-[0.4em] ${loading ? "text-nx-cyan animate-pulse" : "text-nx-green text-glow-green"}`}
          >
            {status}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
