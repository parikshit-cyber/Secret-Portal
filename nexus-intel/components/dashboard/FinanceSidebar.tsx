"use client";

import { useEffect, useRef } from "react";

export default function FinanceSidebar() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      "colorTheme": "dark",
      "dateRange": "12M",
      "showChart": true,
      "locale": "en",
      "width": "100%",
      "height": "100%",
      "largeChartUrl": "",
      "isTransparent": true,
      "showSymbolLogo": true,
      "showFloatingTooltip": false,
      "tabs": [
        {
          "title": "METALS (INR)",
          "symbols": [
            { "s": "OANDA:XAUUSD*FX_IDC:USDINR", "d": "Gold 1oz (INR)" },
            { "s": "OANDA:XAGUSD*FX_IDC:USDINR", "d": "Silver 1oz (INR)" }
          ],
          "originalTitle": "Commodities"
        },
        {
          "title": "INDIA (NSE/BSE)",
          "symbols": [
            { "s": "NSE:NIFTY", "d": "NIFTY 50" },
            { "s": "BSE:SENSEX", "d": "SENSEX" }
          ]
        },
        {
          "title": "US ASSETS (INR)",
          "symbols": [
            { "s": "AMEX:SPY*FX_IDC:USDINR", "d": "S&P 500 (INR)" },
            { "s": "NASDAQ:QQQ*FX_IDC:USDINR", "d": "NASDAQ 100 (INR)" }
          ]
        }
      ]
    });

    containerRef.current.appendChild(script);
    
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex items-center gap-2 px-2">
         <div className="w-1.5 h-1.5 rounded-full bg-nx-orange animate-pulse shadow-[0_0_8px_rgba(255,165,0,0.6)]" />
         <span className="font-mono text-[10px] font-bold tracking-[0.3em] text-nx-orange uppercase">Live Financial Uplink</span>
      </div>
      <div className="flex-1 min-h-0 glass rounded-xl border border-nx-panel-border/20 overflow-hidden relative">
        <div ref={containerRef} className="tradingview-widget-container h-full w-full">
          <div className="tradingview-widget-container__widget h-full w-full"></div>
        </div>
        {/* Anti-clutter overlay for free widget attribution if needed, but TV allows embedding */}
      </div>
    </div>
  );
}
