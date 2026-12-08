"use client";

import Image from "next/image";
import { ABOUT_VIGNETTES, DESIGNER_PROFILE } from "@/data/portfolio";
import StampBadge from "./StampBadge";

const SOFTWARE_STACK = [
  "AutoCAD 2D",
  "Revit BIM",
  "SketchUp",
  "V-Ray",
  "Enscape",
  "3ds Max",
  "InDesign",
];

export default function EthosSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="font-mono text-xs text-[#7B7266] mb-3">
            About my practice
          </p>
          <h2 className="font-serif text-[2.25rem] sm:text-5xl md:text-[3.5rem] leading-[1.02] tracking-[-0.025em] text-[#1F1B16]">
            Design intuition paired with technical drafting discipline
          </h2>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base text-[#5E554A] leading-relaxed max-w-md">
            I am an interior designer and architectural drafter focused on
            translating spatial concepts into calm rooms that build cleanly on
            site—from furniture layout planning and 3D light studies to 2D CAD
            working drawings and joinery elevations.
          </p>

          <div className="mt-6 pt-5 border-t border-[#1F1B16]/8 max-w-md">
            <p className="font-mono text-xs text-[#7B7266] mb-3">
              Software and drafting workflow
            </p>
            <div className="flex flex-wrap gap-2">
              {SOFTWARE_STACK.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1.5 rounded-md bg-[#EFE9DF] border border-[#1F1B16]/8 font-mono text-xs text-[#1F1B16]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <StampBadge
              size={76}
              centerLabel="IT"
              text="SPACE PLANNING • CAD DRAFTING • "
            />
            <a
              href={DESIGNER_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#1F1B16] hover:text-[#8B5E34] underline underline-offset-4 transition-colors duration-150 py-2"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>

        {/* 2-Column Staggered Editorial Collage on mobile & desktop (matching video 00:22–00:25) */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-3.5 sm:gap-6 md:gap-8">
          {ABOUT_VIGNETTES.map((card, idx) => (
            <figure
              key={card.code}
              className={`${idx % 2 === 1 ? "mt-6 sm:mt-0" : ""} ${card.offset}`}
            >
              <div
                className={`relative ${card.aspect} w-full rounded-xl overflow-hidden bg-[#EFE9DF]`}
              >
                <Image
                  src={card.image}
                  alt={card.code}
                  fill
                  sizes="(max-width: 640px) 46vw, 35vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 font-mono text-[11px] sm:text-xs text-[#5E554A] tabular-nums leading-snug">
                {card.code}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
