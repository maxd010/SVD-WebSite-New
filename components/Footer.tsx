import React from "react";
import Image from "next/image";
import { SiFacebook, SiX, SiYoutube, SiGithub } from "@icons-pack/react-simple-icons";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-[10px] mb-6">
              <Image src="/images/logo.png" alt="SurFast Logo" width={32} height={32} className="size-[32px]" />
              <span className="text-[20px] font-[590] text-[#2e2e30] tracking-tight">SurFast Video Downloader</span>
            </div>
            <p className="text-[14px] text-[#5f718a] leading-[24px] mb-8 font-[400]">
              The fastest and most reliable video downloader for Windows and Mac. Download from 1,000+ sites in up to 8K resolution.
            </p>
            <div className="flex gap-4">
              {[SiX, SiFacebook, SiYoutube, SiGithub].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#016cff] hover:text-white transition-all">
                  <Icon size={18} color="currentColor" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[16px] font-[590] text-[#161929] mb-8">Product</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">Download</a></li>
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">Pricing</a></li>
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">How to Use</a></li>
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">Release Notes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[16px] font-[590] text-[#161929] mb-8">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">Support Center</a></li>
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">Refund Policy</a></li>
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">License Agreement</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[16px] font-[590] text-[#161929] mb-8">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">About Nabla Mind</a></li>
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-[14px] text-[#5f718a] hover:text-[#016cff] transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 text-center">
          <p className="text-[14px] text-[#94a3b8] font-[400]">
            Copyright © {currentYear} Nabla Mind. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
