"use client";

import React from "react";
import { heroContent } from "@/content/hero";
import { Hero3D } from "@/components/sections/Hero3D";
import { Button } from "@/components/common/Button";

export function Hero() {
  return (
    <section className="relative pt-10 sm:pt-14 md:pt-16 pb-20 md:pb-24">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-14">
        {/* Left Column: Copy & Actions */}
        <div className="w-full lg:flex-[1_1_520px] text-left">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#D5E3F7] text-[14px] font-medium text-[#334766] mb-[26px] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
            <span>{heroContent.pillBadge}</span>
          </div>

          {/* Heading */}
          <h1 className="text-[40px] sm:text-[54px] lg:text-[66px] font-extrabold tracking-[-0.03em] leading-[1.05] text-[#0F2342] m-0">
            {heroContent.headline.prefix}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#14B8A6] bg-clip-text text-transparent">
              {heroContent.headline.gradient}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-[17px] sm:text-[19px] leading-[1.65] text-[#51607A] max-w-[520px] my-[26px] lg:mb-[38px]">
            {heroContent.description}
          </p>

          {/* Action Buttons using Shared Button Component */}
          <div className="flex flex-wrap items-center gap-4">
            <Button
              href={heroContent.primaryCta.href}
              variant="primary"
              size="lg"
              showArrow
            >
              {heroContent.primaryCta.label}
            </Button>
            <Button
              href={heroContent.secondaryCta.href}
              variant="secondary"
              size="lg"
            >
              {heroContent.secondaryCta.label}
            </Button>
          </div>

          {/* Feature List */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-7 mt-10 text-[14px] text-[#51607A] font-medium">
            {heroContent.features.map((feature) => (
              <span key={feature} className="inline-flex items-center gap-1.5">
                <span className="text-[#2563EB] font-bold">✓</span>
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Visual Preview Card Stack with 3D Orbit & Sphere */}
        <div className="w-full lg:flex-[1_1_440px] flex justify-center items-center pt-4 lg:pt-0">
          <div className="relative w-full max-w-[420px] sm:max-w-[460px] md:max-w-[480px] h-[390px] sm:h-[440px] md:h-[460px]">
            {/* Tilted Gradient Background Plate */}
            <div
              className="absolute inset-[30px_15px_15px_30px] sm:inset-[40px_20px_20px_40px] rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#2563EB] to-[#14B8A6] -rotate-[5deg] opacity-90 transition-transform duration-300"
              aria-hidden="true"
            />

            {/* Elevated White Card */}
            <div className="absolute inset-[15px_30px_30px_15px] sm:inset-[20px_40px_40px_20px] rounded-[26px] sm:rounded-[32px] bg-white shadow-[0_30px_70px_rgba(15,35,66,0.20)] p-5 sm:p-7 flex flex-col justify-between border border-[#E3ECF8]/60">
              {/* Card Header */}
              <div className="flex justify-between items-center mb-3 sm:mb-5">
                <div className="font-bold text-[16px] sm:text-[18px] text-[#0F2342]">
                  {heroContent.previewCard.title}
                </div>
                <div className="px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#64748B] text-[11px] font-semibold border border-[#E2E8F0]">
                  {heroContent.previewCard.caption}
                </div>
              </div>

              {/* Bar Chart Visualization */}
              <div className="flex items-end gap-2.5 sm:gap-3.5 h-[120px] sm:h-[150px] md:h-[160px] pb-3 border-b border-[#E3ECF8]">
                {/* Bar 1 */}
                <div className="flex-1 h-[30%] rounded-t-[8px] sm:rounded-t-[10px] rounded-b-[3px] bg-[#CFE0FB]" />
                {/* Bar 2 */}
                <div className="flex-1 h-[42%] rounded-t-[8px] sm:rounded-t-[10px] rounded-b-[3px] bg-[#CFE0FB]" />
                {/* Bar 3 */}
                <div className="flex-1 h-[55%] rounded-t-[8px] sm:rounded-t-[10px] rounded-b-[3px] bg-[#9DBFF7]" />
                {/* Bar 4 */}
                <div className="flex-1 h-[68%] rounded-t-[8px] sm:rounded-t-[10px] rounded-b-[3px] bg-[#6A9BF1]" />
                {/* Bar 5 */}
                <div className="flex-1 h-[84%] rounded-t-[8px] sm:rounded-t-[10px] rounded-b-[3px] bg-[#2563EB]" />
                {/* Bar 6 */}
                <div className="flex-1 h-[100%] rounded-t-[8px] sm:rounded-t-[10px] rounded-b-[3px] bg-gradient-to-b from-[#14B8A6] to-[#0F766E]" />
              </div>

              {/* Bottom Stat Highlights */}
              <div className="flex gap-3 sm:gap-4 mt-3 sm:mt-4">
                <div className="flex-1 p-3 sm:p-3.5 rounded-2xl bg-[#F0F6FF] flex items-center justify-between">
                  <span className="text-[12px] sm:text-[13px] text-[#0F2342] font-bold">
                    {heroContent.previewCard.stats[0].label}
                  </span>
                  <span className="inline-flex items-center text-[#0F766E] bg-[#E6F8F5] p-1.5 rounded-lg" aria-hidden="true">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </span>
                </div>
                <div className="flex-1 p-3 sm:p-3.5 rounded-2xl bg-[#E9FAF7] flex items-center justify-between">
                  <span className="text-[12px] sm:text-[13px] text-[#0F2342] font-bold">
                    {heroContent.previewCard.stats[1].label}
                  </span>
                  <span className="inline-flex items-center text-[#2563EB] bg-[#EFF6FF] p-1.5 rounded-lg" aria-hidden="true">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            {/* Top-Right 3D React Three Fiber Orbit & Sphere (with mobile fallback) */}
            <Hero3D />

            {/* Bottom-Left Floating Lead Toast Badge */}
            <div className="absolute bottom-0 left-0 px-4 sm:px-5 py-3 sm:py-3.5 rounded-[18px] bg-white shadow-[0_16px_40px_rgba(15,35,66,0.18)] text-[13px] sm:text-[14px] font-bold text-[#0F2342] flex items-center gap-2.5 border border-[#E3ECF8]/50">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] shrink-0" />
              <span>{heroContent.previewCard.floatingBadge}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
