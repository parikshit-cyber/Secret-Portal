/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  author: string;
  image: string;
  language: string;
  category: string[];
  published: string;
}

export default function NewsHubPanel({ audioEnabled, setAudioEnabled }: { audioEnabled: boolean, setAudioEnabled: (v: boolean) => void }) {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      try {
        const catQuery = category !== "all" ? `&category=${category}` : "";
        const res = await fetch(`https://api.currentsapi.services/v1/latest-news?language=en${catQuery}&apiKey=mDGj-bWSoU3ZDyAt_1nkwsTaJVBm_PHnGc84H_Kcl7fHBgrD`);
        if (!res.ok) throw new Error("Failed to fetch intelligence feed");
        const data = await res.json();
        setNews(data.news.filter((a: NewsArticle) => a.title && a.image && a.image !== "None"));
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category]);

  const categories = ["all", "business", "technology", "politics", "world", "regional", "finance", "science"];

  return (
    <div className="h-full flex flex-col gap-6 p-2 relative">
      {/* Header Control */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="font-display text-2xl tracking-[0.4em] text-nx-cyan text-glow-cyan uppercase">
            Global Intel Feed
          </h2>
          <div className="flex items-center gap-2 px-3 py-1 glass rounded-full border-nx-cyan/20">
            <div className={`w-2 h-2 rounded-full ${loading ? 'bg-nx-yellow animate-pulse' : 'bg-nx-green shadow-glow-green'}`} />
            <span className="font-mono text-[10px] text-nx-cyan/80 tracking-widest uppercase">
               SYNC STATUS: {loading ? "DOWNLOADING_STREAM..." : "UP-TO-DATE"}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-[10px] font-mono tracking-widest uppercase transition-all rounded-xl ${
                category === cat 
                  ? "bg-nx-cyan border border-nx-cyan text-void-bg shadow-[0_0_15px_rgba(0,240,255,0.4)] font-bold" 
                  : "glass text-nx-text-dim hover:text-nx-cyan hover:border-nx-cyan/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid Area */}
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar relative pr-2">
        {error ? (
          <div className="h-full flex items-center justify-center font-mono text-nx-red text-sm tracking-widest">
             [ERROR] {error.toUpperCase()}
          </div>
        ) : loading && news.length === 0 ? (
          <div className="h-full flex items-center justify-center gap-4">
             <div className="w-12 h-12 border-2 border-nx-cyan/30 border-t-nx-cyan rounded-full animate-spin" />
             <div className="font-mono tracking-[0.3em] text-nx-cyan uppercase text-xs animate-pulse">
                Decrypting Global Transmissions...
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
            <AnimatePresence mode="popLayout">
              {news.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  className="group flex flex-col glass-bright rounded-[2rem] overflow-hidden border border-nx-panel-border/30 hover:border-nx-cyan shadow-lg relative transform-style-3d hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="h-48 relative overflow-hidden shrink-0">
                    <img 
                       src={item.image} 
                       alt={item.title} 
                       className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-700"
                       onError={(e) => {
                         (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1551808525-51a94da548ce?q=80&w=1000&auto=format&fit=crop";
                       }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void-surface to-transparent" />
                    <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-nx-cyan bg-black/60 px-2 py-1 backdrop-blur-md rounded border border-nx-cyan/30 uppercase">
                      {item.category[0] || 'GENERAL'}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col gap-4">
                    <h3 className="font-display font-medium text-nx-text-bright text-sm leading-relaxed group-hover:text-nx-cyan transition-colors line-clamp-3">
                      {item.title}
                    </h3>
                    
                    <p className="font-mono text-[10px] text-nx-text-dim/80 leading-loose line-clamp-3 flex-1">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between border-t border-nx-panel-border/30 pt-4 mt-auto">
                      <span className="font-mono text-[8px] text-nx-purple tracking-widest uppercase truncate max-w-[120px]">
                        {item.author !== "None" && item.author ? item.author : "OSINT Node"}
                      </span>
                      <span className="font-mono text-[8px] text-nx-text-dim tracking-widest uppercase">
                        {new Date(item.published).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
      
      {/* Ticker Bottom */}
      <div className="shrink-0 h-6 bg-nx-darker/60 rounded-full border border-nx-panel-border/20 px-4 flex items-center overflow-hidden absolute bottom-2 left-2 right-2">
         <div className="ticker-scroll flex gap-20 items-center">
            {news.slice(0, 5).map(item => (
              <span key={`ticker-${item.id}`} className="text-[9px] font-mono text-nx-cyan/80 tracking-[0.2em] whitespace-nowrap">
                 {"// FLASH: "}{item.title.toUpperCase()} 
              </span>
            ))}
         </div>
      </div>
    </div>
  );
}
