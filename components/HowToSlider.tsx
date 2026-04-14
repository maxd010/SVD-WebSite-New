"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import Image from "next/image";

export const HowToSlider = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Paste the Link",
      subtitle: "Step 1",
      content: "Copy the video link and paste it into SurFast Video Downloader. The app will automatically parse the link and prepare the content for download.",
      features: ["Auto-link parsing", "Ready for download"],
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGRvd25sb2FkJTIwc29mdHdhcmUlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc1ODExNDM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Set Output Settings",
      subtitle: "Step 2",
      content: "Choose your preferred video format, resolution, and other options, then click Download to start the process.",
      features: ["Format & Resolution selection", "One-click start"],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBzY3JlZW4lMjBzb2Z0d2FyZXxlbnwxfHx8fDE3NzU4MTE0NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Check the Video",
      subtitle: "Step 3",
      content: "Once the download is complete, go to the Finished tab to locate and preview your video.",
      features: ["Easy file location", "Instant video preview"],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBzY3JlZW4lMjBzb2Z0d2FyZXxlbnwxfHx8fDE3NzU4MTE0NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const next = () => setActiveStep((prev) => (prev + 1) % steps.length);
  const prev = () => setActiveStep((prev) => (prev - 1 + steps.length) % steps.length);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-[40px] font-bold text-[#161929] mb-4 tracking-[-1.2px]">
            How to Use SurFast Video Downloader
          </h2>
          <p className="text-[18px] text-[#5f718a] leading-[29.25px] font-[400]">
            New to SurFast Video Downloader? Here&apos;s how to start downloading online videos in seconds. You can also access the lightbulb icon to use the global settings for faster downloads.
          </p>
        </div>

        <div className="relative max-w-8xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16 p-8">
            <div className="lg:w-1/2 w-full">
              <div className="rounded-[24px] overflow-hidden shadow-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  className="w-full h-auto aspect-video object-cover"
                />
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="inline-block px-4 py-1.5 bg-[#016cff] text-white text-[12px] font-[510] rounded-full mb-6 uppercase tracking-[1px]">
                {steps[activeStep].subtitle}
              </div>
              <h3 className="text-[32px] font-[590] text-[#161929] mb-6 leading-tight">
                {steps[activeStep].title}
              </h3>
              <p className="text-[18px] text-[#5f718a] leading-[28px] mb-8">
                {steps[activeStep].content}
              </p>
              <div className="grid grid-cols-1 gap-4">
                {steps[activeStep].features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-[#016cff]" />
                    <span className="text-[14px] text-[#4b5563] font-[510]">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-12">
            <button onClick={prev} aria-label="Previous step" className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all text-[#161929] shadow-sm">
              <ChevronLeft size={24} />
            </button>
            <button onClick={next} aria-label="Next step" className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all text-[#161929] shadow-sm">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
