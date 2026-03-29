export interface StreamChannel {
  name: string;
  url: string;
  category: string;
}

export const STREAM_CHANNELS: StreamChannel[] = [
  {
    name: "Aaj Tak",
    url: "https://aajtakhdlive-amd.akamaized.net/hls/live/2014415/aajtakhd/aajtakhdlive/playlist.m3u8",
    category: "News",
  },
  {
    name: "Republic Bharat",
    url: "https://republic.pc.cdn.bitgravity.com/live/bharat_hls/master.m3u8",
    category: "News",
  },
  {
    name: "ABP News",
    url: "https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/abpnews-livetv/master.m3u8",
    category: "News",
  },
  {
    name: "India Today",
    url: "https://indiatodaylive-lh.akamaihd.net/i/indiatodaylive_1@523077/index_1_av-p.m3u8",
    category: "News",
  },
  {
    name: "Al Jazeera",
    url: "https://live-hls-web-aje.getaj.net/AJE/01.m3u8",
    category: "News",
  },
  {
    name: "ABC News",
    url: "https://content.uplynk.com/channel/3324f2467c414329b3b0cc5cd987b6be.m3u8",
    category: "News",
  },
  {
    name: "NBC News",
    url: "https://d1bl6tskrpq9ze.cloudfront.net/hls/master.m3u8?ads.xumo_channelId=99984003",
    category: "News",
  },
  {
    name: "France 24",
    url: "https://stream.france24.com/live/hls/f24-eng-hls-web/live/master.m3u8",
    category: "News",
  },
  {
    name: "EuroNews",
    url: "https://euronews.alteox.app/hls/en_stream.m3u8",
    category: "News",
  },
  {
    name: "DW English",
    url: "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8",
    category: "News",
  },
];
