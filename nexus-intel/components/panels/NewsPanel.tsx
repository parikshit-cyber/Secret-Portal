"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NewsItem {
  id: string;
  title: string;
  source: string;
  category: string;
  time: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  summary: string;
}

const severityColors: Record<string, string> = {
  LOW: "text-nx-text-dim border-nx-text-dim/20",
  MEDIUM: "text-nx-cyan border-nx-cyan/20",
  HIGH: "text-nx-orange border-nx-orange/20",
  CRITICAL: "text-nx-red border-nx-red/20",
};

const newsData: NewsItem[] = [
  { id: "1", title: "CRITICAL INFRASTRUCTURE ALERT: Power Grid Anomaly Detected", source: "CERT-INT", category: "INFRA", time: "14:32", severity: "CRITICAL", summary: "Unusual power fluctuations detected across multiple regional substations. Investigation underway." },
  { id: "2", title: "SIGINT: Encrypted Communications Surge in Target Region", source: "NSA-FEED", category: "SIGNALS", time: "13:18", severity: "HIGH", summary: "267% increase in encrypted traffic observed via satellite monitoring." },
  { id: "3", title: "CYBERSEC: New Zero-Day Exploit Disclosed", source: "CVE-DB", category: "CYBER", time: "12:45", severity: "HIGH", summary: "Remote code execution vulnerability found in widespread enterprise software." },
  { id: "4", title: "GEOINT: Satellite Imagery Shows Facility Expansion", source: "NRO-BUL", category: "GEOINT", time: "11:20", severity: "MEDIUM", summary: "High-resolution imagery reveals new construction activity at monitored sites." },
  { id: "5", title: "HUMINT: Asset Reports Shift in Regional Operations", source: "FIELD-01", category: "HUMINT", time: "10:55", severity: "MEDIUM", summary: "Field reports indicate change in operational patterns." },
  { id: "6", title: "OSINT: Social Media Analysis Complete", source: "OSINT-LAB", category: "OSINT", time: "09:30", severity: "LOW", summary: "Automated sentiment analysis covering 2.3M posts completed." },
  { id: "7", title: "TECHINT: Radar Signature Database Updated", source: "DIA-TECH", category: "TECHINT", time: "08:15", severity: "LOW", summary: "478 new radar signatures added to the recognition database." },
];

export default function NewsPanel() {
  const [items, setItems] = useState(newsData);
  const [filter, setFilter] = useState<string>("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = ["ALL", ...new Set(newsData.map((n) => n.category))];

  const filtered = filter === "ALL" ? items : items.filter((n) => n.category === filter);

  // Simulate occasional new item
  useEffect(() => {
    const timer = setTimeout(() => {
      const newItem: NewsItem = {
        id: crypto.randomUUID(),
        title: "FLASH: Updated Threat Assessment Published",
        source: "CTI-HUB",
        category: "CYBER",
        time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }),
        severity: "HIGH",
        summary: "New threat assessment incorporates latest intelligence from multiple sources.",
      };
      setItems((prev) => [newItem, ...prev]);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Ticker */}
      <div className="glass px-4 py-2 overflow-hidden">
        <div className="ticker-scroll">
          {[...newsData, ...newsData].map((item, idx) => (
            <span key={idx} className="whitespace-nowrap text-[10px] font-mono tracking-wider mr-8">
              <span className={severityColors[item.severity].split(" ")[0]}>●</span>
              <span className="text-nx-text-dim ml-2">{item.title}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1 rounded text-[10px] font-mono tracking-wider transition-all shrink-0
              ${filter === cat ? "bg-nx-cyan/20 text-nx-cyan border border-nx-cyan/30" : "text-nx-text-dim hover:text-nx-text"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News List */}
      <div className="flex-1 overflow-auto space-y-2">
        <AnimatePresence>
          {filtered.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
              className={`glass p-4 cursor-pointer transition-all hover:border-nx-cyan/20 ${
                expandedId === item.id ? "border-nx-cyan/30" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[9px] font-mono tracking-wider px-2 py-0.5 rounded border ${severityColors[item.severity]}`}>
                      {item.severity}
                    </span>
                    <span className="text-[9px] font-mono tracking-wider text-nx-text-dim">{item.category}</span>
                    <span className="text-[9px] font-mono text-nx-text-dim/40">{item.source}</span>
                  </div>
                  <h3 className="font-mono text-sm text-nx-text">{item.title}</h3>
                </div>
                <span className="text-[10px] font-mono text-nx-text-dim shrink-0">{item.time}</span>
              </div>

              {expandedId === item.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 pt-3 border-t border-nx-panel-border/50"
                >
                  <p className="font-mono text-xs text-nx-text-dim leading-relaxed">{item.summary}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
