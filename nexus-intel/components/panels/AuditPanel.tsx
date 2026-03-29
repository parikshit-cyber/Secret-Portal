"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  query: string;
  result_count: number;
  ip: string;
}

const actionColors: Record<string, string> = {
  AUTH_SUCCESS: "text-nx-green",
  PHONE_LOOKUP: "text-nx-cyan",
  IP_TRACE: "text-nx-purple",
};

export default function AuditPanel() {
  const [entries, setEntries] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAudit();
    const interval = setInterval(fetchAudit, 30000); // Auto refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const fetchAudit = async () => {
    setLoading(true);
    try {
      const resp = await fetch("/api/audit", { credentials: "include" });
      const data = await resp.json();
      setEntries(Array.isArray(data) ? data.reverse().slice(0, 50) : []);
    } catch {
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-[1] font-mono text-[10px] bg-black/40 relative overflow-hidden">
      {/* Abstract Biometric Pulse Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 flex items-center justify-center mix-blend-screen data-dust">
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="w-full h-full text-nx-cyan">
          <polyline 
             points="0,10 5,10 8,15 10,5 12,20 15,10 50,10 52,15 55,2 58,18 60,10 100,10" 
             fill="none" 
             stroke="currentColor" 
             strokeWidth="0.5"
             className="pulse-breath"
          />
        </svg>
      </div>
      <div className="flex-1 overflow-auto px-4 py-2 scroll-sm relative z-10 w-full">
        {entries.length === 0 && !loading && (
          <div className="text-center text-nx-text-dim py-8 tracking-widest opacity-40">
            [ NO AUDIT ENTRIES RECORDED ]
          </div>
        )}

        <div className="space-y-1">
          {entries.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="flex items-center gap-6 py-1.5 border-b border-nx-panel-border/20 last:border-0 group hover:bg-nx-cyan/10 transition-colors liquid-metal-hover px-2"
            >
              <span className="text-nx-text-dim/60 shrink-0 tabular-nums">
                {new Date(entry.timestamp).toLocaleTimeString("en-GB", { hour12: false })}
              </span>
              <span className={`shrink-0 w-24 font-bold uppercase tracking-widest ${actionColors[entry.action] || "text-nx-text"}`}>
                {entry.action}
              </span>
              <span className="text-nx-text/70 flex-1 truncate font-medium">TYPE: {entry.query}</span>
              <span className="text-nx-text-dim/40 shrink-0 w-24 text-right tabular-nums">IP: {entry.ip}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-nx-cyan/20 group-hover:bg-nx-cyan transition-all pulse-breath" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
