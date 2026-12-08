"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { DESIGNER_PROFILE } from "@/data/portfolio";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="pt-24 sm:pt-28 md:pt-32 pb-12 md:pb-16 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto"
    >
      {/* Calm Centered Editorial Title Block (matching reference video 00:20) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center max-w-3xl mx-auto"
      >
        <p className="font-mono text-xs text-[#7B7266] mb-3">
          Interior designer and architectural drafter
        </p>

        <h1 className="font-serif text-[clamp(3rem,10.5vw,7rem)] leading-[0.95] tracking-[-0.03em] text-[#1F1B16] font-normal">
          {DESIGNER_PROFILE.name}
        </h1>

        <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#5E554A] max-w-xl leading-relaxed">
          {DESIGNER_PROFILE.tagline}
        </p>

        {/* At most two actions, outside the visual */}
        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#drafting"
            className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#1F1B16] text-[#F7F4EE] text-sm font-medium hover:bg-[#8B5E34] transition-colors duration-150"
          >
            Inspect CAD sheets
          </a>
          <a
            href="#archive"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#EFE9DF] border border-[#1F1B16]/10 text-[#1F1B16] text-sm font-medium hover:bg-[#E7DFD2] transition-colors duration-150"
          >
            <span>View work</span>
            <ArrowDownRight className="w-4 h-4 text-[#5E554A]" strokeWidth={1.5} />
          </a>
        </div>
      </motion.div>

      {/* Clean Uncluttered Full-Bleed Architectural Frame */}
      <div className="mt-10 sm:mt-12 relative rounded-2xl overflow-hidden bg-[#EFE9DF] border border-[#1F1B16]/8 shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
        <div className="relative aspect-[4/3.6] sm:aspect-[16/10] md:aspect-[16/8.2] w-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-full object-cover"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Subtle Bottom Baseline Row (matching video 00:20) */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-[#7B7266]">
        <span>AutoCAD, Revit, SketchUp, V-Ray</span>
        <a
          href={DESIGNER_PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#5E554A] hover:text-[#1F1B16] underline underline-offset-4 transition-colors duration-150 py-1"
        >
          LinkedIn — Ishita Tiwari
        </a>
        <a
          href="#about"
          className="hidden sm:inline hover:text-[#1F1B16] transition-colors duration-150"
        >
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
