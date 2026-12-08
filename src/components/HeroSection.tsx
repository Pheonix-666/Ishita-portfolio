"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Pause, Play } from "lucide-react";
import { DESIGNER_PROFILE } from "@/data/portfolio";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="pt-28 sm:pt-32 md:pt-36 pb-12 md:pb-16 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center max-w-3xl mx-auto"
      >
        <p className="font-mono text-xs text-[#7B7266] mb-3">
          Interior designer and architectural drafter
        </p>

        <h1 className="font-serif text-[clamp(2.9rem,11vw,7rem)] leading-[0.95] tracking-[-0.03em] text-[#1F1B16] font-normal">
          {DESIGNER_PROFILE.name}
        </h1>

        <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#5E554A] max-w-xl leading-relaxed">
          {DESIGNER_PROFILE.tagline}
        </p>

        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
          <a
            href="#drafting"
            className="flex-1 sm:flex-none inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#1F1B16] text-[#F7F4EE] text-sm font-medium hover:bg-[#8B5E34] transition-colors duration-150"
          >
            Inspect CAD sheets
          </a>
          <a
            href="#archive"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#EFE9DF] border border-[#1F1B16]/10 text-[#1F1B16] text-sm font-medium hover:bg-[#E7DFD2] transition-colors duration-150"
          >
            <span>View work</span>
            <ArrowDownRight className="w-4 h-4 text-[#5E554A]" strokeWidth={1.5} />
          </a>
        </div>
      </motion.div>

      {/* Clean Uncluttered Full-Bleed Architectural Reel */}
      <div className="mt-8 sm:mt-12 relative rounded-2xl overflow-hidden bg-[#EFE9DF] border border-[#1F1B16]/8 shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
        <div className="relative aspect-[4/3.6] sm:aspect-[16/10] md:aspect-[16/8.2] w-full">
          <video
            ref={videoRef}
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

      {/* Interactive Baseline Control Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#7B7266]">
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause interior reel" : "Play interior reel"}
          className="inline-flex items-center gap-2 text-[#5E554A] hover:text-[#1F1B16] transition-colors duration-150 cursor-pointer py-1"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" strokeWidth={1.5} />
          ) : (
            <Play className="w-3.5 h-3.5" strokeWidth={1.5} />
          )}
          <span>{isPlaying ? "Pause reel" : "Play reel"}</span>
        </button>

        <a
          href={DESIGNER_PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#5E554A] hover:text-[#1F1B16] underline underline-offset-4 transition-colors duration-150 py-1"
        >
          LinkedIn — Ishita Tiwari
        </a>

        <span className="hidden sm:inline">AutoCAD, Revit, SketchUp, V-Ray</span>
      </div>
    </section>
  );
}
