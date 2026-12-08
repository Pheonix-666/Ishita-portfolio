"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MATERIALS } from "@/data/portfolio";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function MaterialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(false);

  const scrollByAmount = (dir: "left" | "right") => {
    const nextIdx =
      dir === "left"
        ? Math.max(0, selectedIdx - 1)
        : Math.min(MATERIALS.length - 1, selectedIdx + 1);
    setSelectedIdx(nextIdx);
    if (!trackRef.current) return;
    const distance = dir === "left" ? -300 : 300;
    trackRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  const activeMaterial = MATERIALS[selectedIdx];

  return (
    <section
      id="materials"
      className="py-16 sm:py-20 md:py-28 border-t border-[#1F1B16]/8 overflow-hidden"
    >
      <div className="px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto text-center mb-10 sm:mb-12">
        <p className="font-mono text-xs text-[#7B7266] mb-3">
          Material specification
        </p>
        <h2 className="font-serif text-[2.25rem] sm:text-5xl md:text-[3.75rem] leading-[0.98] tracking-[-0.025em] text-[#1F1B16]">
          Everything on the sample table
        </h2>
        <p className="mt-3 text-sm text-[#5E554A]">
          Tap any sample to inspect thickness, finish, and drawing callout
        </p>
      </div>

      <div className="relative">
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-4 sm:gap-6 overflow-x-auto px-4 sm:px-6 md:px-8 scroll-smooth snap-x snap-mandatory"
        >
          {MATERIALS.map((mat, idx) => {
            const isSelected = inspectorOpen && selectedIdx === idx;
            return (
              <article
                key={mat.code}
                className="snap-start shrink-0 w-[74vw] sm:w-[44vw] md:w-[27vw] lg:w-[22vw]"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIdx(idx);
                    setInspectorOpen(true);
                  }}
                  aria-pressed={isSelected}
                  className={`w-full text-left cursor-pointer group focus:outline-none`}
                >
                  <div
                    className={`relative aspect-[4/4.2] w-full rounded-xl overflow-hidden bg-[#EFE9DF] border transition-colors duration-150 ${
                      isSelected ? "border-[#8B5E34]" : "border-[#1F1B16]/8"
                    }`}
                  >
                    <Image
                      src={mat.image}
                      alt={mat.name}
                      fill
                      sizes="(max-width: 640px) 74vw, (max-width: 1024px) 44vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs text-[#7B7266] tabular-nums">
                      {mat.code}
                    </span>
                    <span className="text-sm font-medium text-[#1F1B16]">
                      {mat.name}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5E554A] leading-relaxed">
                    {mat.application}
                  </p>
                </button>
              </article>
            );
          })}
        </div>

        {/* Interactive Material Spec Drawer */}
        <AnimatePresence>
          {inspectorOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto"
            >
              <div className="rounded-xl bg-[#FDFBF7] border border-[#1F1B16]/10 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
                  <div>
                    <span className="font-mono text-xs text-[#7B7266] block">
                      Material {activeMaterial.code}
                    </span>
                    <span className="font-serif text-2xl text-[#1F1B16]">
                      {activeMaterial.name}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#7B7266] block">
                      Thickness and finish
                    </span>
                    <span className="text-sm text-[#1F1B16]">
                      {activeMaterial.thickness} — {activeMaterial.finish}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#7B7266] block">
                      Specification note
                    </span>
                    <span className="text-sm text-[#5E554A]">
                      {activeMaterial.note}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectorOpen(false)}
                  aria-label="Close material specification"
                  className="self-end sm:self-center w-9 h-9 rounded-lg border border-[#1F1B16]/15 flex items-center justify-center text-[#1F1B16] hover:bg-[#EFE9DF] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 sm:mt-10 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount("left")}
              aria-label="Scroll materials left"
              className="w-11 h-11 rounded-lg border border-[#1F1B16]/15 flex items-center justify-center text-[#1F1B16] hover:bg-[#EFE9DF] transition-colors duration-150 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("right")}
              aria-label="Scroll materials right"
              className="w-11 h-11 rounded-lg border border-[#1F1B16]/15 flex items-center justify-center text-[#1F1B16] hover:bg-[#EFE9DF] transition-colors duration-150 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <a
            href="#process"
            className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-[#1F1B16] text-[#F7F4EE] text-sm font-medium hover:bg-[#8B5E34] transition-colors duration-150"
          >
            Explore workflow
          </a>

          <span className="font-mono text-xs text-[#7B7266] tabular-nums">
            0{selectedIdx + 1} / 0{MATERIALS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
