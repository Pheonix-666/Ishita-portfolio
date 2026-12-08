"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import StampBadge from "./StampBadge";
import { DESIGNER_PROFILE } from "@/data/portfolio";

export default function InquirySection() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("Full interior design and CAD");
  const [timeline, setTimeline] = useState("Immediate / this month");
  const [note, setNote] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="inquiry"
      className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto border-t border-[#1F1B16]/8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs text-[#7B7266] mb-3">
            Collaborate or hire
          </p>
          <h2 className="font-serif text-[2.25rem] sm:text-5xl md:text-[3.5rem] leading-[0.98] tracking-[-0.025em] text-[#1F1B16]">
            Start a project or drafting brief
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5E554A] leading-relaxed max-w-md">
            Available for residential and commercial interior design,
            freelance AutoCAD or Revit drafting sets, and studio collaborations.
          </p>

          {submitted ? (
            <div className="mt-8 p-6 rounded-xl bg-[#EFE9DF] border border-[#1F1B16]/10">
              <p className="font-mono text-xs text-[#8B5E34]">
                Brief noted
              </p>
              <h3 className="font-serif text-3xl text-[#1F1B16] mt-2">
                Thank you, {name}
              </h3>
              <p className="mt-2 text-sm text-[#5E554A] leading-relaxed">
                Your brief ({scope} — {timeline}) is logged locally. For direct
                floorplan sharing, connect on{" "}
                <a
                  href={DESIGNER_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 text-[#1F1B16]"
                >
                  LinkedIn
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setNote("");
                }}
                className="mt-4 text-sm font-medium underline underline-offset-4 text-[#1F1B16] cursor-pointer py-1"
              >
                Edit brief
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="inq-name"
                  className="block font-mono text-xs text-[#5E554A]"
                >
                  Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or studio"
                  className="w-full bg-transparent border-b border-[#1F1B16]/20 focus:border-[#1F1B16] outline-none py-2.5 text-base md:text-sm text-[#1F1B16] placeholder:text-[#7B7266] transition-colors duration-150 rounded-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-email"
                  className="block font-mono text-xs text-[#5E554A]"
                >
                  Email
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full bg-transparent border-b border-[#1F1B16]/20 focus:border-[#1F1B16] outline-none py-2.5 text-base md:text-sm text-[#1F1B16] placeholder:text-[#7B7266] transition-colors duration-150 rounded-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="inq-scope"
                    className="block font-mono text-xs text-[#5E554A]"
                  >
                    Scope
                  </label>
                  <select
                    id="inq-scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="w-full bg-transparent border-b border-[#1F1B16]/20 focus:border-[#1F1B16] outline-none py-2.5 text-base md:text-sm text-[#1F1B16] transition-colors duration-150 rounded-none"
                  >
                    <option value="Full interior design and CAD">
                      Full interior design and CAD
                    </option>
                    <option value="2D CAD working drawings">
                      2D CAD working drawings
                    </option>
                    <option value="Millwork and joinery detailing">
                      Millwork and joinery detailing
                    </option>
                    <option value="3D modeling and material board">
                      3D modeling and material board
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-timeline"
                    className="block font-mono text-xs text-[#5E554A]"
                  >
                    Timeline
                  </label>
                  <input
                    id="inq-timeline"
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full bg-transparent border-b border-[#1F1B16]/20 focus:border-[#1F1B16] outline-none py-2.5 text-base md:text-sm text-[#1F1B16] transition-colors duration-150 rounded-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-note"
                  className="block font-mono text-xs text-[#5E554A]"
                >
                  Project details
                </label>
                <input
                  id="inq-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="2BHK layout, RCP, and kitchen joinery elevations"
                  className="w-full bg-transparent border-b border-[#1F1B16]/20 focus:border-[#1F1B16] outline-none py-2.5 text-base md:text-sm text-[#1F1B16] placeholder:text-[#7B7266] transition-colors duration-150 rounded-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="w-full sm:w-auto h-11 px-6 rounded-lg bg-[#1F1B16] text-[#F7F4EE] text-sm font-medium hover:bg-[#8B5E34] transition-colors duration-150 cursor-pointer"
                >
                  Send brief
                </button>
                <a
                  href={DESIGNER_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center sm:text-left text-sm text-[#5E554A] hover:text-[#1F1B16] underline underline-offset-4 py-1"
                >
                  Message on LinkedIn
                </a>
              </div>
            </form>
          )}
        </div>

        <div className="lg:col-span-6 relative">
          <div className="hidden md:block absolute -left-10 top-8 z-20">
            <StampBadge
              size={84}
              centerLabel="IT"
              text="ISHITA TIWARI • DESIGN & DRAFTING • "
            />
          </div>

          <div className="relative aspect-[4/3.6] sm:aspect-[4/4.5] w-full rounded-2xl overflow-hidden bg-[#EFE9DF]">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
              alt="Interior dining room and warm architectural glazing"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
