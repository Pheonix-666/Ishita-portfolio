"use client";

import { useState, useEffect } from "react";
import { DESIGNER_PROFILE, NAV_LINKS } from "@/data/portfolio";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const CHAPTERS = [
  { id: "top", label: "01 Intro" },
  { id: "about", label: "02 Practice" },
  { id: "drafting", label: "03 CAD" },
  { id: "materials", label: "04 Materials" },
  { id: "process", label: "05 Process" },
  { id: "archive", label: "06 Work" },
  { id: "inquiry", label: "07 Brief" },
];

export default function Navbar() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveId(CHAPTERS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          scrolled ? "bg-[#F7F4EE]/95" : "bg-[#F7F4EE]/85"
        } backdrop-blur-md border-b border-[#1F1B16]/8`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 h-14 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="text-base md:text-lg font-medium tracking-tight text-[#1F1B16] hover:text-[#5E554A] transition-colors duration-150"
          >
            {DESIGNER_PROFILE.name}
          </a>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#5E554A] hover:text-[#1F1B16] transition-colors duration-150 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#inquiry"
              className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-lg bg-[#1F1B16] text-[#F7F4EE] text-sm font-medium hover:bg-[#8B5E34] transition-colors duration-150"
            >
              Get in touch
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-11 h-11 -mr-2 flex items-center justify-center text-[#1F1B16]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Scroll-synced Chapter Strip (echoing video panoramic scroll bar on mobile & desktop) */}
        <div className="border-t border-[#1F1B16]/6 bg-[#F7F4EE]/90">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 h-9 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {CHAPTERS.map((ch) => {
              const isCurrent = activeId === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className={`shrink-0 px-2.5 py-1 rounded-md font-mono text-[11px] tabular-nums transition-colors duration-150 ${
                    isCurrent
                      ? "bg-[#EFE9DF] text-[#1F1B16] border border-[#1F1B16]/15"
                      : "text-[#7B7266] hover:text-[#1F1B16]"
                  }`}
                >
                  {ch.label}
                </a>
              );
            })}
          </div>
          <div className="h-[2px] w-full bg-[#1F1B16]/6">
            <div
              className="h-full bg-[#8B5E34] origin-left transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 h-[100dvh] bg-[#1F1B16] text-[#F7F4EE] flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#F7F4EE]/12 pb-4">
              <span className="text-lg font-medium">{DESIGNER_PROFILE.name}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 -mr-2 flex items-center justify-center text-[#F7F4EE]/85 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-col gap-1 my-6">
              {[...NAV_LINKS, { label: "Get in touch", href: "#inquiry" }].map(
                (item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between border-b border-[#F7F4EE]/10 py-3.5 font-serif text-3xl text-[#F7F4EE] hover:text-[#EFE9DF] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs tabular-nums text-[#F7F4EE]/45">
                      0{idx + 1}
                    </span>
                  </a>
                )
              )}
            </nav>

            <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-[#F7F4EE]/10 text-xs text-[#F7F4EE]/70">
              <span>Interior design and CAD drafting</span>
              <a
                href={DESIGNER_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 py-1 text-[#F7F4EE]"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
