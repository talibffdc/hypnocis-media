import React from "react";
import Link from "next/link";
import { industriesContent } from "@/content/industries";
import { SectionHeader } from "@/components/common/SectionHeader";

export function Industries() {
  return (
    <section id="industries" className="pb-24 sm:pb-28">
      <SectionHeader
        tag={industriesContent.tag}
        title={industriesContent.title}
      />

      <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-[960px] mx-auto px-4">
        {industriesContent.industryList.map((ind) => (
          <Link
            key={ind.slug}
            href={`/industries/${ind.slug}`}
            className="group px-6 py-3.5 rounded-full bg-white border border-[#D5E3F7] font-semibold text-[15px] text-[#0F2342] shadow-xs hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-0.5 transition-all duration-200 select-none inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span>{ind.title}</span>
            <span
              aria-hidden="true"
              className="text-[#94A3B8] group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all text-xs"
            >
              →
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/industries"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
        >
          View all industry solutions and challenges overview →
        </Link>
      </div>
    </section>
  );
}
