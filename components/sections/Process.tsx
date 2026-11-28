"use client";

import React, { useRef, useState, useEffect } from "react";
import { useInView } from "framer-motion";
import { processContent } from "@/content/process";
import { SectionHeader } from "@/components/common/SectionHeader";

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-60px" });
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setReducedMotion(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    }
  }, []);

  // Sequence nodes lighting up on scroll
  useEffect(() => {
    if (!isInView || reducedMotion) {
      if (reducedMotion) setActiveStep(5);
      return;
    }

    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < 5) return prev + 1;
        clearInterval(interval);
        return 5;
      });
    }, 450);

    return () => clearInterval(interval);
  }, [isInView, reducedMotion]);

  return (
    <section id="process" className="pb-24 sm:pb-28 scroll-mt-20">
      <SectionHeader
        tag={processContent.tag}
        title={processContent.title}
      />

      <div ref={containerRef} className="relative max-w-6xl mx-auto">
        {/* Desktop Connecting SVG Chain Wire */}
        <div className="hidden lg:block absolute top-[44px] left-[6%] right-[6%] h-[4px] -z-0 pointer-events-none">
          {/* Base track */}
          <div className="w-full h-full bg-[#E3ECF8] rounded-full" />
          {/* Animated gradient drawing wire */}
          <div
            className={`absolute top-0 left-0 h-full bg-gradient-to-r from-[#2563EB] to-[#14B8A6] rounded-full transition-all duration-1000 ease-out ${
              reducedMotion
                ? "w-full"
                : isInView
                ? "w-full"
                : "w-0"
            }`}
          />
          {/* Traveling Glowing Dot (idle loop) */}
          {!reducedMotion && isInView && (
            <div className="absolute -top-[5px] w-3.5 h-3.5 rounded-full bg-[#14B8A6] shadow-[0_0_12px_#14B8A6] animate-[travelDot_4s_ease-in-out_infinite]" />
          )}
        </div>

        {/* Five Connected Nodes (Horizontal on Desktop, Vertical on Mobile) */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-start justify-between gap-6 lg:gap-4 relative z-10">
          {processContent.steps.map((step, idx) => {
            const isLit = reducedMotion || activeStep > idx;
            const isHovered = hoveredIndex === idx;

            return (
              <div
                key={step.number}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`flex-1 relative bg-white rounded-[24px] p-6 sm:p-7 border transition-all duration-300 cursor-default select-none ${
                  isLit
                    ? "border-[#2563EB]/40 shadow-[0_12px_36px_rgba(37,99,235,0.10)]"
                    : "border-[#E3ECF8] shadow-sm"
                } ${
                  isHovered && !reducedMotion
                    ? "-translate-y-2.5 shadow-[0_24px_50px_rgba(15,35,66,0.14)] border-[#14B8A6]"
                    : ""
                }`}
              >
                {/* Node Number Badge */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-[18px] mb-4 transition-all duration-500 ${
                    isLit
                      ? "bg-gradient-to-br from-[#2563EB] to-[#14B8A6] text-white shadow-md scale-105"
                      : "bg-[#F5F9FF] border border-[#E3ECF8] text-[#51607A]"
                  }`}
                >
                  {step.number}
                </div>

                {/* Step Title */}
                <h3 className="text-[19px] font-bold text-[#0F2342] mb-2">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-[14px] leading-[1.6] text-[#51607A] m-0">
                  {step.description}
                </p>

                {/* Hover Reveal Deliverable */}
                <div
                  className={`mt-4 pt-3.5 border-t border-[#E3ECF8] text-[13px] font-semibold text-[#0F766E] transition-all duration-300 ${
                    isHovered || reducedMotion
                      ? "opacity-100 max-h-20"
                      : "opacity-0 max-h-0 overflow-hidden lg:block hidden"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                    {step.deliverable}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
