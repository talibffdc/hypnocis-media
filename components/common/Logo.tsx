import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "full" | "footer";
  size?: "header" | "default";
}

export function LogoMark({
  width = 64,
  height = 36,
  className = "",
}: {
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="430 150 690 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-mark-lg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#1D4ED8" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <g fill="#0F2342">
        <path d="M588 443V240Q588 210 625 190L685 165V418Z" />
        <path d="M588 523V478L685 458Q678 480 650 495Z" />
        <path d="M817 296V235Q817 205 850 183L910 160V345L860 360L833 358Q845 340 840 325Q835 305 817 296Z" />
        <path d="M817 525V380L910 345V450Q910 490 870 510Z" />
      </g>
      <path
        d="M726 280L806 326L726 372Z"
        fill="url(#logo-mark-lg)"
        stroke="url(#logo-mark-lg)"
        strokeWidth="22"
        strokeLinejoin="round"
      />
      <path
        d="M568 334C490 372 440 420 445 455C450 490 520 500 600 482C720 455 860 410 915 385C1010 348 1060 300 1040 240C1030 210 960 195 912 215C990 215 1035 235 1030 262C1020 310 940 360 850 390C740 428 620 468 540 467C490 466 470 450 475 430C485 395 520 360 568 334Z"
        fill="url(#logo-mark-lg)"
      />
    </svg>
  );
}

export function Logo({ className = "", variant = "full", size = "default" }: LogoProps) {
  if (variant === "footer") {
    return (
      <Link
        href="/"
        className={`inline-flex items-center gap-[10px] text-[#0F2342] font-extrabold text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md ${className}`}
      >
        <LogoMark width={48} height={28} />
        <span>Hypnocis Media</span>
      </Link>
    );
  }

  const markHeight = size === "header" ? 42 : 36;
  const markWidth = size === "header" ? 74 : 64;

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 text-[#0F2342] whitespace-nowrap shrink-0 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg ${className}`}
    >
      <LogoMark width={markWidth} height={markHeight} />
      {/* Visually-hidden accessible text without dotless-i hack for screen readers */}
      <span className="sr-only">Hypnocis Media</span>
      {/* Visual styled wordmark hidden from assistive technology */}
      <div className="leading-none select-none whitespace-nowrap shrink-0 flex-shrink-0" aria-hidden="true">
        <div className="font-extrabold text-[24px] tracking-[-0.03em] text-[#0F2342] whitespace-nowrap">
          Hypnoc
          <span className="relative inline-block">
            ı
            <i
              className="absolute left-1/2 -top-[1px] -ml-[3.5px] w-[7px] h-[7px] rounded-full bg-[#14B8A6] not-italic inline-block"
              aria-hidden="true"
            />
          </span>
          s
        </div>
        <div className="text-[9px] font-bold tracking-[0.5em] text-[#0F2342] mt-1 pl-[1px] whitespace-nowrap">
          MEDIA
        </div>
      </div>
    </Link>
  );
}
