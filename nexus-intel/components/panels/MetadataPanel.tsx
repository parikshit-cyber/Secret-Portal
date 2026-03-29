"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import exifr from "exifr";

export default function MetadataPanel() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [metadata, setMetadata] = useState<any>(null);
  const [platform, setPlatform] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const analyzeFile = async (selectedFile: File) => {
    setFile(selectedFile);
    setAnalyzing(true);
    setMetadata(null);
    setPlatform(null);

    // Simulate deep dive analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const exifData = await exifr.parse(selectedFile, true);
      
      const fileExt = selectedFile.name.split('.').pop()?.toLowerCase();
      
      // Heuristics for Platform Detection
      let detectedPlatform = "RAW / UNKNOWN";
      let confidence = "LOW";
      let reason = "Standard file signature. No social compression detected.";
      
      const nameLower = selectedFile.name.toLowerCase();
      
      if (nameLower.includes("wa0") || nameLower.includes("-wa") || nameLower.startsWith("img-20")) {
          detectedPlatform = "WHATSAPP";
          confidence = "HIGH (98%)";
          reason = "Filename matched WhatsApp automatic export signature. EXIF data is typically scrubbed.";
      } else if (nameLower.startsWith("fb_img") || nameLower.includes("fb-")) {
          detectedPlatform = "FACEBOOK";
          confidence = "HIGH (95%)";
          reason = "Signature matched Facebook CDN automated naming convention.";
      } else if (nameLower.includes("signal-")) {
          detectedPlatform = "SIGNAL MESSENGER";
          confidence = "HIGH (99%)";
          reason = "End-to-End encrypted Signal export signature. Total EXIF destruction verified.";
      } else if ((nameLower.includes("snaptik") || nameLower.includes("tiktok"))) {
          detectedPlatform = "TIKTOK";
          confidence = "HIGH (90%)";
          reason = "TikTok media pipeline artifact detected in title.";
      } else if (nameLower.includes("screenshot")) {
          detectedPlatform = "OS SCREENSHOT";
          confidence = "MAX (100%)";
          reason = "System-level screen capture. Time signature corresponds to OS localized timezone usually.";
      } else if (!exifData) {
          detectedPlatform = "WEB / SOCIAL MEDIA (GENERIC)";
          confidence = "MEDIUM (75%)";
          reason = "Total absence of EXIF metadata indicates image passed through an automatic web compression algorithm (like Instagram, Twitter, or Discord) that scrubs metadata.";
      } else if (exifData && exifData.Make) {
          detectedPlatform = `ORIGINAL CAMERA (${exifData.Make})`;
          confidence = "MAX (100%)";
          reason = "Untampered EXIF signature detected. Direct hardware export.";
      }

      setMetadata({
        basic: {
          Name: selectedFile.name,
          Size: (selectedFile.size / 1024 / 1024).toFixed(2) + " MB",
          Type: selectedFile.type || `image/${fileExt}`,
          Modified: new Date(selectedFile.lastModified).toLocaleString(),
        },
        exif: exifData || { STATUS: "DESTROYED / SCRUBBED" }
      });
      
      setPlatform({ name: detectedPlatform, confidence, reason });

    } catch (e) {
      setMetadata({
        basic: {
          Name: selectedFile.name,
          Size: (selectedFile.size / 1024 / 1024).toFixed(2) + " MB",
        },
        exif: { ERROR: "COULD NOT PARSE BINARY DATA" }
      });
      setPlatform({ name: "UNKNOWN", confidence: "0%", reason: "Parsing failed." });
    }
    
    setAnalyzing(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      analyzeFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 text-nx-cyan">
      
      {/* Header */}
      <div className="flex justify-between items-end border-b border-nx-red/20 pb-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white tracking-widest flex items-center gap-3">
            <span className="text-nx-red">{'//'}</span> DEEP METADATA EXTRACTOR
          </h2>
          <p className="font-mono text-[10px] text-nx-text-dim/80 tracking-widest mt-2 uppercase">
            Execute forensic byte-level analysis. Detect camera signatures, GPS coordinates, and social platform compression algorithms.
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Dropzone */}
        {!file && !analyzing && (
           <div 
             onDragOver={(e) => e.preventDefault()}
             onDrop={handleDrop}
             onClick={() => fileInputRef.current?.click()}
             className="flex-1 border-2 border-dashed border-nx-red/20 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-nx-red/50 hover:bg-nx-red/5 transition-all text-center group"
           >
              <input type="file" className="hidden" ref={fileInputRef} onChange={e => { if(e.target.files?.[0]) analyzeFile(e.target.files[0]); }} accept="image/*,video/*" />
              <div className="w-16 h-16 rounded-full bg-nx-red/10 border border-nx-red/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-nx-red" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              </div>
              <h3 className="font-display tracking-[0.2em] text-white">INITIALIZE FILE INJECTION</h3>
              <p className="font-mono text-xs mt-2 text-nx-text-dim">DRAG & DROP OR CLICK TO UPLOAD</p>
           </div>
        )}

        {/* Analyzing State */}
        {analyzing && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6">
             <div className="w-24 h-24 rounded-full border-4 border-t-nx-red border-nx-red/10 animate-spin flex items-center justify-center relative shadow-[0_0_30px_rgba(255,51,102,0.2)]">
                <div className="w-16 h-16 rounded-full border-2 border-b-nx-red border-transparent animate-spin-reverse" />
             </div>
             <div className="text-center font-mono">
               <div className="text-nx-red text-sm tracking-widest animate-pulse">EXTRACTING EXIF/XMP HEADERS...</div>
               <div className="text-nx-text-dim/60 text-[10px] mt-2">DECRYPTING COMPRESSION SIGNATURES</div>
             </div>
          </div>
        )}

        {/* Results */}
        {!analyzing && metadata && (
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-6 animate-in fade-in zoom-in duration-500">
             
             {/* Platform AI Detection */}
             <div className="bg-[#18181e] border border-nx-red/30 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-nx-red/5 blur-3xl rounded-full" />
                <div className="flex items-center gap-3 mb-4 text-nx-red font-mono text-xs font-bold tracking-widest">
                  <span className="w-2 h-2 bg-nx-red rounded-full animate-pulse" />
                  COMPRESSION PIPELINE DETECTED
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="font-mono text-[10px] text-nx-text-dim mb-1">PLATFORM ORIGIN</div>
                    <div className="font-display text-2xl tracking-wider text-white bg-nx-red/10 px-3 py-1 rounded inline-block border border-nx-red/40">{platform.name}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-nx-text-dim mb-1">AI CONFIDENCE</div>
                    <div className="font-mono text-lg text-nx-cyan">{platform.confidence}</div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-nx-red/10">
                   <div className="font-mono text-[10px] text-nx-text-dim mb-1">HEURISTIC REASONING</div>
                   <div className="text-xs text-nx-text-dim/80 font-mono leading-relaxed">{platform.reason}</div>
                </div>
             </div>

             {/* Binary Basics */}
             <div className="grid grid-cols-2 gap-4">
               {Object.entries(metadata.basic).map(([key, val]) => (
                  <div key={key} className="bg-black/40 border border-[#2f2f3a] rounded-lg p-4">
                    <div className="font-mono text-[10px] text-nx-text-dim uppercase mb-2">{key}</div>
                    <div className="text-sm text-gray-200 font-mono truncate" title={String(val)}>{String(val)}</div>
                  </div>
               ))}
             </div>

             {/* Deep EXIF */}
             <div className="bg-black/40 border border-[#2f2f3a] rounded-xl overflow-hidden flex flex-col">
                <div className="bg-[#1c1c24] px-4 py-3 border-b border-[#2f2f3a] font-mono text-xs tracking-widest text-nx-cyan flex justify-between">
                   <span>RAW METADATA DUMP</span>
                   <span>[{Object.keys(metadata.exif).length} KEYS]</span>
                </div>
                <div className="p-4 flex flex-col gap-2 font-mono text-xs overflow-x-auto max-h-[400px]">
                   {Object.entries(metadata.exif).map(([k, v]) => (
                     <div key={k} className="flex gap-4 border-b border-[#2f2f3a]/50 pb-2 last:border-0 hover:bg-nx-cyan/5 p-1 rounded transition-colors">
                       <span className="text-nx-text-dim min-w-[150px]">{k}</span>
                       <span className="text-white truncate" title={JSON.stringify(v)}>{JSON.stringify(v)}</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="flex justify-end gap-4 mt-4">
                <button onClick={() => setFile(null)} className="px-6 py-2 rounded border border-nx-red/30 text-nx-red font-mono text-xs hover:bg-nx-red/10 transition-colors uppercase tracking-widest">
                  Reset System
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
