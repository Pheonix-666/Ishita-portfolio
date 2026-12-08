"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PROCESS_STAGES } from "@/data/portfolio";

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STAGES[activeIndex];

  return (
    <section
      id="process"
      className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto border-t border-[#1F1B16]/8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-[#7B7266] mb-3">
            Design and drafting workflow
          </p>
          <h2 className="font-serif text-[2.25rem] sm:text-5xl md:text-[3.5rem] leading-[0.98] tracking-[-0.025em] text-[#1F1B16] mb-8 sm:mb-10">
            Four phases from survey to site
          </h2>

          {/* Clean list matching reference video (00:04–00:11) */}
          <div className="space-y-4">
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

                          {/* Mobile-inline clean photo */}
                          <div className="lg:hidden mt-4">
                            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EFE9DF]">
                              <Image
                                src={stage.image}
                                alt={stage.title}
                                fill
                                sizes="92vw"
                                className="object-cover"
                              />
                            </div>
                            <p className="mt-2 font-mono text-xs text-[#5E554A]">
                              {stage.caption}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Uncluttered Desktop Visual Plate (matching video 00:08–00:11) */}
        <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24">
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
