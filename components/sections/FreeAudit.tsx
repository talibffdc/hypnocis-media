"use client";

import React, { useRef, useState, useEffect } from "react";
import { useInView } from "framer-motion";
import { auditContent } from "@/content/audit";
import { Button } from "@/components/common/Button";
import { FreeAuditModal } from "@/components/forms/FreeAuditModal";

export function FreeAudit() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [tickedCount, setTickedCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setReducedMotion(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    }
  }, []);

  // Animate checklist items ticking in sequence
  useEffect(() => {
    if (!isInView || reducedMotion) {
      if (reducedMotion) setTickedCount(3);
      return;
    }

    const timer1 = setTimeout(() => setTickedCount(1), 350);
    const timer2 = setTimeout(() => setTickedCount(2), 700);
    const timer3 = setTimeout(() => setTickedCount(3), 1050);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [isInView, reducedMotion]);

  const checklist = ["Website", "Ad account", "Tracking"];

  return (
    <section id="audit" ref={ref} className="pb-24 sm:pb-28">
      {/* Animated Traveling Gradient Border Wrapper */}
      <div className="relative p-[2px] rounded-[30px] sm:rounded-[34px] overflow-hidden bg-gradient-to-r from-[#2563EB]/40 via-[#14B8A6]/60 to-[#2563EB]/40 shadow-[0_12px_40px_rgba(15,35,66,0.08)]">
        {/* Subtle moving sheen */}
        {!reducedMotion && (
          <div
            className="absolute inset-0 bg-[conic-gradient(from_0deg,#2563EB,#14B8A6,#2563EB)] opacity-60 animate-[borderRotate_9s_linear_infinite] -z-10"
            aria-hidden="true"
          />
        )}

        {/* Inner White Card */}
        <div className="bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-10 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative z-10">
          <div className="flex-1 max-w-[620px]">
            <div className="flex items-center gap-3 mb-3">
              {/* Pulsing Badge Icon */}
              <div
                className="w-8 h-8 rounded-full bg-[#E6F8F5] text-[#0F766E] flex items-center justify-center shadow-xs animate-pulse"
                aria-hidden="true"
              >
                <svg
                  className="w-4 h-4 fill-none stroke-current"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="text-[13px] font-bold tracking-[0.14em] uppercase text-[#0F766E] select-none">
                {auditContent.tag}
              </div>
            </div>

            <h2 className="text-[26px] sm:text-[32px] md:text-[36px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0F2342] mb-3">
              {auditContent.title}
            </h2>

            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#51607A] mb-6">
              {auditContent.description}
            </p>

            {/* Soft Floating Checklist with Sequential Tick Animation */}
            <div className="flex flex-wrap items-center gap-4 text-[14px] font-medium text-[#0F2342]">
              {checklist.map((item, index) => {
                const isTicked = reducedMotion || tickedCount > index;
                return (
                  <div
                    key={item}
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border transition-all duration-300 ${
                      isTicked
                        ? "bg-[#E6F8F5] border-[#14B8A6]/40 text-[#0F766E] scale-100"
                        : "bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-200 ${
                        isTicked
                          ? "bg-[#14B8A6] text-white"
                          : "bg-[#E3ECF8] text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Button opening Interactive Free Audit Modal */}
          <div className="shrink-0 w-full lg:w-auto">
            <Button
              onClick={() => setIsModalOpen(true)}
              variant="primary"
              size="lg"
              pulseAttention={!reducedMotion}
              showArrow
              className="w-full lg:w-auto cursor-pointer"
            >
              {auditContent.cta.label}
            </Button>
          </div>
        </div>
      </div>

      {/* Free Audit Form Modal */}
      <FreeAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
