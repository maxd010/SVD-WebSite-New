"use client";

import React from "react";
import {
  Play,
  Settings,
  Zap,
  CheckCircle2,
  Layers,
  Download,
  Globe,
  ShieldCheck,
  Monitor,
  SlidersHorizontal,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

export const ResolutionsSection = () => {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-[40px] font-bold text-[#161929] mb-4 tracking-[-1.2px]">
            Save Videos in Multiple Resolutions and Formats
          </h2>
          <p className="text-[18px] text-[#5f718a] leading-[29.25px] max-w-3xl mx-auto">
            SurFast Video Downloader gives you full control over video quality and file formats. As a powerful video downloader, it supports up to 8K resolution, as well as 4K, 1080p, 720p, 480p and lower.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-[#f5faff] p-10 rounded-[20px] border border-[#e5f0ff]">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-8 text-[#016cff] shadow-sm">
              <Monitor size={24} />
            </div>
            <h3 className="text-[20px] font-semibold text-[#183b56] mb-6">Supported Quality Levels</h3>
            <ul className="space-y-4">
              <li className="flex items-start text-[#5a7184] text-[16px]">
                <CheckCircle2 size={20} className="text-[#016cff] mr-3 mt-1 shrink-0" />
                <span>Video: From 144p up to 8K (if available)</span>
              </li>
              <li className="flex items-start text-[#5a7184] text-[16px]">
                <CheckCircle2 size={20} className="text-[#016cff] mr-3 mt-1 shrink-0" />
                <span>Audio: 128 kbps, 256 kbps, or 320 kbps</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#fafff5] p-10 rounded-[20px] border border-[#f0ffe5]">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-8 text-[#22c55e] shadow-sm">
              <Play size={24} />
            </div>
            <h3 className="text-[20px] font-semibold text-[#183b56] mb-6">Choose Any Format That Works Best for You</h3>
            <ul className="space-y-4">
              <li className="flex items-start text-[#5a7184] text-[16px]">
                <CheckCircle2 size={20} className="text-[#22c55e] mr-3 mt-1 shrink-0" />
                <span>Video: MP4, WebM, MOV, FLV, AVI, MKV, GIF</span>
              </li>
              <li className="flex items-start text-[#5a7184] text-[16px]">
                <CheckCircle2 size={20} className="text-[#22c55e] mr-3 mt-1 shrink-0" />
                <span>Audio: MP3, WAV, M4A, AAC, ALAC, FLAC, OGG, OPUS</span>
              </li>
              <li className="flex items-start text-[#5a7184] text-[16px]">
                <CheckCircle2 size={20} className="text-[#22c55e] mr-3 mt-1 shrink-0" />
                <span>Subtitles: SRT, VTT, LRC, ASS</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="text-center max-w-4xl mx-auto text-[14px] leading-[24px] text-[#676a6f]">
          It also offers more than 15 popular output formats... Whether you want to keep the original high-resolution video, convert it to a smaller size, or extract only the audio, SurFast Video Downloader makes it simple and flexible.
        </p>
      </div>
    </section>
  );
};

export const TrimSection = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-[#F4FCFF] to-[#F5F6FF]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-[40px] font-bold text-[#161929] mb-8 leading-[48px] tracking-[-1.2px]">
              Trim and Download Video Clips with{" "}
              <span className="text-[#016cff]">No Limits</span>
            </h2>
            <div className="space-y-6">
              <p className="text-[18px] text-[#5f718a] leading-[29.25px]">
                SurFast Video Downloader lets you trim and download video clips of any length from over 1,000 websites with no restrictions. Just select the exact start and end points on videos from YouTube, TikTok, Instagram, Twitch, Facebook, X and many other platforms, and download only the part you need.
              </p>
              <p className="text-[18px] text-[#5f718a] leading-[29.25px]">
                It also supports smart chapter detection, automatically splitting long videos into individual files. Perfect for creating custom clips, saving highlights, or organizing content with precision.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="relative rounded-[20px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]">
              <Image src="/images/feature-trim.png" alt="Trim and download video clips with SurFast" width={600} height={400} className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const PlaylistsSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-[40px] font-bold text-[#161929] mb-8 leading-[48px] tracking-[-1.2px]">
              Grab Playlists &amp; Channels in{" "}
              <span className="text-[#654aff]">One-Click</span>
            </h2>
            <div className="space-y-6">
              <p className="text-[18px] text-[#5f718a] leading-[29.25px]">
                Save entire playlists, channels, or dozens of videos from multiple sites, all with a single click using SurFast Video Downloader.
              </p>
              <p className="text-[18px] text-[#5f718a] leading-[29.25px]">
                Want to download a full YouTube playlist, every video from a TikTok profile, or a batch of links from different platforms? Just paste them all at once, and SurFast will automatically fetch everything for offline viewing.
              </p>
              <div className="flex gap-12 mt-10">
                <div>
                  <div className="text-[40px] font-bold text-[#20283d] tracking-[-1.2px]">1,000+</div>
                  <div className="text-[14px] font-medium text-[#5f718a] uppercase tracking-[0.5px]">Supported Sites</div>
                </div>
                <div>
                  <div className="text-[40px] font-bold text-[#20283d] tracking-[-1.2px]">∞</div>
                  <div className="text-[14px] font-medium text-[#5f718a] uppercase tracking-[0.5px]">Batch Downloads</div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="relative rounded-[20px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]">
              <Image src="/images/feature-playlist.png" alt="Download playlists and channels in one click" width={600} height={400} className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ExtensionSection = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-[#EBF3FF] to-[#F2F2FF] overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center px-4 py-1.5 mb-8 text-[13px] font-medium text-[#155dfc] bg-white rounded-full">
              <Globe size={18} className="mr-2" />
              <span className="uppercase tracking-[0.5px]">Official Helper Tool</span>
            </div>
            <h2 className="text-[40px] md:text-[56px] font-bold mb-8 leading-[1.1] tracking-[-1.5px]">
              Download Videos{" "}
              <span className="text-[#016cff]">Right from</span>{" "}
              Your Browser
            </h2>
            <p className="text-[18px] text-[#94a3b8] leading-[29.25px] mb-12">
              To help you download videos from the internet more efficiently, we also offer a Chrome extension: SurFast Video Downloader Helper. Once installed, simply right-click on any video, audio, thumbnail, or subtitle and select &quot;Download&quot; — no need to copy or paste links manually. Everything you need is just one click away.
            </p>
            <button className="bg-white text-[#161929] px-8 py-4 rounded-[12px] font-medium text-[18px] hover:bg-gray-100 transition-all flex items-center">
              Add to Chrome
              <Download size={20} className="ml-3" />
            </button>
          </div>
          <div className="lg:w-1/2">
            <div className="relative rounded-[20px] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.3)]">
              <Image src="/images/feature-extension.png" alt="SurFast browser extension for Chrome" width={600} height={400} className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const AdvancedToolsSection = () => {
  const tools = [
    {
      title: "Private Content Archiving",
      description: "Download private or member-only videos from YouTube, Bilibili, and more for offline playback or archiving. As long as your account has access to the content, you can save it directly to your computer.",
      icon: <Monitor size={28} className="text-[#016cff]" />,
      bg: "bg-[#F5FAFF]",
    },
    {
      title: "Automatic & Scheduled Downloads",
      description: "Have a favorite playlist or channel and want to download all its files, including future uploads? Don't want to miss an upcoming live stream? Use the Tracking feature, and let SurFast Video Downloader handle it for you automatically.",
      icon: <Zap size={28} className="text-[#22c55e]" />,
      bg: "bg-[#F5FEEB]",
    },
    {
      title: "Subtitle Downloads",
      description: "Download original, auto-generated, or auto-translated subtitles exactly how you like. Whether you want to save videos and subtitles separately, embed subtitles as a selectable track, or permanently burn them into the video, SurFast Video Downloader has you covered.",
      icon: <Layers size={28} className="text-[#654aff]" />,
      bg: "bg-[#FCFAFF]",
    },
    {
      title: "Presets for Fast Download",
      description: "Tired of choosing format and quality every time you paste a link? Set your preferred options once in Global Settings, and downloads will start immediately each time you paste a new link.",
      icon: <SlidersHorizontal size={28} className="text-[#E8A60D]" />,
      bg: "bg-[#FFFBF2]",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-[40px] font-bold text-[#161929] mb-4 tracking-[-1.2px]">
            Advanced Tools for Smarter Downloads
          </h2>
          <p className="text-[18px] text-[#5f718a] leading-[29.25px]">
            Go beyond basic downloads. We offer advanced features for more efficient downloads.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {tools.map((tool, i) => (
            <div key={i} className={`p-10 rounded-[20px] ${tool.bg} border border-transparent hover:border-gray-200 transition-all`}>
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-8 shadow-sm">
                {tool.icon}
              </div>
              <h3 className="text-[20px] font-bold text-[#183b56] mb-4 tracking-[0.002px] leading-[1.5]">{tool.title}</h3>
              <p className="text-[16px] text-[#5a7184] leading-[28px]">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const EnhancedFeaturesSection = () => {
  const items = [
    {
      title: "Global settings for faster downloads",
      description: "A powerful feature that lets you define your preferred download options once and apply them automatically to every download task.",
      icon: <Settings size={28} className="text-white" />,
    },
    {
      title: "Smart Link Detection",
      description: "With the Auto-Parse feature on, you don't need to manually paste links anymore. Whenever the app gains focus, it automatically checks your clipboard and detects any URLs it finds.",
      icon: <Download size={28} className="text-white" />,
    },
    {
      title: "Significant Speed Boost",
      description: "You can experience significantly faster parsing and downloading performance on Mac.",
      icon: <Zap size={28} className="text-white" />,
    },
    {
      title: "Direct Search",
      description: "In Private mode, simply type keywords in the search bar to find and download YouTube videos, no link pasting required.",
      icon: <ShieldCheck size={28} className="text-white" />,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-[#fdf9ff] via-[#fcfdfe] to-[#f9faff]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-[40px] font-bold text-[#161929] mb-4 tracking-[-1.2px]">
            Enhanced Video Download Features
          </h2>
          <p className="text-[18px] text-[#5f718a] leading-[29.25px]">
            Take full control of your downloading experience with a range of advanced tools designed for both convenience and performance.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-xl bg-[#528BFF] flex items-center justify-center mb-6 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-[18px] font-bold text-[#183b56] mb-3 tracking-[0.002px] leading-[1.5]">{item.title}</h3>
              <p className="text-[14px] text-[#5a7184] leading-[24px]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
