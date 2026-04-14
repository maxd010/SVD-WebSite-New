"use client";

import React from "react";
import { motion } from "motion/react";
import {
  SiYoutube,
  SiTiktok,
  SiFacebook,
  SiX,
  SiInstagram,
  SiSoundcloud,
} from "@icons-pack/react-simple-icons";

export const SiteGridSection = () => {
  const sites = [
    {
      name: <a href="https://www.nablamind.com/youtube-downloader" className="hover:text-[#016CFF] transition-colors">YouTube Video Downloader</a>,
      description: (
        <>
          SurFast Video Downloader makes it easy to{" "}
          <a href="https://www.nablamind.com/video-download/how-to-download-youtube-videos-to-computer.html" className="text-[#016CFF] hover:underline">download videos from YouTube to PC</a>{" "}
          or Mac in your desired video resolution, up to 8K. Whenever you need to convert{" "}
          <a href="https://www.nablamind.com/youtube-to-mp4" className="text-[#016CFF] hover:underline">YouTube to MP4</a>, MP3, or another video/audio format, you can let it help.
        </>
      ),
      icon: <SiYoutube color="currentColor" className="text-[#FF0000]" size={32} />,
      bg: "bg-[#ffebeb]",
    },
    {
      name: <a href="https://www.nablamind.com/tiktok-downloader" className="hover:text-[#016CFF] transition-colors">TikTok Video Downloader</a>,
      description: (
        <>
          This fast video downloader works well for TikTok downloads, enabling you to{" "}
          <a href="https://www.nablamind.com/video-download/download-tiktok-videos-without-watermark.html" className="text-[#016CFF] hover:underline">download TikTok video without watermark</a>{" "}
          in HD, FHD, 2K, or higher. Even if you want to download TikTok videos that can&apos;t be saved, it will do you a favor.
        </>
      ),
      icon: <SiTiktok color="currentColor" className="text-black" size={32} />,
      bg: "bg-[#eef1f4]",
    },
    {
      name: <a href="https://www.nablamind.com/facebook-video-downloader" className="hover:text-[#016CFF] transition-colors">Facebook Video Downloader</a>,
      description: (
        <>
          This smooth downloader can successfully{" "}
          <a href="https://www.nablamind.com/video-download/download-facebook-video.html" className="text-[#016CFF] hover:underline">download Facebook videos</a>, reels, and more in your favorite format and quality, making it an ideal choice for{" "}
          <a href="https://www.nablamind.com/video-download/download-facebook-live-video.html" className="text-[#016CFF] hover:underline">downloading Facebook live videos</a>.
        </>
      ),
      icon: <SiFacebook color="currentColor" className="text-[#1877F2]" size={32} />,
      bg: "bg-[#ebf5ff]",
    },
    {
      name: <a href="https://www.nablamind.com/twitter-video-downloader" className="hover:text-[#016CFF] transition-colors">X Video Downloader</a>,
      description: (
        <>
          As a comprehensive{" "}
          <a href="https://www.nablamind.com/video-downloader-for-pc" className="text-[#016CFF] hover:underline">video downloader for PC</a>{" "}
          and Mac, this tool can help you effortlessly{" "}
          <a href="https://www.nablamind.com/video-download/download-twitter-video.html" className="text-[#016CFF] hover:underline">download X videos</a>, save Twitter GIFs, convert any{" "}
          <a href="https://www.nablamind.com/video-download/twitter-video-to-gif.html" className="text-[#016CFF] hover:underline">Twitter video to GIF</a>, and convert{" "}
          <a href="https://www.nablamind.com/video-download/twitter-to-mp3.html" className="text-[#016CFF] hover:underline">X videos to MP3</a>, as long as needed.
        </>
      ),
      icon: <SiX color="currentColor" className="text-slate-900" size={32} />,
      bg: "bg-[#f1f3f5]",
    },
    {
      name: <a href="https://www.nablamind.com/instagram-downloader" className="hover:text-[#016CFF] transition-colors">Instagram Downloader</a>,
      description: (
        <>
          Whenever you need to{" "}
          <a href="https://www.nablamind.com/video-download/download-instagram-video.html" className="text-[#016CFF] hover:underline">download Instagram videos</a>{" "}
          for offline watching, convert{" "}
          <a href="https://www.nablamind.com/video-download/instagram-to-mp4.html" className="text-[#016CFF] hover:underline">Instagram to MP4</a>{" "}
          for better compatibility, or{" "}
          <a href="https://www.nablamind.com/video-download/download-instagram-reel.html" className="text-[#016CFF] hover:underline">download Instagram Reels</a>{" "}
          for sharing, this tool can fulfill your needs perfectly.
        </>
      ),
      icon: <SiInstagram color="currentColor" className="text-[#E4405F]" size={32} />,
      bg: "bg-[#fff0f3]",
    },
    {
      name: <a href="https://www.nablamind.com/soundcloud-download" className="hover:text-[#016CFF] transition-colors">SoundCloud Downloader</a>,
      description: (
        <>
          Want to{" "}
          <a href="https://www.nablamind.com/audio-download/how-to-download-from-soundcloud.html" className="text-[#016CFF] hover:underline">download SoundCloud songs</a>{" "}
          and convert{" "}
          <a href="https://www.nablamind.com/soundcloud-to-mp3" className="text-[#016CFF] hover:underline">SoundCloud music to MP3</a>{" "}
          in high quality? Are you looking to{" "}
          <a href="https://www.nablamind.com/audio-download/soundcloud-playlist-downloader.html" className="text-[#016CFF] hover:underline">download a SoundCloud playlist</a>{" "}
          or album in bulk? Use our music downloader to save your favorite music right now!
        </>
      ),
      icon: <SiSoundcloud color="currentColor" className="text-[#FF3300]" size={32} />,
      bg: "bg-[#fff4eb]",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#FbFeFF] to-[#F8FaFF]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-[40px] font-bold mb-4 tracking-[-1.2px]">
            Download Online Videos from 1,000 Sites
          </h2>
          <p className="text-[18px] text-[#5f718a] leading-[29.25px] font-normal">
            SurFast Video Downloader lets you download videos from over 1,000 popular websites, including major video platforms like YouTube and TikTok, social networks like Facebook and X, as well as music sites like SoundCloud and Bandcamp. You can explore the full list of supported websites for more details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sites.map((site, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className={`flex flex-col p-10 rounded-[20px] bg-gradient-to-b ${site.bg} via-white to-white h-full`}
            >
              <div className="mb-8">{site.icon}</div>
              <h3 className="text-[20px] font-semibold text-[#183b56] mb-4 tracking-[0.002px] leading-[1.5]">
                {site.name}
              </h3>
              <div className="text-[16px] text-[#5a7184] leading-[28px] mb-6 flex-grow">
                {site.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
