"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "Download", href: "#download" },
    { name: "Supported Websites", href: "https://www.nablamind.com/support-center/website-list", external: true },
    { name: "Pricing", href: "https://www.nablamind.com/video-downloader/buy", external: true },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b",
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-gray-100/50 py-3 shadow-sm"
          : "bg-transparent border-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-[10px] group cursor-pointer">
          <Image src="/images/logo.png" alt="SurFast Logo" width={40} height={40} className="size-[40px]" />
          <div className="flex flex-col">
            <span className="text-[24px] font-[590] text-[#2e2e30] leading-[36px] tracking-tight">
              SurFast Video Downloader
            </span>
            <a
              href="https://www.nablamind.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-[510] tracking-[0.5px] text-[#90a1b9]"
            >
              by Nabla Mind
            </a>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.external ? "_blank" : "_self"}
              rel={link.external ? "noopener noreferrer" : ""}
              className="text-[14px] font-[510] text-[#4a5565] hover:text-[#155dfc] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 absolute top-full left-0 right-0 py-6 px-6 flex flex-col space-y-4 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.external ? "_blank" : "_self"}
              rel={link.external ? "noopener noreferrer" : ""}
              className="text-base font-[510] text-[#4a5565] hover:text-[#155dfc]"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
