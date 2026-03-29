"use client";

import UnifiedSearch from "../dashboard/UnifiedSearch";

export default function EmailPanel() {
  return (
    <div className="h-full flex flex-col gap-8">
      <div className="p-8 glass-bright rounded-3xl border-nx-cyan/20">
        <UnifiedSearch activeType="email" />
      </div>
      <div className="flex-1 glass rounded-2xl p-6 border-nx-panel-border/40 overflow-hidden relative">
         <div className="absolute inset-0 grid-bg opacity-10" />
         <div className="relative h-full flex flex-col items-center justify-center gap-4 text-center opacity-40 grayscale">
            <span className="text-4xl">📧</span>
            <div>
               <p className="font-display text-lg tracking-[0.4em]">EMAIL_INTEL.v4</p>
               <p className="font-mono text-[10px] tracking-widest mt-2 uppercase">Deep-scan linked addresses across 800+ leaked databases</p>
            </div>
         </div>
      </div>
    </div>
  );
}
