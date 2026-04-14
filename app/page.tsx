import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBadges } from "@/components/TrustBadges";
import { SiteGridSection } from "@/components/SiteGridSection";
import {
  ResolutionsSection,
  TrimSection,
  PlaylistsSection,
  ExtensionSection,
  AdvancedToolsSection,
  EnhancedFeaturesSection,
} from "@/components/FeatureSections";
import { HowToSlider } from "@/components/HowToSlider";
import { ComparisonTable } from "@/components/ComparisonTable";
import { TechSpecs } from "@/components/TechSpecs";
import { Testimonials, FinalCTA, DownloadTips } from "@/components/Testimonials";
import { VideoDownloadTips, FAQ } from "@/components/HelpSections";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 scroll-smooth">
      <Navbar />
      <Hero />
      <TrustBadges />
      <SiteGridSection />
      <ResolutionsSection />
      <TrimSection />
      <PlaylistsSection />
      <ExtensionSection />
      <AdvancedToolsSection />
      <EnhancedFeaturesSection />
      <HowToSlider />
      <ComparisonTable />
      <TechSpecs />
      <Testimonials />
      <FinalCTA />
      <DownloadTips />
      <VideoDownloadTips />
      <FAQ />
      <Footer />
    </div>
  );
}
