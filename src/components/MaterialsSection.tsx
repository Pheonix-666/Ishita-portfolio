"use client";

import { useRef } from "react";
import Image from "next/image";
import { MATERIALS } from "@/data/portfolio";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function MaterialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: "left" | "right") => {
    if (!trackRef.current) return;
    const distance = dir === "left" ? -320 : 320;
    trackRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section
      id="materials"
      className="py-16 sm:py-20 md:py-28 border-t border-[#1F1B16]/8 overflow-hidden"
    >
      <div className="px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto text-center mb-10 sm:mb-12 md:mb-16">
        <p className="font-mono text-xs text-[#7B7266] mb-3">
          Material specification
        </p>
        <h2 className="font-serif text-[2.25rem] sm:text-5xl md:text-[3.75rem] leading-[0.98] tracking-[-0.025em] text-[#1F1B16]">
          Everything on the sample table
        </h2>
      </div>

      <div className="relative">
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-4 sm:gap-6 overflow-x-auto px-4 sm:px-6 md:px-8 scroll-smooth snap-x snap-mandatory"
        >
          {MATERIALS.map((mat) => (
            <article
              key={mat.code}
              className="snap-start shrink-0 w-[76vw] sm:w-[44vw] md:w-[27vw] lg:w-[22vw]"
            >
              <div className="relative aspect-[4/4.3] w-full rounded-xl overflow-hidden bg-[#EFE9DF]">
                <Image
                  src={mat.image}
                  alt={mat.name}
                  fill
                  sizes="(max-width: 640px) 76vw, (max-width: 1024px) 44vw, 24vw"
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
                {mat.application} — {mat.note}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 md:mt-12 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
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

          <span className="hidden sm:block font-mono text-xs text-[#7B7266] tabular-nums">
            06 core finishes
          </span>
        </div>
      </div>
    </section>
  );
}
