"use client";

import { useState } from "react";
import { FAQS } from "@/data/portfolio";
import { Plus } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto border-t border-[#1F1B16]/8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-[#7B7266] mb-3">
            Practical answers
          </p>
          <h2 className="font-serif text-[2.25rem] sm:text-5xl md:text-[3.5rem] leading-[0.98] tracking-[-0.025em] text-[#1F1B16]">
            Drafting and design practicals
          </h2>
          <p className="mt-4 text-sm text-[#5E554A] leading-relaxed max-w-sm">
            Common questions on CAD file formats, standalone drafting support,
            and working together on residential or commercial interiors.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[#1F1B16]/8 border-t border-b border-[#1F1B16]/8">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-serif text-lg sm:text-xl md:text-2xl text-[#1F1B16] group-hover:text-[#5E554A] transition-colors duration-150 leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-lg border border-[#1F1B16]/15 flex items-center justify-center shrink-0 transition-[transform,background-color,color] duration-150 ${
                      isOpen
                        ? "bg-[#1F1B16] text-[#F7F4EE] rotate-45"
                        : "text-[#1F1B16]"
                    }`}
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                </button>

                {isOpen && (
                  <p className="pt-3 pr-4 sm:pr-10 text-sm text-[#5E554A] leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
