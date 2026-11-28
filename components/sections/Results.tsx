"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useInView } from "framer-motion";
import { resultsContent, ResultStat } from "@/content/results";
import { CurrencySpendCounter } from "@/components/sections/CurrencySpendCounter";

function AnimatedCounter({
  value,
  decimals = 0,
  prefix,
  suffix,
  label,
}: ResultStat) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setCurrent(value);
      return;
    }

    const duration = 1800; // 1.8 seconds animation
    const startTime = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const val = ease * value;
      setCurrent(val);

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setCurrent(value);
      }
    };

    const animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, [isInView, value]);

  const formattedValue =
    decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="text-[36px] sm:text-[42px] md:text-[48px] font-extrabold leading-none tracking-tight">
        {prefix}
        {formattedValue}
        {suffix}
      </div>
      <div className="mt-2.5 opacity-90 text-[14px] sm:text-[15px] font-medium tracking-normal">
        {label}
      </div>
    </div>
  );
}

export function Results() {
  return (
    <section className="pb-[80px] md:pb-[104px]" aria-label="Results">
      <div
        className="px-6 py-10 sm:px-11 sm:py-13 rounded-[28px] sm:rounded-[36px] text-white text-center shadow-lg"
        style={{
          background: "linear-gradient(120deg, #2563EB, #0EA5A0)",
        }}
      >
        {/* Section Tagline */}
        <div className="text-[12px] sm:text-[13px] font-bold tracking-[0.14em] uppercase opacity-90 mb-8 select-none">
          {resultsContent.tagline}
        </div>

        {/* 4 Stats Grid with Live Currency Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-6 md:gap-6 items-start">
          {resultsContent.stats.map((stat) => {
            if (stat.isCurrencySpend) {
              return <CurrencySpendCounter key={stat.id} />;
            }
            return <AnimatedCounter key={stat.id} {...stat} />;
          })}
        </div>

        {/* Owner Proven Results Footnote */}
        <div className="mt-9 pt-6 border-t border-white/15 text-[12px] text-white/85 max-w-[760px] mx-auto text-center leading-relaxed">
          {resultsContent.footnoteText}{" "}
          <Link
            href="/disclaimer"
            className="underline hover:text-white transition-colors font-medium ml-1"
          >
            Disclaimer
          </Link>
          .
        </div>
      </div>
    </section>
  );
}
