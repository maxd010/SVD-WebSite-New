import React from "react";
import { Monitor, Star, ShieldCheck, Zap } from "lucide-react";
import { SiApple } from "@icons-pack/react-simple-icons";

export const Testimonials = () => {
  const reviews = [
    {
      name: "Flávio Croffi",
      role: "Content Creator",
      text: "The application is extremely easy to use and makes life much easier. Both to use the tool professionally and personally. Video editors and social media users will love it!",
      rating: 5,
    },
    {
      name: "Loporchio Massimiliano",
      role: "Freelance Designer",
      text: "The software is easy to use, clean and simple interface. It works well for downloading many videos from YouTube, you can choose from different video quality options. You can also download subtitles, embedded or separate files, a very useful option.",
      rating: 5,
    },
    {
      name: "Mark Ohler",
      role: "Video Editor",
      text: "This is one of the best yet after using many downloaders over the years. I had some inquiries that the team worked to resolve quickly, with great and speedy communication.",
      rating: 5,
    },
    {
      name: "Glen LIM",
      role: "Student",
      text: "This product is highly effective and user-friendly. Its stability and ease of use are significant time-savers. The streamlined workflow, eliminating the need for multiple tab switching, reduces download times by at least 50% compared to a previous app I was using.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-[#f8fbfe]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-[40px] font-bold text-[#161929] mb-4 tracking-[-1.2px]">
            What Our Users Are Saying
          </h2>
          <p className="text-[18px] text-[#5f718a] leading-[29.25px] font-[400]">
            Join thousands of happy users who rely on SurFast every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="p-10 rounded-[20px] bg-white border border-gray-100 flex flex-col h-full">
              <p className="text-[16px] leading-[28px] mb-8 flex-grow">&ldquo;{review.text}&rdquo;</p>
              <div>
                <div className="text-[18px] font-[590] text-[#183b56]">{review.name}</div>
                <div className="flex gap-1 mt-2">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-[#FACC15] text-[#F5C400]" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FinalCTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-[#161929] rounded-[32px] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#2D38FF] to-[#2866EE] pointer-events-none"></div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-[40px] md:text-[56px] font-bold text-white mb-6 leading-tight tracking-[-1.5px]">
              Ready to Download Videos—<span className="text-[#FFF49D]">Fast, Safely,</span> and Your Way?
            </h2>
            <p className="text-[18px] md:text-[20px] text-[#94a3b8] mb-12 max-w-2xl mx-auto">
              No ads, no malware, no limits. Start your free trial today and experience the fastest video downloader on the market.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="bg-[#3DAEFF] text-white px-10 py-5 rounded-[15px] font-[510] text-[20px] hover:bg-[#23A3FF] transition-all min-w-[240px] flex items-center justify-center gap-3">
                <Monitor size={22} />
                Download for Win
              </button>
              <button className="bg-white text-[#2B303C] px-10 py-5 rounded-[15px] font-[510] text-[20px] hover:bg-white/80 transition-all min-w-[240px] flex items-center justify-center gap-3">
                <SiApple size={22} />
                Download for Mac
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const DownloadTips = () => {
  const tips = [
    { title: "One-click download from Chrome Extension", icon: <ShieldCheck size={18} className="text-[#016cff]" /> },
    { title: "Batch download full playlists and channels", icon: <Zap size={18} className="text-[#016cff]" /> },
    { title: "Safe and ad-free experience", icon: <ShieldCheck size={18} className="text-[#016cff]" /> },
  ];

  return (
    <section className="pb-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 py-10 border-t border-gray-100">
          {tips.map((tip, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#f0f7ff] flex items-center justify-center">{tip.icon}</div>
              <span className="text-[14px] font-[510] text-[#4b5563]">{tip.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
