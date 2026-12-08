"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PROCESS_STAGES } from "@/data/portfolio";

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STAGES[activeIndex];

  const cycleStage = (dir: number) => {
    setActiveIndex(
      (prev) => (prev + dir + PROCESS_STAGES.length) % PROCESS_STAGES.length
    );
  };

  return (
    <section
      id="process"
      className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto border-t border-[#1F1B16]/8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-[#7B7266] mb-3">
            Design and drafting workflow
          </p>
          <h2 className="font-serif text-[2.25rem] sm:text-5xl md:text-[3.5rem] leading-[0.98] tracking-[-0.025em] text-[#1F1B16] mb-6 sm:mb-8">
            Four phases from survey to site
          </h2>

          {/* Mobile Fixed-Height Swipeable Photo Stage + Step Pills (prevents vertical layout jump on phones) */}
          <div className="lg:hidden mb-6">
            <motion.div
              className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EFE9DF] touch-pan-y"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -36) cycleStage(1);
                else if (info.offset.x > 36) cycleStage(-1);
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="92vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <div className="mt-3 flex items-center justify-between gap-2 font-mono text-xs text-[#5E554A] tabular-nums">
              <span className="truncate">{current.caption}</span>
              <span className="shrink-0 text-[#7B7266]">Swipe photo</span>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`h-10 rounded-lg font-mono text-xs tabular-nums transition-colors duration-150 ${
                      isActive
                        ? "bg-[#1F1B16] text-[#F7F4EE]"
                        : "bg-[#EFE9DF] text-[#5E554A]"
                    }`}
                  >
                    {stage.step}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl bg-[#FDFBF7] border border-[#1F1B16]/8 p-4">
              <h3 className="font-serif text-2xl text-[#1F1B16]">
                {current.title}
              </h3>
              <p className="mt-2 text-sm text-[#5E554A] leading-relaxed">
                {current.description}
              </p>
              <p className="mt-2.5 font-mono text-xs text-[#8B5E34]">
                Output: {current.deliverable}
              </p>
            </div>
          </div>

          {/* Desktop Numbered Accordion List (matching reference video 00:04–00:11) */}
          <div className="hidden lg:block space-y-4">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={stage.step}
                  className={`border-b border-[#1F1B16]/8 pb-4 ${
                    isActive ? "opacity-100" : "opacity-65 hover:opacity-100"
                  } transition-opacity duration-150`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="w-full text-left flex items-baseline gap-4 group cursor-pointer min-h-[44px]"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#7B7266] shrink-0">
                      {stage.step}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <span
                          className={`font-serif text-2xl md:text-[1.75rem] leading-tight transition-colors duration-150 ${
                            isActive ? "text-[#1F1B16]" : "text-[#5E554A]"
                          }`}
                        >
                          {stage.title}
                        </span>
                        <span className="font-mono text-xs text-[#7B7266] shrink-0">
                          {stage.phase}
                        </span>
                      </div>

                      {isActive && (
                        <div className="mt-3">
                          <p className="text-sm text-[#5E554A] leading-relaxed">
                            {stage.description}
                          </p>
                          <p className="mt-2 font-mono text-xs text-[#8B5E34]">
                            Output: {stage.deliverable}
                          </p>
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Sticky Visual Plate */}
        <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
          <div className="relative aspect-[4/3.8] w-full rounded-2xl overflow-hidden bg-[#EFE9DF]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  sizes="58vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-xs text-[#5E554A] tabular-nums">
            <span>{current.caption}</span>
            <span>{current.step} of 04</span>
          </div>
        </div>
      </div>
    </section>
  );
}
