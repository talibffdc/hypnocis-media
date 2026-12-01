import React from "react";
import Link from "next/link";
import { caseStudiesContent } from "@/content/caseStudies";
import { SectionHeader } from "@/components/common/SectionHeader";

export function CaseStudies() {
  return (
    <section id="work" className="pb-24 sm:pb-28 scroll-mt-20">
      <SectionHeader
        tag={caseStudiesContent.tag}
        title={caseStudiesContent.title}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {caseStudiesContent.studies.map((study, index) => (
          <Link
            key={index}
            href={`/case-studies/${study.slug}`}
            className="group block bg-white rounded-[24px] p-0 overflow-hidden shadow-[0_12px_40px_rgba(15,35,66,0.08)] border border-[#E3ECF8] hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,35,66,0.12)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            {/* Gradient Thumbnail */}
            <div
              className="h-[180px] w-full flex items-center justify-center p-6"
              style={{ background: study.thumbGradient }}
            >
              <span className="text-xl font-black text-[#0F2342]/70 group-hover:scale-105 transition-transform duration-300">
                {study.clientName}
              </span>
            </div>

            {/* Content Details */}
            <div className="p-[26px]">
              <div className="text-[12px] font-bold text-[#0F766E] uppercase tracking-wider mb-2">
                {study.service}
              </div>
              <h3 className="text-[20px] font-bold text-[#0F2342] mb-2.5 group-hover:text-[#2563EB] transition-colors">
                {study.clientName}
              </h3>
              <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#51607A] mb-4">
                {study.result}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] group-hover:translate-x-1 transition-transform">
                Read full case study
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center flex flex-wrap items-center justify-center gap-6">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
        >
          <span>View all client case studies</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
        <Link
          href="/case-studies#meta-ads-portfolio"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0F766E] hover:text-[#0D9488] transition-colors"
        >
          <span>Explore Meta Ads campaign portfolio (20 brands)</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
