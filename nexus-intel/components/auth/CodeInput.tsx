"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loginWithCode } from "@/lib/auth";

interface Props {
  onSuccess?: () => void;
}

export default function CodeInput({ onSuccess }: Props) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "locked" | "success">("idle");
  const [message, setMessage] = useState("");
  const [lockRemaining, setLockRemaining] = useState(0);
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Lockout countdown
  useEffect(() => {
    if (lockRemaining <= 0) return;
    const timer = setInterval(() => {
      setLockRemaining((prev) => {
        if (prev <= 1) {
          setStatus("idle");
          setMessage("");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [lockRemaining]);

  // Auto-focus
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim() || status === "loading" || status === "locked") return;

    setStatus("loading");
    setMessage("AUTHENTICATING...");

    try {
      const result = await loginWithCode(code);

      if (result.success) {
        setStatus("success");
        setMessage("ACCESS GRANTED");
        setTimeout(() => onSuccess?.(), 1200);
      } else {
        setShake(true);
        setTimeout(() => setShake(false), 400);

        if (result.locked) {
          setStatus("locked");
          setLockRemaining(result.remaining || 30);
          setMessage(result.message);
        } else {
          setStatus("error");
          setMessage(result.message);
        }
        setCode("");
      }
    } catch {
      setStatus("error");
      setMessage("CONNECTION FAILED");
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  };

  const borderColor =
    status === "success"
      ? "border-nx-green shadow-[0_0_30px_rgba(0,255,136,0.3)]"
      : status === "error" || status === "locked"
      ? "border-nx-red shadow-[0_0_30px_rgba(255,0,60,0.3)]"
      : "border-[rgba(0,240,255,0.2)] focus-within:border-nx-cyan focus-within:shadow-[0_0_30px_rgba(0,240,255,0.2)]";

  return (
    <motion.div
      className={`w-full max-w-md ${shake ? "glitch" : ""}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
    >
      {/* Title */}
      <motion.h1
        className="text-center mb-2 font-display text-4xl md:text-5xl font-black tracking-[0.15em] text-nx-cyan text-glow-cyan"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
      >
        BAJRANG BAN
      </motion.h1>
      <motion.h2
        className="text-center mb-8 font-display text-xl md:text-2xl font-medium tracking-[0.4em] text-nx-text-dim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        INTELLIGENCE
      </motion.h2>

      {/* Input */}
      <form onSubmit={handleSubmit} className="relative">
        <div
          className={`glass-bright p-1 rounded-xl transition-all duration-500 border ${borderColor} liquid-metal-hover`}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            <span className="text-nx-cyan font-mono text-sm opacity-70">▶</span>
            <input
              ref={inputRef}
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={status === "locked" || status === "loading" || status === "success"}
              placeholder={status === "locked" ? `LOCKED (${lockRemaining}s)` : "ENTER ACCESS CODE"}
              className="flex-1 bg-transparent outline-none font-mono text-lg tracking-[0.2em] text-nx-text placeholder:text-nx-text-dim/40 disabled:opacity-50"
              autoComplete="off"
              spellCheck={false}
            />
            <motion.button
              type="submit"
              disabled={!code.trim() || status === "locked" || status === "loading" || status === "success"}
              className="px-4 py-1.5 rounded-lg font-mono text-xs tracking-widest
                bg-nx-cyan/10 border border-nx-cyan/30 text-nx-cyan pulse-breath
                hover:bg-nx-cyan/20 hover:border-nx-cyan/60
                disabled:opacity-30 disabled:cursor-not-allowed
                transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {status === "loading" ? "SCANNING..." : "INITIATE"}
            </motion.button>
          </div>
        </div>
      </form>

      {/* Status Message */}
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`mt-4 text-center font-mono text-sm tracking-widest ${
              status === "success"
                ? "text-nx-green text-glow-green"
                : status === "error" || status === "locked"
                ? "text-nx-red"
                : "text-nx-cyan"
            }`}
          >
            {status === "locked" ? `${message} (${lockRemaining}s)` : message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading bar */}
      {status === "loading" && (
        <motion.div
          className="mt-4 loading-bar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
      )}

      {/* Decorative Biometric Scanner effect */}
      <div className="mt-8 flex flex-col items-center gap-2">
         <div className="w-12 h-12 rounded-full border border-nx-cyan/20 flex items-center justify-center pulse-breath">
           <div className="w-8 h-8 rounded-full border border-nx-cyan/40 border-t-nx-cyan animate-spin" style={{ animationDuration: '3s' }} />
         </div>
         <div className="flex justify-center gap-6 text-[10px] font-mono text-nx-text-dim/40 tracking-[0.3em] mt-2">
           <span>BIOMETRIC</span>
           <span>•</span>
           <span>INTELLIGENCE</span>
           <span>•</span>
           <span>v4.0</span>
         </div>
      </div>
    </motion.div>
  );
}
