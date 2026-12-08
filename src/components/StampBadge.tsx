"use client";

interface StampBadgeProps {
  text?: string;
  centerLabel?: string;
  size?: number;
  className?: string;
}

export default function StampBadge({
  text = "ISHITA TIWARI • INTERIOR & CAD • ",
  centerLabel = "IT",
  size = 84,
  className = "",
}: StampBadgeProps) {
  const id = `stamp-${centerLabel.replace(/\W/g, "")}-${size}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full bg-[#F7F4EE] border border-[#1F1B16]/15 select-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full p-1">
        <defs>
          <path
            id={id}
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          fill="#5E554A"
          fontSize="7.2"
          fontWeight="500"
          letterSpacing="1.8"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <textPath href={`#${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-serif text-lg text-[#1F1B16] leading-none">
          {centerLabel}
        </span>
      </div>
    </div>
  );
}
