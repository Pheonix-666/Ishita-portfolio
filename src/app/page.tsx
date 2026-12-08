import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeBar from "@/components/MarqueeBar";
import EthosSection from "@/components/EthosSection";
import DraftingSection from "@/components/DraftingSection";
import MaterialsSection from "@/components/MaterialsSection";
import ProcessSection from "@/components/ProcessSection";
import ArchiveSection from "@/components/ArchiveSection";
import FaqSection from "@/components/FaqSection";
import InquirySection from "@/components/InquirySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1F1B16]">
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeBar />
        <EthosSection />
        <DraftingSection />
        <MaterialsSection />
        <ProcessSection />
        <ArchiveSection />
        <FaqSection />
        <InquirySection />
      </main>
      <Footer />
    </div>
  );
}
