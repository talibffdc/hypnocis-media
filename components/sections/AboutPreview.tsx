import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { aboutContent } from "@/content/about";

export function AboutPreview() {
  return (
    <section className="pb-24 sm:pb-28">
      <SectionHeader
        tag="About Hypnocis Media"
        title="Built on experience, focused on performance"
      />

      <div className="bg-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-12 md:p-14 border border-[#E3ECF8] shadow-[0_12px_40px_rgba(15,35,66,0.08)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        <div className="max-w-2xl">
          <p className="text-[17px] sm:text-[19px] leading-[1.65] text-[#0F2342] font-semibold mb-6">
            {aboutContent.brandStatement}
          </p>
          <blockquote className="border-l-4 border-[#14B8A6] pl-5 my-6 text-[15px] sm:text-[16px] leading-[1.65] text-[#51607A] italic">
            &ldquo;Clarity does not come before action. It comes from action. Start early, stay close to the business, and keep improving.&rdquo;
            <footer className="mt-2 text-xs font-bold text-[#0F2342] not-italic uppercase tracking-wider">
              — Harsha Pandey, CEO and Co-founder
            </footer>
          </blockquote>
        </div>

        <div className="shrink-0 w-full lg:w-auto">
          <Link
            href="/about"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#0F2342] hover:bg-[#1E3A8A] text-white font-bold text-sm tracking-wide transition-all shadow-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Read our full story</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
