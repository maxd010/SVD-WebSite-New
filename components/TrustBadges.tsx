import React from "react";
import { CheckCircle2 } from "lucide-react";

export const TrustBadges = () => {
  const trustBadges = [
    { label: "Extension Integration" },
    { label: "Multi-Platform Support" },
    { label: "Simple Clipping" },
    { label: "8K Downloads" },
    { label: "15+ Formats" },
  ];

  return (
    <section className="bg-white py-6 relative z-20 border border-b border-[#e5f0ff]">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
          {trustBadges.map((badge, i) => (
            <div key={i} className="flex items-center gap-3 px-6 py-4 bg-white">
              <div className="p-2.5 bg-[#edf2ff] rounded-[13px] text-[#3278ff]">
                <CheckCircle2 size={20} className="text-blue-500" />
              </div>
              <span className="text-[16px] font-[510] text-[#183b56]">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
