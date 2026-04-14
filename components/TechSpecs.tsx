import React from "react";
import { SiApple } from "@icons-pack/react-simple-icons";
import { Monitor, CheckCircle2, History } from "lucide-react";

export const TechSpecs = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
              Tech Specs &amp; Updates
            </h2>
            <p className="text-lg text-slate-500 mb-14 font-normal leading-relaxed max-w-xl">
              Stay up to date with the latest features, improvements, and technical specifications of SurFast Video Downloader.
            </p>

            <div className="space-y-10">
              <div className="flex items-start group">
                <div className="p-4 bg-slate-50 rounded-2xl text-blue-600 mr-6 shrink-0 shadow-sm border border-slate-100 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  <Monitor size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Windows Support</h3>
                  <p className="text-slate-500 font-semibold leading-relaxed">Windows 8, Windows 8.1, Windows 10, and Windows 11</p>
                </div>
              </div>
              <div className="flex items-start group">
                <div className="p-4 bg-slate-50 rounded-2xl text-blue-600 mr-6 shrink-0 shadow-sm border border-slate-100 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  <SiApple size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">macOS Support</h3>
                  <p className="text-slate-500 font-normal leading-relaxed">macOS 10.15 and later</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 bg-slate-50/50 p-12 md:p-16 rounded-[3.5rem] border border-slate-100 shadow-2xl shadow-slate-200/40 relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 p-12 text-slate-900/5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-[2s]">
              <History size={240} />
            </div>
            <div className="flex items-center space-x-4 mb-10 relative">
              <span className="px-4 py-1.5 bg-blue-600 text-white font-black rounded-xl text-[11px] tracking-widest uppercase shadow-lg shadow-blue-500/20">V2.8.6</span>
              <span className="text-slate-400 font-black uppercase tracking-widest text-[11px]">Latest Stable Release</span>
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-10 relative tracking-tight">What&apos;s New</h3>
            <ul className="space-y-8 relative">
              {[
                "Added support for the SurFast Video Downloader Helper browser extension",
                "Now supports downloading DRM-free videos from Udemy",
                "Can download auto-translated and auto-generated subtitles",
                "Automatically parses clipboard URLs when the app is in focus",
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center mr-5 shrink-0 mt-1">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                  </div>
                  <span className="text-slate-600 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
