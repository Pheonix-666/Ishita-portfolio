"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, DISCIPLINE_CARDS, Project } from "@/data/portfolio";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

const CATEGORIES: Array<"All" | Project["category"]> = [
  "All",
  "Residences",
  "Commercial",
  "Drafting sets",
];

export default function ArchiveSection() {
  const [filter, setFilter] = useState<"All" | Project["category"]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalPlate, setModalPlate] = useState<"overview" | "detail">("overview");
  const [activeCard, setActiveCard] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const cycleCard = (dir: number) => {
    setActiveCard(
      (prev) => (prev + dir + DISCIPLINE_CARDS.length) % DISCIPLINE_CARDS.length
    );
  };

  const openProject = (project: Project) => {
    setModalPlate("overview");
    setSelectedProject(project);
  };

  return (
    <section
      id="archive"
      className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto border-t border-[#1F1B16]/8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12 md:mb-16">
        <div>
          <p className="font-mono text-xs text-[#7B7266] mb-3">
            Selected portfolio and CAD studies
          </p>
          <h2 className="font-serif text-[2.25rem] sm:text-5xl md:text-[3.75rem] leading-[0.98] tracking-[-0.025em] text-[#1F1B16]">
            Design and drafting archive
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="no-scrollbar flex overflow-x-auto sm:flex-wrap gap-2 pb-1 sm:pb-0"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`shrink-0 h-10 px-4 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? "bg-[#1F1B16] text-[#F7F4EE]"
                    : "bg-[#EFE9DF] text-[#5E554A] hover:text-[#1F1B16]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
        {visibleProjects.map((project, idx) => {
          const isWide = idx === 0 || idx === 3;
          return (
            <article
              key={project.id}
              onClick={() => openProject(project)}
              className={`group cursor-pointer ${
                isWide ? "md:col-span-7" : "md:col-span-5"
              }`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-xl bg-[#EFE9DF] ${
                  isWide ? "aspect-[16/10]" : "aspect-[4/4.2]"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 768px) 100vw, 58vw"
                      : "(max-width: 768px) 100vw, 42vw"
                  }
                  className="object-cover"
                />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#FDFBF7]/95 text-[#1F1B16] flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#1F1B16]/8 pb-3.5 sm:pb-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#7B7266] tabular-nums">
                    <span>{project.code}</span>
                    <span>—</span>
                    <span>{project.typology}</span>
                    <span className="hidden sm:inline">—</span>
                    <span className="hidden sm:inline">{project.scope}</span>
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#1F1B16] mt-1">
                    {project.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#5E554A] tabular-nums shrink-0">
                  {project.area}
                </span>
              </div>
              <p className="mt-2.5 sm:mt-3 text-sm text-[#5E554A] leading-relaxed line-clamp-2">
                {project.summary}
              </p>
            </article>
          );
        })}
      </div>

      {/* Draggable Fanned Stacked Card Deck */}
      <div className="mt-20 sm:mt-24 md:mt-32 pt-16 sm:pt-20 border-t border-[#1F1B16]/8 text-center overflow-hidden">
        <p className="font-mono text-xs text-[#7B7266] mb-3">
          Core deliverables
        </p>
        <h2 className="font-serif text-[2.15rem] sm:text-5xl md:text-[3.5rem] leading-[0.98] tracking-[-0.025em] text-[#1F1B16]">
          Inside every drawing and design package
        </h2>

        <motion.div
          className="mt-10 sm:mt-12 md:mt-16 relative h-[280px] sm:h-[360px] flex items-center justify-center select-none touch-pan-y"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          onDragEnd={(_, info) => {
            if (info.offset.x < -36) cycleCard(1);
            else if (info.offset.x > 36) cycleCard(-1);
          }}
        >
          {DISCIPLINE_CARDS.map((card, idx) => {
            const total = DISCIPLINE_CARDS.length;
            let rel = idx - activeCard;
            if (rel > total / 2) rel -= total;
            if (rel < -total / 2) rel += total;

            const isCenter = rel === 0;
            const spread = isMobile ? 42 : 84;
            const translateX = rel * spread;
            const rotate = rel * (isMobile ? 4 : 6);
            const scale = isCenter ? 1 : 0.88 - Math.abs(rel) * 0.04;
            const zIndex = 20 - Math.abs(rel) * 5;
            const opacity = isCenter ? 1 : 0.72 - Math.abs(rel) * 0.15;

            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => setActiveCard(idx)}
                aria-label={`Inspect deliverable ${card.title}`}
                animate={{
                  x: translateX,
                  rotate,
                  scale,
                  opacity,
                }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                style={{ zIndex }}
                className="absolute w-[196px] sm:w-[270px] h-[240px] sm:h-[320px] rounded-2xl overflow-hidden border border-[#1F1B16]/12 bg-[#EFE9DF] shadow-[0_8px_24px_rgba(31,27,22,0.1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16]"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 196px, 270px"
                  className="object-cover pointer-events-none"
                />
              </motion.button>
            );
          })}
        </motion.div>

        <div className="mt-6 sm:mt-8 max-w-xl mx-auto px-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={DISCIPLINE_CARDS[activeCard].id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-xs text-[#8B5E34] tabular-nums mb-1">
                {DISCIPLINE_CARDS[activeCard].code} —{" "}
                {DISCIPLINE_CARDS[activeCard].tools}
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-[#1F1B16]">
                {DISCIPLINE_CARDS[activeCard].title}
              </h3>
              <p className="mt-2 text-sm text-[#5E554A] leading-relaxed">
                {DISCIPLINE_CARDS[activeCard].summary}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => cycleCard(-1)}
              aria-label="Previous deliverable"
              className="w-11 h-11 rounded-lg border border-[#1F1B16]/15 flex items-center justify-center hover:bg-[#EFE9DF] transition-colors duration-150 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <span className="font-mono text-xs text-[#5E554A] tabular-nums px-2">
              0{activeCard + 1} / 0{DISCIPLINE_CARDS.length}
            </span>
            <button
              type="button"
              onClick={() => cycleCard(1)}
              aria-label="Next deliverable"
              className="w-11 h-11 rounded-lg border border-[#1F1B16]/15 flex items-center justify-center hover:bg-[#EFE9DF] transition-colors duration-150 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Native Mobile Bottom-Sheet / Desktop Modal for Case Studies */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#1F1B16]/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FDFBF7] text-[#1F1B16] rounded-t-2xl sm:rounded-2xl max-w-4xl w-full max-h-[90dvh] overflow-y-auto border border-[#1F1B16]/12 shadow-[0_8px_24px_rgba(31,27,22,0.16)]"
            >
              {/* Mobile Drag Handle Indicator */}
              <div className="sm:hidden pt-2.5 pb-1 flex justify-center">
                <span className="w-10 h-1 rounded-full bg-[#1F1B16]/20" />
              </div>

              <div className="sticky top-0 z-10 bg-[#FDFBF7]/95 backdrop-blur-sm px-4 sm:px-6 py-3 sm:py-4 border-b border-[#1F1B16]/8 flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#5E554A] tabular-nums truncate">
                  Case study {selectedProject.code} — {selectedProject.typology}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project study"
                  className="w-10 h-10 rounded-lg border border-[#1F1B16]/15 flex items-center justify-center shrink-0 hover:bg-[#EFE9DF] transition-colors duration-150 cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="p-4 sm:p-6 md:p-8">
                {/* Mobile Plate Toggle (saves vertical space in bottom sheet) */}
                <div className="md:hidden mb-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setModalPlate("overview")}
                    className={`h-9 px-3 rounded-lg font-mono text-xs transition-colors ${
                      modalPlate === "overview"
                        ? "bg-[#1F1B16] text-[#F7F4EE]"
                        : "bg-[#EFE9DF] text-[#5E554A]"
                    }`}
                  >
                    Overview plate
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalPlate("detail")}
                    className={`h-9 px-3 rounded-lg font-mono text-xs transition-colors ${
                      modalPlate === "detail"
                        ? "bg-[#1F1B16] text-[#F7F4EE]"
                        : "bg-[#EFE9DF] text-[#5E554A]"
                    }`}
                  >
                    Detail plate
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div
                    className={`relative aspect-[4/3] rounded-xl overflow-hidden bg-[#EFE9DF] ${
                      modalPlate === "detail" ? "hidden md:block" : "block"
                    }`}
                  >
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 450px"
                      className="object-cover"
                    />
                  </div>
                  <div
                    className={`relative aspect-[4/3] rounded-xl overflow-hidden bg-[#EFE9DF] ${
                      modalPlate === "overview" ? "hidden md:block" : "block"
                    }`}
                  >
                    <Image
                      src={selectedProject.detailImage}
                      alt={`${selectedProject.title} detail`}
                      fill
                      sizes="(max-width: 768px) 92vw, 450px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="mt-5 sm:mt-6 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F1B16]">
                    {selectedProject.title}
                  </h3>
                  <span className="font-mono text-xs text-[#8B5E34] tabular-nums">
                    {selectedProject.area} — {selectedProject.scope}
                  </span>
                </div>

                <p className="mt-3 sm:mt-4 text-sm md:text-base text-[#5E554A] leading-relaxed">
                  {selectedProject.story}
                </p>

                <div className="mt-6 pt-5 border-t border-[#1F1B16]/8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="font-mono text-xs text-[#7B7266] mb-2">
                      Drawing and design deliverables
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#5E554A]">
                      {selectedProject.deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between items-start md:items-end gap-4">
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tools.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-md bg-[#EFE9DF] font-mono text-xs text-[#1F1B16]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href="#inquiry"
                      onClick={() => setSelectedProject(null)}
                      className="w-full sm:w-auto text-center h-11 inline-flex items-center justify-center px-5 rounded-lg bg-[#1F1B16] text-[#F7F4EE] text-sm font-medium hover:bg-[#8B5E34] transition-colors duration-150"
                    >
                      Request similar scope
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
