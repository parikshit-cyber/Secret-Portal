"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { verifySession } from "@/lib/auth";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import PhonePanel from "@/components/panels/PhonePanel";
import IPPanel from "@/components/panels/IPPanel";
import LiveFeedPanel from "@/components/panels/LiveFeedPanel";
import MapPanel from "@/components/panels/MapPanel";
import AuditPanel from "@/components/panels/AuditPanel";
import NewsPanel from "@/components/panels/NewsPanel";

export type TabId = "phone" | "ip" | "live" | "map" | "audit" | "news";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>("phone");
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    verifySession().then((res) => {
      if (!res.authenticated) {
        router.replace("/");
      } else {
        setAuthenticated(true);
      }
      setChecking(false);
    });
  }, [router]);

  if (checking) {
    return (
      <div className="h-screen w-screen bg-[#030608] flex items-center justify-center">
        <div className="loading-bar w-48" />
      </div>
    );
  }

  if (!authenticated) return null;

  const panels: Record<TabId, React.ReactNode> = {
    phone: <PhonePanel />,
    ip: <IPPanel />,
    live: <LiveFeedPanel />,
    map: <MapPanel />,
    audit: <AuditPanel />,
    news: <NewsPanel />,
  };

  return (
    <div className="h-screen w-screen bg-[#030608] grid-bg flex overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar activeTab={activeTab} />

        <main className="flex-1 overflow-auto p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="h-full"
            >
              {panels[activeTab]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
