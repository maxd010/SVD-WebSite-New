"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, Download, Monitor } from "lucide-react";
import { SiApple } from "@icons-pack/react-simple-icons";
import { motion } from "motion/react";
import Image from "next/image";

export const Hero = () => {
  const [platform, setPlatform] = useState<"windows" | "macos">("windows");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    if (userAgent.includes("mac")) {
      setPlatform("macos");
    } else {
      setPlatform("windows");
    }
  }, []);

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const platformInfo = {
    windows: { name: "Windows", sub: "Windows 7/8/10/11" },
    macos: { name: "macOS", sub: "macOS 10.15 or later" },
  };

  return (
    <section
      id="home"
      className="pt-32 overflow-hidden relative bg-gradient-to-b from-[#d6f0ff] to-[#f8f8fc]"
    >
      <div className="container mx-auto px-6 flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center px-4 py-1.5 mb-8 text-[13px] font-bold text-[#155dfc] bg-white/95 backdrop-blur-sm border border-[#dbe2fe]/50 rounded-full shadow-sm">
            SurFast Video Downloader for Windows and Mac
          </span>
          <h1 className="text-5xl md:text-[64px] font-bold text-[#161929] mb-8 leading-[1.1] tracking-[-1.8px]">
            Download{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1b89ff] via-[#654aff] to-[#2b8eff]">
              8K Videos
            </span>{" "}
            from 1,000+ Websites
          </h1>
          <p className="text-lg md:text-[20px] text-[#485461] mb-12 max-w-5xl mx-auto leading-[32.5px] font-[400]">
            Download videos, audio, thumbnails, and subtitles from YouTube, TikTok, Instagram, Twitch, Facebook, X, and over 1,000 other popular websites in just one click. Simple, secure, and built for the best downloading experience.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-10">
            <div className="relative group">
              <div className="flex items-stretch shadow-[0_25px_50px_-12px_rgba(43,127,255,0.2)] hover:shadow-[0_30px_60px_-12px_rgba(43,127,255,0.3)] transition-all rounded-[15px] overflow-hidden">
                <button className="flex items-center justify-center bg-gradient-to-br from-[#2b6cfd] to-[#1e61f4] text-white font-bold py-4 px-10 transition-all active:scale-[0.98] min-w-[220px] text-[20px]">
                  <Download size={22} className="mr-3" />
                  Try for free
                </button>
                <button
                  onClick={toggleDropdown}
                  className="bg-[#185cf1] hover:bg-[#1655e0] text-white border-l border-[#51a2ff]/20 py-4 px-5 transition-all"
                  aria-label="Select platform"
                >
                  <ChevronDown
                    size={20}
                    className={dropdownOpen ? "rotate-180 transition-transform duration-300" : "transition-transform duration-300"}
                  />
                </button>
              </div>

              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-3 w-full bg-white border border-gray-100 rounded-2xl shadow-2xl py-3 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
                  {(["windows", "macos"] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => { setPlatform(p); setDropdownOpen(false); }}
                      className="w-full flex items-center px-5 py-3.5 hover:bg-blue-50/50 transition-all text-left"
                    >
                      <div className="p-2.5 bg-gray-50 rounded-xl mr-4">
                        {p === "windows" ? (
                          <Monitor size={20} className="text-slate-600" />
                        ) : (
                          <SiApple size={20} color="currentColor" className="text-slate-600" />
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-[510] text-[#161929]">Download for {platformInfo[p].name}</span>
                        <span className="text-[11px] font-[400] text-slate-400 uppercase tracking-tight">{platformInfo[p].sub}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="https://www.nablamind.com/video-downloader/buy"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#e6f3ff]/50 backdrop-blur hover:bg-[#e6f3ff] text-[#1d293d] border border-[#7aacef]/60 font-[510] py-4 px-10 rounded-[15px] transition-all min-w-[200px] text-[20px]"
            >
              See pricing
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 mb-10 text-[#414c5c] text-[16px]">
            <p className="font-[400]">Loved by <span className="font-[510] text-[#303a48]">450,000+</span> users worldwide</p>
            <p className="font-[400]"><span className="font-[510] text-[#303a48]">100%</span> Virus-free</p>
            <p className="font-[400]">Rated <span className="font-[510] text-[#303a48]">4.8</span> on Trustpilot</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[1200px] mx-auto"
        >
          <div className="relative rounded-[16px] overflow-hidden">
            <Image
              src="/images/hero-banner.png"
              alt="SurFast Video Downloader – Download 8K videos from 1000+ websites"
              width={1200}
              height={510}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
