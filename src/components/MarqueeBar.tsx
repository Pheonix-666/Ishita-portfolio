"use client";

import { MARQUEE_ITEMS } from "@/data/portfolio";

export default function MarqueeBar() {
  const loop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="border-y border-[#1F1B16]/8 bg-[#F7F4EE] py-3 overflow-hidden">
      <div className="animate-marquee items-center">
        {loop.map((item, index) => (
          <div key={index} className="inline-flex items-center">
            <span className="font-mono text-xs text-[#5E554A] px-6 whitespace-nowrap">
              {item}
            </span>
            <span className="text-[#8B5E34] text-xs" aria-hidden="true">
              /
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
