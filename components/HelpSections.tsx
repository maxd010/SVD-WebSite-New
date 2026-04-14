"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

const FAQ_DATA = [
  {
    question: "Is SurFast Video Downloader safe?",
    answer: "Yes. SurFast Video Downloader passes major antivirus scans and is distributed through trusted software platforms. These platforms have strict security requirements for any software they feature, so you can download and install with confidence.",
  },
  {
    question: "Is SurFast Video Downloader free?",
    answer: "We offer three free downloads so you can try the app risk-free. After that, it's a paid application. If you like it, you can choose a monthly, yearly, or lifetime license. Each license key works on up to three PCs or Macs.",
  },
  {
    question: "How do I use the SurFast Video Downloader browser extension?",
    answer: "The SurFast Video Downloader Helper is a Chrome extension that works only after you've installed the main desktop app. Once both are set up, you can right-click any supported video on a webpage and download it directly.",
  },
  {
    question: "What's the official website for SurFast Video Downloader?",
    answer: "SurFast Video Downloader is developed by Nabla Mind. You can find the official download and support information on our website.",
  },
  {
    question: "How do I download a video from a website that doesn't allow downloading?",
    answer: "Most websites don't provide a built-in download button. But if the site is on SurFast's supported list, simply copy the video's URL and paste it into the app. The software will handle the rest.",
  },
];

const TIPS_DATA = [
  { title: "How to Download YouTube Video on All Kinds of Devices", url: "https://www.nablamind.com/video-download/download-youtube-videos.html" },
  { title: "How to Download YouTube Short Videos in Every Way", url: "https://www.nablamind.com/video-download/download-youtube-short-videos.html" },
  { title: "xHamster Downloader", url: "https://www.nablamind.com/xhamster-downloader" },
  { title: "Convert YouTube to MP3 in 2026", url: "https://www.nablamind.com/youtube-to-mp3" },
  { title: "FapHouse Video Downloader", url: "https://www.nablamind.com/faphouse-video-downloader" },
  { title: "Pornhub Video Downloader", url: "https://www.nablamind.com/pornhub-downloader" },
  { title: "SpankBang Downloader", url: "https://www.nablamind.com/spankbang-downloader" },
  { title: "Redtube Downloader", url: "https://www.nablamind.com/redtube-downloader" },
  { title: "XNXX Video Downloader", url: "https://www.nablamind.com/xnxx-downloader" },
  { title: "How to Download YouTube Videos by Changing URL: New", url: "https://www.nablamind.com/video-download/how-to-download-youtube-videos-by-changing-url.html" },
  { title: "YouTube Clip Downloader", url: "https://www.nablamind.com/youtube-clipper" },
  { title: "Erome Downloader", url: "https://www.nablamind.com/erome-downloader" },
  { title: "Download Facebook Reels Videos: Full Guide", url: "https://www.nablamind.com/video-download/download-facebook-reels-video.html" },
  { title: "Eporner Downloader", url: "https://www.nablamind.com/eporner-downloader" },
  { title: "ThisVid Downloader", url: "https://www.nablamind.com/thisvid-downloader" },
  { title: "Download Facebook Video to Computer: 3 Types of Tools", url: "https://www.nablamind.com/video-download/download-facebook-video-to-computer.html" },
  { title: "TXXX Downloader", url: "https://www.nablamind.com/txxx-downloader" },
  { title: "YouPorn Downloader", url: "https://www.nablamind.com/youporn-downloader" },
];

export const VideoDownloadTips = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-[40px] font-[590] text-center text-[#161929] mb-4 tracking-[-1.2px]">
            Popular Video Download Tips
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-32">
          {TIPS_DATA.map((tip, index) => (
            <a
              key={index}
              href={tip.url}
              className="group flex items-center justify-between py-4 border-b border-gray-100 hover:border-[#016CFF]/30 transition-colors"
            >
              <span className="text-[16px] text-[#4b5563] group-hover:text-[#016CFF] transition-colors font-[510] line-clamp-1">
                {tip.title}
              </span>
              <ArrowRight size={14} className="text-[#94a3b8] group-hover:text-[#016CFF] transition-transform group-hover:translate-x-1 shrink-0 ml-2" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[#f8fbfe]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-[40px] font-[590] text-[#161929] mb-6 tracking-[-1.2px] leading-[1.2]">
              Frequently Asked Questions
            </h2>
            <p className="text-[18px] text-[#5f718a] font-[400] leading-[28px]">
              Not sure how something works in SurFast Video Downloader? Check below for answers to the most frequently asked questions.
            </p>
          </div>

          <div className="lg:w-2/3 space-y-4">
            {FAQ_DATA.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className="bg-white border border-gray-100 rounded-[16px] overflow-hidden transition-shadow hover:shadow-sm">
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50/30 transition-colors"
                  >
                    <span className="text-[18px] font-[510] text-[#161929] pr-8 leading-[1.4]">{item.question}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? "bg-[#016CFF]/10 text-[#016CFF]" : "bg-gray-50 text-[#94a3b8]"}`}>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-[16px] leading-[28px] text-[#5f718a] font-[400] border-t border-gray-50 pt-4">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
