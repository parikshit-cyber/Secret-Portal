/**
 * Feed-stream configuration for the LiveFeedPanel.
 * Each key is a stream label shown in the UI; the value holds
 * presentation metadata.
 */
export const STREAMS = {
  SIGINT:   { label: "Signal Intelligence", color: "#00f0ff" },
  OSINT:    { label: "Open-Source Intelligence", color: "#00ff88" },
  HUMINT:   { label: "Human Intelligence", color: "#ffaa00" },
  GEOINT:   { label: "Geospatial Intelligence", color: "#a78bfa" },
  CYBER:    { label: "Cyber Operations", color: "#ff003c" },
  COMINT:   { label: "Communications Intelligence", color: "#38bdf8" },
} as const;

export type StreamKey = keyof typeof STREAMS;
