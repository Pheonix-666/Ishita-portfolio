"use client";

import Image from "next/image";
import StampBadge from "./StampBadge";
import { DESIGNER_PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[#1F1B16]/8 bg-[#F7F4EE] pt-8 sm:pt-10 pb-8 overflow-hidden">
      {/* Giant Marquee Wordmark (matching video 00:17) */}
      <div className="border-b border-[#1F1B16]/8 pb-6 sm:pb-8 overflow-hidden">
        <div className="animate-marquee items-center">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="inline-flex items-center gap-6 sm:gap-10 px-4 md:px-6"
            >
              <span className="font-serif text-[clamp(2.5rem,9vw,6.5rem)] leading-none tracking-[-0.03em] text-[#1F1B16] whitespace-nowrap">
                {DESIGNER_PROFILE.name}
              </span>
              <StampBadge
                size={60}
                centerLabel="IT"
                text="INTERIOR DESIGN • CAD DRAFTING • "
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 pt-10 sm:pt-12 md:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5 flex flex-col justify-between gap-7 sm:gap-8">
            <div>
              <p className="font-serif text-2xl md:text-3xl text-[#1F1B16] leading-snug">
                Interior design, space planning, and technical CAD drafting
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={DESIGNER_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-10 px-4 rounded-lg bg-[#1F1B16] text-[#F7F4EE] text-sm font-medium hover:bg-[#8B5E34] transition-colors duration-150"
                >
                  LinkedIn profile
                </a>
                <a
                  href="#drafting"
                  className="inline-flex items-center justify-center h-10 px-4 rounded-lg bg-[#EFE9DF] text-[#1F1B16] text-sm font-medium hover:bg-[#E7DFD2] transition-colors duration-150"
                >
                  Inspect CAD plates
                </a>
              </div>
            </div>

            <div>
              <div className="relative w-full max-w-[230px] h-36 rounded-xl overflow-hidden bg-[#EFE9DF]">
                <Image
                  src="/img2.jpg"
                  alt="Joinery and stone material detail"
                  fill
                  sizes="230px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 font-mono text-xs text-[#5E554A]">
                Concept to working drawings
              </p>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            <div>
              <h3 className="font-serif text-lg text-[#1F1B16] mb-3">
                Disciplines
              </h3>
              <ul className="space-y-1.5 text-sm text-[#5E554A]">
                <li>Interior design</li>
                <li>2D CAD drafting</li>
                <li>Space planning</li>
                <li>Millwork detailing</li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#1F1B16] mb-3">
                Software
              </h3>
              <ul className="space-y-1.5 text-sm text-[#5E554A]">
                <li>AutoCAD 2D and MEP</li>
                <li>Revit Architecture</li>
                <li>SketchUp and V-Ray</li>
                <li>3ds Max and InDesign</li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#1F1B16] mb-3">
                Connect
              </h3>
              <ul className="space-y-1.5 text-sm text-[#5E554A]">
                <li>
                  <a
                    href={DESIGNER_PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1F1B16] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#inquiry"
                    className="hover:text-[#1F1B16] transition-colors"
                  >
                    Project brief
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#1F1B16] mb-3">
                Sections
              </h3>
              <ul className="space-y-1.5 text-sm text-[#5E554A]">
                <li>
                  <a href="#about" className="hover:text-[#1F1B16] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#drafting" className="hover:text-[#1F1B16] transition-colors">
                    CAD drafting
                  </a>
                </li>
                <li>
                  <a href="#archive" className="hover:text-[#1F1B16] transition-colors">
                    Archive
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#1F1B16] transition-colors">
                    Workflow
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-14 pt-6 border-t border-[#1F1B16]/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-[#7B7266]">
          <span>
            © {new Date().getFullYear()} {DESIGNER_PROFILE.name} — Interior design
            and drafting portfolio
          </span>
          <span>Concept, 2D CAD, and 3D visualization</span>
        </div>
      </div>
    </footer>
  );
}
