"use client";

import { useState } from "react";
import { DRAFTING_SHEETS, DraftingSheet } from "@/data/portfolio";
import { Layers, Ruler, ZoomIn, ZoomOut } from "lucide-react";

type LayerKey = "dimensions" | "furniture" | "lighting" | "callouts";

export default function DraftingSection() {
  const [activeId, setActiveId] = useState<DraftingSheet["id"]>("plan");
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [selectedPin, setSelectedPin] = useState<string>("p1");
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    dimensions: true,
    furniture: true,
    lighting: true,
    callouts: true,
  });

  const activeSheet =
    DRAFTING_SHEETS.find((s) => s.id === activeId) ?? DRAFTING_SHEETS[0];

  const activeHotspot =
    activeSheet.hotspots.find((h) => h.id === selectedPin) ??
    activeSheet.hotspots[0];

  const handleSheetChange = (sheet: DraftingSheet) => {
    setActiveId(sheet.id);
    setSelectedPin(sheet.hotspots[0].id);
  };

  const toggleLayer = (key: LayerKey) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const strokePrimary = blueprintMode ? "#F7F4EE" : "#1F1B16";
  const strokeSecondary = blueprintMode ? "#A3B4C6" : "#5E554A";
  const strokeAccent = blueprintMode ? "#E5A96D" : "#8B5E34";
  const gridStroke = blueprintMode ? "#F7F4EE" : "#1F1B16";
  const canvasBg = blueprintMode ? "#1A2736" : "#FAF8F3";

  return (
    <section
      id="drafting"
      className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 max-w-[1440px] mx-auto border-t border-[#1F1B16]/8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
        <div>
          <p className="font-mono text-xs text-[#7B7266] mb-3">
            Technical drafting and working drawings
          </p>
          <h2 className="font-serif text-[2.25rem] sm:text-5xl md:text-[3.5rem] leading-[1.02] tracking-[-0.025em] text-[#1F1B16]">
            Precision drafting from layout to joinery
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[#5E554A] max-w-md leading-relaxed">
          Switch sheets, toggle CAD layers, invert into cyanotype blueprint
          mode, and tap numbered callouts to inspect joinery details.
        </p>
      </div>

      {/* Sheet Switcher + CAD Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1F1B16]/8">
        <div
          role="tablist"
          aria-label="Drafting sheets"
          className="no-scrollbar flex overflow-x-auto sm:flex-wrap gap-2 pb-1 sm:pb-0"
        >
          {DRAFTING_SHEETS.map((sheet) => {
            const isActive = sheet.id === activeId;
            return (
              <button
                key={sheet.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSheetChange(sheet)}
                className={`shrink-0 h-10 px-4 rounded-lg text-xs font-mono tabular-nums transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "bg-[#1F1B16] text-[#F7F4EE]"
                    : "bg-[#EFE9DF] text-[#5E554A] hover:text-[#1F1B16]"
                }`}
              >
                {sheet.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7B7266] mr-1">
            <Layers className="w-4 h-4" strokeWidth={1.5} />
            Layers
          </span>
          {(
            [
              ["dimensions", "Dimensions"],
              ["furniture", "Furniture"],
              ["lighting", "Lighting"],
              ["callouts", "Notes"],
            ] as Array<[LayerKey, string]>
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => toggleLayer(key)}
              aria-pressed={layers[key]}
              className={`h-9 px-3 rounded-md font-mono text-xs border transition-colors duration-150 cursor-pointer ${
                layers[key]
                  ? "bg-[#FDFBF7] border-[#1F1B16]/25 text-[#1F1B16]"
                  : "bg-transparent border-[#1F1B16]/8 text-[#7B7266] line-through"
              }`}
            >
              {label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setBlueprintMode((b) => !b)}
            aria-pressed={blueprintMode}
            className={`h-9 px-3 rounded-md font-mono text-xs border transition-colors duration-150 cursor-pointer ${
              blueprintMode
                ? "bg-[#1A2736] border-[#1A2736] text-[#F7F4EE]"
                : "bg-[#EFE9DF] border-[#1F1B16]/10 text-[#1F1B16]"
            }`}
          >
            {blueprintMode ? "Blueprint on" : "Vellum"}
          </button>

          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-pressed={zoomed}
            aria-label={zoomed ? "Reset sheet zoom" : "Zoom drafting sheet"}
            className="h-9 px-3 rounded-md font-mono text-xs border border-[#1F1B16]/12 bg-[#FDFBF7] text-[#1F1B16] inline-flex items-center gap-1.5 cursor-pointer"
          >
            {zoomed ? (
              <ZoomOut className="w-3.5 h-3.5" strokeWidth={1.5} />
            ) : (
              <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.5} />
            )}
            <span>{zoomed ? "1.4x" : "1.0x"}</span>
          </button>
        </div>
      </div>

      {/* Main Drafting Board */}
      <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        <div className="lg:col-span-8 rounded-2xl bg-[#FDFBF7] border border-[#1F1B16]/10 p-4 sm:p-6 shadow-[0_1px_2px_rgba(31,27,22,0.05)] flex flex-col justify-between overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#1F1B16]/8 font-mono text-xs text-[#5E554A] tabular-nums">
            <span className="truncate">
              Sheet {activeSheet.sheetNo} — {activeSheet.title}
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <span className="sm:hidden text-[#8B5E34]">Swipe and tap pins</span>
              <span className="inline-flex items-center gap-1.5">
                <Ruler className="w-3.5 h-3.5 text-[#7B7266]" strokeWidth={1.5} />
                {activeSheet.scale}
              </span>
            </div>
          </div>

          {/* Interactive SVG Blueprint Canvas */}
          <div
            className="overflow-x-auto no-scrollbar rounded-lg border border-[#1F1B16]/10 transition-colors duration-200"
            style={{ backgroundColor: canvasBg }}
          >
            <div
              className={`${
                zoomed ? "min-w-[880px]" : "min-w-[620px] sm:min-w-0"
              } w-full aspect-[16/10] transition-[min-width] duration-200`}
            >
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full block"
                role="img"
                aria-label={`${activeSheet.title} interactive CAD drawing`}
              >
                <defs>
                  <pattern
                    id="cad-grid"
                    width="25"
                    height="25"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 25 0 L 0 0 0 25"
                      fill="none"
                      stroke={gridStroke}
                      strokeOpacity="0.08"
                      strokeWidth="0.6"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="500" fill="url(#cad-grid)" />

                {activeId !== "elevation" ? (
                  <g stroke={strokePrimary} fill="none">
                    <rect x="80" y="65" width="640" height="360" strokeWidth="4" />
                    <rect x="88" y="73" width="624" height="344" strokeWidth="1" />

                    <line x1="360" y1="73" x2="360" y2="255" strokeWidth="2.5" />
                    <line x1="360" y1="305" x2="360" y2="417" strokeWidth="2.5" />
                    <line x1="360" y1="220" x2="712" y2="220" strokeWidth="2.5" />

                    <g stroke={strokeAccent} strokeWidth="2">
                      <line x1="150" y1="69" x2="290" y2="69" />
                      <line x1="450" y1="69" x2="620" y2="69" />
                    </g>

                    <path
                      d="M 360 255 L 310 255 A 50 50 0 0 0 360 305"
                      strokeWidth="0.9"
                      strokeDasharray="3 3"
                    />
                    <line x1="360" y1="255" x2="310" y2="255" strokeWidth="1.5" />

                    {layers.furniture && (
                      <g
                        stroke={strokePrimary}
                        strokeOpacity="0.72"
                        strokeWidth="1.2"
                      >
                        <rect
                          x="115"
                          y="110"
                          width="195"
                          height="220"
                          strokeDasharray="4 4"
                          strokeOpacity="0.35"
                        />
                        <rect x="125" y="130" width="160" height="52" rx="3" />
                        <rect x="130" y="135" width="46" height="40" rx="2" />
                        <rect x="182" y="135" width="46" height="40" rx="2" />
                        <rect x="234" y="135" width="46" height="40" rx="2" />
                        <rect x="155" y="210" width="100" height="52" rx="4" />
                        <circle cx="140" cy="295" r="22" />
                        <circle cx="272" cy="295" r="22" />

                        <rect x="445" y="112" width="170" height="72" rx="2" />
                        <rect x="462" y="96" width="28" height="12" rx="2" />
                        <rect x="515" y="96" width="28" height="12" rx="2" />
                        <rect x="568" y="96" width="28" height="12" rx="2" />
                        <rect x="462" y="188" width="28" height="12" rx="2" />
                        <rect x="515" y="188" width="28" height="12" rx="2" />
                        <rect x="568" y="188" width="28" height="12" rx="2" />

                        <rect x="420" y="365" width="260" height="46" />
                        <rect x="455" y="275" width="190" height="48" />
                        <rect x="515" y="285" width="52" height="28" rx="2" />
                      </g>
                    )}

                    {layers.lighting &&
                      (activeId === "rcp" || activeId === "electrical") && (
                        <g stroke={strokeAccent} fill="none">
                          <rect
                            x="102"
                            y="87"
                            width="242"
                            height="316"
                            strokeDasharray="6 4"
                            strokeWidth="1.2"
                          />
                          {[
                            [150, 120],
                            [260, 120],
                            [150, 360],
                            [260, 360],
                            [530, 148],
                            [500, 299],
                            [600, 299],
                          ].map(([cx, cy], idx) => (
                            <g key={idx}>
                              <circle cx={cx} cy={cy} r="7" strokeWidth="1.2" />
                              <line
                                x1={cx - 4}
                                y1={cy - 4}
                                x2={cx + 4}
                                y2={cy + 4}
                                strokeWidth="0.9"
                              />
                            </g>
                          ))}
                          {activeId === "electrical" && (
                            <g strokeDasharray="3 3" strokeWidth="1">
                              <path d="M 355 245 Q 250 180 150 120" />
                              <path d="M 355 245 Q 310 175 260 120" />
                              <path d="M 366 235 Q 450 170 530 148" />
                            </g>
                          )}
                        </g>
                      )}
                  </g>
                ) : (
                  <g stroke={strokePrimary} fill="none">
                    <line x1="70" y1="395" x2="730" y2="395" strokeWidth="2.5" />
                    <line
                      x1="70"
                      y1="95"
                      x2="730"
                      y2="95"
                      strokeWidth="1.5"
                      strokeDasharray="6 3"
                    />
                    <rect x="115" y="110" width="120" height="285" strokeWidth="2" />
                    <line x1="175" y1="110" x2="175" y2="395" strokeWidth="1" />
                    <rect x="235" y="275" width="445" height="120" strokeWidth="2" />
                    <rect
                      x="235"
                      y="265"
                      width="445"
                      height="10"
                      fill={blueprintMode ? "#26394E" : "#EFE9DF"}
                      strokeWidth="1.5"
                    />
                    {[235, 346, 457, 568].map((x) => (
                      <g key={x}>
                        <line x1={x} y1="275" x2={x} y2="395" strokeWidth="1.2" />
                        <line
                          x1={x}
                          y1="325"
                          x2={x + 111}
                          y2="325"
                          strokeWidth="0.9"
                        />
                      </g>
                    ))}
                    <rect x="235" y="110" width="333" height="90" strokeWidth="1.8" />
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                      <line
                        key={i}
                        x1={250 + i * 28}
                        y1="110"
                        x2={250 + i * 28}
                        y2="200"
                        strokeWidth="0.7"
                        strokeOpacity="0.45"
                      />
                    ))}
                    <rect x="568" y="110" width="112" height="90" strokeWidth="1.8" />
                    {layers.lighting && (
                      <line
                        x1="238"
                        y1="204"
                        x2="565"
                        y2="204"
                        stroke={strokeAccent}
                        strokeWidth="2.5"
                        strokeDasharray="4 2"
                      />
                    )}
                  </g>
                )}

                {layers.dimensions && (
                  <g
                    stroke={strokeSecondary}
                    fill={strokeSecondary}
                    fontSize="11"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <line x1="80" y1="42" x2="720" y2="42" strokeWidth="0.9" />
                    <line x1="80" y1="35" x2="80" y2="55" strokeWidth="0.9" />
                    <line x1="360" y1="35" x2="360" y2="55" strokeWidth="0.9" />
                    <line x1="720" y1="35" x2="720" y2="55" strokeWidth="0.9" />
                    <text x="175" y="34" stroke="none">
                      {activeId === "elevation" ? "2400 mm pantry" : "4250 mm living"}
                    </text>
                    <text x="485" y="34" stroke="none">
                      {activeId === "elevation"
                        ? "3600 mm worktop"
                        : "5100 mm dining and kitchen"}
                    </text>

                    <line x1="50" y1="65" x2="50" y2="425" strokeWidth="0.9" />
                    <line x1="43" y1="65" x2="63" y2="65" strokeWidth="0.9" />
                    <line x1="43" y1="425" x2="63" y2="425" strokeWidth="0.9" />
                    <text
                      x="38"
                      y="280"
                      stroke="none"
                      transform="rotate(-90 38 280)"
                    >
                      {activeId === "elevation" ? "3000 mm soffit" : "6800 mm depth"}
                    </text>
                  </g>
                )}

                {layers.callouts && (
                  <g
                    fill={strokePrimary}
                    fontSize="11"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <text x="105" y="460">
                      {activeId === "elevation"
                        ? "EL-01 Honed Arabescato and smoked oak"
                        : "Z-01 Living pavilion and daylight axis"}
                    </text>
                    <text x="455" y="460">
                      {activeId === "elevation"
                        ? "Datum +0.00 FFL"
                        : "Z-02 Dining and island"}
                    </text>
                  </g>
                )}

                {/* Interactive Callout Pins */}
                {activeSheet.hotspots.map((pin, idx) => {
                  const isPinActive = activeHotspot.id === pin.id;
                  return (
                    <g
                      key={pin.id}
                      onClick={() => setSelectedPin(pin.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedPin(pin.id);
                        }
                      }}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${pin.label}`}
                    >
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={isPinActive ? 16 : 13}
                        fill={isPinActive ? strokeAccent : canvasBg}
                        stroke={strokeAccent}
                        strokeWidth="2"
                      />
                      <text
                        x={pin.x}
                        y={pin.y + 4}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="500"
                        fill={isPinActive ? "#FFFFFF" : strokePrimary}
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        0{idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Active Callout Spec Bar */}
          <div className="mt-3 rounded-lg bg-[#EFE9DF] border border-[#1F1B16]/8 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs text-[#8B5E34] tabular-nums shrink-0">
                Detail {activeHotspot.label}
              </span>
              <span className="text-xs text-[#5E554A]">{activeHotspot.spec}</span>
            </div>
            <div className="flex gap-1.5 shrink-0">
              {activeSheet.hotspots.map((h, i) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setSelectedPin(h.id)}
                  className={`h-7 px-2.5 rounded font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                    activeHotspot.id === h.id
                      ? "bg-[#1F1B16] text-[#F7F4EE]"
                      : "bg-[#FDFBF7] text-[#5E554A]"
                  }`}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#1F1B16]/8 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs text-[#5E554A]">
            <div>
              <span className="text-[#7B7266] block">Drawn by</span>
              <span className="text-[#1F1B16]">Ishita Tiwari</span>
            </div>
            <div>
              <span className="text-[#7B7266] block">Software</span>
              <span className="text-[#1F1B16]">{activeSheet.tools}</span>
            </div>
            <div>
              <span className="text-[#7B7266] block">Units</span>
              <span className="text-[#1F1B16]">Millimeters</span>
            </div>
            <div>
              <span className="text-[#7B7266] block">Issue</span>
              <span className="text-[#8B5E34]">Sample GFC</span>
            </div>
          </div>
        </div>

        {/* Right Specification Block */}
        <div className="lg:col-span-4 rounded-2xl bg-[#EFE9DF] border border-[#1F1B16]/8 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs text-[#8B5E34] tabular-nums">
              Specification {activeSheet.sheetNo}
            </p>
            <h3 className="font-serif text-3xl text-[#1F1B16] mt-2 leading-tight">
              {activeSheet.title}
            </h3>
            <p className="mt-4 text-sm text-[#5E554A] leading-relaxed">
              {activeSheet.summary}
            </p>

            <div className="mt-6 pt-5 border-t border-[#1F1B16]/8">
              <p className="font-mono text-xs text-[#1F1B16] mb-3">
                Execution notes
              </p>
              <ul className="space-y-3">
                {activeSheet.notes.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[#5E554A] leading-relaxed"
                  >
                    <span className="font-mono text-xs text-[#8B5E34] mt-0.5 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#1F1B16]/8 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#5E554A]">
              Need a CAD working set
            </span>
            <a
              href="#inquiry"
              className="inline-flex items-center justify-center h-10 px-4 rounded-lg bg-[#1F1B16] text-[#F7F4EE] text-xs font-medium hover:bg-[#8B5E34] transition-colors duration-150"
            >
              Discuss scope
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
