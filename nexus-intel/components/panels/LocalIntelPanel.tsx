"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function LocalIntelPanel() {
  const [city, setCity] = useState("NEW DELHI");
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [news, setNews] = useState<any[]>([]);
  const [stations, setStations] = useState<any[]>([]);
  const [admin, setAdmin] = useState<any>({ spName: "UPLINKING SIGNAL...", collectorName: "UPLINKING SIGNAL...", dmPhone: "UPLINKING..." });
  const [wiki, setWiki] = useState("Connecting to Global Knowledge Base...");

  const fetchRealTimeData = async (queryCity: string) => {
      setLoading(true);
      setCity(queryCity.toUpperCase());
      // Reset sub-states to show "scanning" progress
      setWiki("SCANNING REGIONAL BRIEFING...");
      setAdmin({ spName: "UPLINKING SIGNAL...", collectorName: "UPLINKING SIGNAL...", dmPhone: "INTERCEPTING..." });
      setStations([]);
      setNews([]);
      
      try {
          const res = await fetch(`/api/local_search?city=${encodeURIComponent(queryCity)}`);
          if (res.ok) {
              const data = await res.json();
              setNews(data.news || []);
              setStations(data.policeStations || []);
              if (data.administration) setAdmin(data.administration);
              if (data.wikiExtract) setWiki(data.wikiExtract);
          } else {
              setWiki("ACCESS DENIED BY REMOTE PROTOCOL.");
              setAdmin({ spName: "ERROR: TIMEOUT", collectorName: "ERROR: TIMEOUT" });
          }
      } catch (e) {
          console.error("Local Scan Exception:", e);
          setWiki("CONNECTION INTERRUPTED.");
      }
      setLoading(false);
  };

  useEffect(() => {
     fetchRealTimeData("MUMBAI");
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if(!searchInput.trim()) return;
    fetchRealTimeData(searchInput);
  };

  return (
    <div className="flex h-full w-full max-w-[1600px] mx-auto overflow-hidden p-8 gap-8 relative text-nx-cyan">
       {/* Background ambient */}
       <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-nx-cyan/5 rounded-full blur-[150px] pointer-events-none z-0 pulse-breath" />

       {/* Left Column (Search + Admin/Police Info) */}
       <div className="w-[480px] shrink-0 h-full flex flex-col gap-6 relative z-10">
           
           <div>
               <div className="inline-block px-3 py-1 rounded bg-nx-cyan/20 border border-nx-cyan/50 text-nx-cyan font-mono text-[9px] font-bold tracking-widest mb-3 uppercase">
                  GEO-INTELLIGENCE PROTOCOL
               </div>
               <h1 className="text-4xl font-display font-bold text-white tracking-tight leading-tight">Local <br/><span className="text-nx-cyan text-glow-cyan">Surveillance</span></h1>
           </div>

           {/* Search Bar */}
           <form onSubmit={handleSearch} className="relative mt-2">
               <div className="glass-bright p-1 rounded-xl transition-all duration-500 border border-nx-cyan/30 focus-within:border-nx-cyan liquid-metal-hover">
                   <div className="flex items-center gap-3 px-4 py-2">
                       <svg className="w-5 h-5 text-nx-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                       <input 
                         type="text" 
                         value={searchInput}
                         onChange={(e) => setSearchInput(e.target.value)}
                         placeholder="ENTER CITY OR DISTRICT..." 
                         className="flex-1 bg-transparent outline-none font-mono text-sm tracking-widest text-white placeholder:text-nx-text-dim/50 uppercase"
                       />
                       <button type="submit" className="px-4 py-1.5 rounded-lg font-mono text-[10px] tracking-widest bg-nx-cyan/20 text-nx-cyan hover:bg-nx-cyan hover:text-black transition-colors">
                           SCAN
                       </button>
                   </div>
               </div>
           </form>

           {/* Wiki Abstract */}
           <div className="bg-[#18181e]/80 border border-[#2f2f3a] rounded-xl p-4 flex flex-col gap-2">
               <div className="font-mono text-[10px] text-nx-text-dim tracking-widest uppercase flex justify-between">
                   <span>WIKIPEDIA // REGIONAL INTELLIGENCE</span>
                   <span className="text-nx-cyan">DATA STREAM</span>
               </div>
               <div className="font-mono text-xs text-gray-300 leading-relaxed max-h-[100px] overflow-y-auto custom-scrollbar pr-2">
                   {wiki}
               </div>
           </div>

           {/* District Administration Stats */}
           <div className="glass-bright rounded-2xl p-6 bg-[#18181e]/80 border-[#2f2f3a] mt-2 flex flex-col gap-4 relative overflow-hidden">
              <h4 className="font-bold tracking-wider text-sm mb-2 flex items-center gap-2 text-white">
                 <svg className="w-4 h-4 text-nx-cyan pulse-breath" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                 DISTRICT COMMAND: {city}
              </h4>
              
              <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/40 border border-[#2f2f3a] p-3 rounded-lg z-10 flex flex-col gap-1">
                      <div className="font-mono text-[9px] text-nx-text-dim tracking-widest uppercase mb-1">Magistrate / Collector</div>
                      <div className="font-mono text-sm text-nx-cyan font-bold">{admin.collectorName}</div>
                      <div className="font-mono text-[10px] text-nx-cyan mt-1 flex items-center gap-1">
                         <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" /></svg>
                         {admin.dmPhone || 'UPLINKING...'}
                      </div>
                  </div>
                  <div className="bg-black/40 border border-[#2f2f3a] p-3 rounded-lg z-10">
                      <div className="font-mono text-[9px] text-nx-text-dim tracking-widest uppercase mb-1">Superintendent of Police</div>
                      <div className="font-mono text-sm text-nx-red font-bold">{admin.spName}</div>
                      <div className="font-mono text-[10px] text-nx-text-dim mt-2">LINK: ENCRYPTED</div>
                  </div>
              </div>
           </div>

           {/* Police Stations List from OpenStreetMap */}
           <div className="flex-1 min-h-0 flex flex-col glass-bright rounded-2xl p-0 bg-[#18181e]/80 border-[#2f2f3a] overflow-hidden relative">
               <div className="p-4 border-b border-[#2f2f3a] font-bold tracking-wider text-xs text-white flex justify-between items-center">
                   <span>LIVE POLICE OUTPOSTS ({stations.length})</span>
                   <span className="w-2 h-2 rounded-full bg-nx-green animate-pulse" />
               </div>
               
               {loading && <div className="absolute inset-0 z-20 flex bg-black/50 backdrop-blur-sm items-center justify-center font-mono tracking-widest">SCANNING SATELLITE...</div>}

               <div className="flex-1 overflow-y-auto custom-scrollbar p-2 font-mono text-xs">
                   {stations.length === 0 && !loading && (
                      <div className="p-4 text-center opacity-50">NO GEO-LOCATED POLICE DATA IN OSM ARRAY</div>
                   )}
                   {stations.map((ps, idx) => (
                       <div key={idx} className="p-3 border-b border-[#2f2f3a]/50 hover:bg-nx-cyan/5 transition-colors group">
                           <div className="flex justify-between items-start mb-1">
                               <span className="text-white font-bold max-w-[70%] leading-tight">{ps.name}</span>
                               <span className="text-[10px] text-nx-cyan px-2 py-0.5 rounded bg-nx-cyan/10 shrink-0">{ps.id}</span>
                           </div>
                           <div className="text-[10px] text-nx-text-dim/80 mb-2 truncate" title={ps.address}>{ps.address}</div>
                           <div className="flex justify-between items-end mt-1 text-nx-text-dim">
                               <div className="flex flex-col gap-1">
                                   <span className="text-nx-cyan text-[10px]">{ps.contact}</span>
                               </div>
                               <button className="opacity-0 group-hover:opacity-100 px-2 py-1 bg-nx-red/20 text-nx-red rounded text-[9px] tracking-widest hover:bg-nx-red hover:text-white transition-all border border-nx-red/50">
                                   GPS TRACE
                               </button>
                           </div>
                       </div>
                   ))}
               </div>
           </div>

       </div>

       {/* Right Column (Map + News Feed) */}
       <div className="flex-1 min-w-0 h-full relative z-10 flex flex-col gap-6">
           
           {/* Satellite Map */}
           <div className="h-[40%] rounded-3xl overflow-hidden glass-bright border border-nx-cyan/30 relative group shadow-[0_0_30px_rgba(0,255,209,0.05)]">
               {/* Loading Overlay for Map */}
               {loading && (
                   <div className="absolute inset-0 bg-black/80 z-20 flex items-center justify-center">
                       <div className="w-12 h-12 border-2 border-nx-cyan/20 border-t-nx-cyan rounded-full animate-spin" />
                   </div>
               )}
               <iframe 
                  width="100%" 
                  height="100%" 
                  style={{border:0, filter: "invert(90%) hue-rotate(180deg) contrast(150%)"}} 
                  loading="lazy" 
                  allowFullScreen 
                  referrerPolicy="no-referrer-when-downgrade" 
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(city)}, India&t=k&z=12&ie=UTF8&iwloc=&output=embed`}
               />
               <div className="absolute bottom-4 right-4 z-10 bg-black/80 border border-nx-cyan/30 px-3 py-1 text-[10px] font-mono tracking-widest rounded shadow-[0_0_10px_rgba(0,255,209,0.2)]">
                   ORBITAL SATELLITE LINK: ACTIVE
               </div>
           </div>

           {/* Live Local News / Intelligence Feed */}
           <div className="flex-1 rounded-3xl glass-bright border border-[#2f2f3a] overflow-hidden flex flex-col">
               <div className="p-5 border-b border-[#2f2f3a] flex justify-between items-center bg-[#15151a]">
                  <h3 className="font-display font-bold text-white tracking-widest flex items-center gap-2">
                     <svg className="w-4 h-4 text-nx-red" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
                     LIVE SCANNED INTERNET INTEL
                  </h3>
                  <div className="font-mono text-[10px] tracking-widest px-2 py-1 rounded bg-nx-red/10 text-nx-red border border-nx-red/20 pulse-breath">
                     RSS UPLINK
                  </div>
               </div>

               <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-gradient-to-b from-[#121216] to-transparent relative">
                   {loading ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-nx-text-dim font-mono text-sm tracking-widest">
                          <div className="w-16 h-16 border-2 border-nx-red/20 border-t-nx-red rounded-full animate-spin mb-4" />
                          GATHERING WEB OSINT...
                      </div>
                   ) : news.length > 0 ? (
                      <div className="flex flex-col gap-4">
                          {news.map((item, idx) => (
                              <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                key={idx} 
                                className="border border-[#2f2f3a] bg-black/40 rounded-xl p-4 hover:border-nx-cyan/30 transition-colors relative"
                              >
                                  <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl ${
                                      item.severity === 'CRITICAL' ? 'bg-nx-red shadow-[0_0_10px_rgba(255,51,102,0.8)]' : 
                                      item.severity === 'HIGH' ? 'bg-nx-orange' : 
                                      item.severity === 'MEDIUM' ? 'bg-yellow-500' : 'bg-nx-cyan'
                                  }`} />
                                  <div className="flex justify-between items-start ml-2 mb-2">
                                      <h4 className="text-white font-bold text-sm leading-tight pr-4" dangerouslySetInnerHTML={{__html: item.title}}></h4>
                                      <span className="font-mono text-[9px] whitespace-nowrap text-nx-text-dim tracking-widest bg-[#15151a] px-2 py-1 rounded">{item.time}</span>
                                  </div>
                                  <div className="ml-2 font-mono text-[10px] text-nx-text-dim/80 leading-relaxed mb-3">
                                      {item.summary}
                                  </div>
                                  <div className="ml-2 flex items-center gap-3 font-mono text-[9px] tracking-widest uppercase">
                                      <span className="text-nx-cyan bg-nx-cyan/10 px-2 py-0.5 rounded border border-nx-cyan/20 truncate max-w-[150px]">{item.category}</span>
                                      <span className="text-nx-red flex items-center gap-1 bg-nx-red/10 px-2 py-0.5 rounded border border-nx-red/20">
                                          Severity: {item.severity}
                                      </span>
                                  </div>
                              </motion.div>
                          ))}
                      </div>
                   ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-30 text-nx-text-dim font-mono text-sm tracking-widest border-2 border-dashed border-[#2f2f3a] rounded-xl m-6">
                          NO ACTIVE INCIDENTS DETECTED IN LAST 24H
                      </div>
                   )}
               </div>
           </div>

       </div>
    </div>
  );
}
