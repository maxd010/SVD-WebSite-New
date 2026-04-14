import React from "react";
import { Check, X } from "lucide-react";

export const ComparisonTable = () => {
  const features = [
    { name: "Video/Audio Download", trial: "3 Items", pro: "Unlimited" },
    { name: "Bulk Download", trial: "Up to 3 items", pro: "Unlimited" },
    { name: "Highest Video Quality", trial: "720p", pro: "Up to 8K" },
    { name: "Subtitle Download", trial: "5 Items", pro: "Unlimited" },
    { name: "Trim & Download", trial: true, pro: true },
    { name: "Thumbnail Download", trial: false, pro: true },
    { name: "Playlist/Channel Download", trial: false, pro: true },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#E9F1FF] via-[#E9F1FF] to-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-[40px] font-bold text-[#161929] mb-4 tracking-[-1.2px]">
            Upgrade When You&apos;re Ready
          </h2>
          <p className="text-[18px] text-[#5f718a] leading-[29.25px] font-[400]">
            Compare plans and choose the perfect fit for your video download needs.
          </p>
        </div>

        <div className="max-w-6xl mx-auto bg-white rounded-[32px] border border-gray-100 overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.05)]">
          <div className="grid grid-cols-3 bg-gray-50/50 border-b border-gray-100">
            <div className="p-4"></div>
            <div className="py-4 px-8 text-center border-l border-gray-100">
              <h3 className="text-[24px] font-bold text-[#161929]">Free Trial</h3>
            </div>
            <div className="py-4 px-8 text-center bg-[#016cff]/5 border-l border-gray-100">
              <h3 className="text-[24px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#544EFF] to-[#4188FA]">PRO Version</h3>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {features.map((f, i) => (
              <div key={i} className="grid grid-cols-3 hover:bg-gray-50/30 transition-colors">
                <div className="py-4 px-8 text-[16px] font-[510] text-[#183b56] flex items-center">{f.name}</div>
                <div className="py-4 px-8 text-center border-l border-gray-100 flex items-center justify-center text-[#5a7184]">
                  {typeof f.trial === "boolean" ? (
                    f.trial ? <Check size={20} className="text-[#2F9E44]" /> : <X size={20} className="text-[#E03131]" />
                  ) : f.trial}
                </div>
                <div className="py-4 px-8 text-center border-l border-gray-100 bg-[#016cff]/[0.02] flex items-center justify-center text-[#161929] font-[510]">
                  {typeof f.pro === "boolean" ? (
                    f.pro ? <Check size={20} className="text-[#2F9E44]" /> : <X size={20} className="text-[#E03131]" />
                  ) : f.pro}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 bg-gray-50/50 border-t border-gray-100">
            <div className="p-8"></div>
            <div className="py-6 text-center border-l border-gray-100">
              <button className="text-[#016cff] font-medium hover:underline">Try for Free</button>
            </div>
            <div className="py-6 text-center bg-[#016cff] border-l border-gray-100">
              <a href="https://www.nablamind.com/video-downloader/buy" className="text-white font-medium text-[18px] block w-full">
                See Pricing
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
