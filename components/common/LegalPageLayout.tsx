"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { LegalDocument } from "@/content/legal/privacy";

interface LegalPageLayoutProps {
  document: LegalDocument;
  children?: React.ReactNode;
  extraAction?: React.ReactNode;
}

export function LegalPageLayout({
  document,
  children,
  extraAction,
}: LegalPageLayoutProps) {
  const [activeSection, setActiveSection] = useState<string>(
    document.sections[0]?.id || ""
  );

  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#0F2342] flex flex-col selection:bg-[#14B8A6]/20">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#51607A]"
        >
          <Link
            href="/"
            className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
          >
            Home
          </Link>
          <span aria-hidden="true" className="text-[#CBD5E1]">
            /
          </span>
          <span className="text-[#51607A]">Legal & Compliance</span>
          <span aria-hidden="true" className="text-[#CBD5E1]">
            /
          </span>
          <span className="text-[#0F2342] font-semibold" aria-current="page">
            {document.title}
          </span>
        </nav>

        {/* Header Hero Banner */}
        <header className="mb-10 p-6 sm:p-10 rounded-3xl bg-white border border-[#E3ECF8] shadow-[0_8px_30px_rgba(15,35,66,0.04)]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-4 border border-[#14B8A6]/20">
            <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
            {document.badge}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F2342] tracking-tight leading-[1.15] mb-4">
            {document.title}
          </h1>
          <p className="text-base sm:text-lg text-[#51607A] max-w-4xl leading-relaxed mb-6">
            {document.summary}
          </p>

          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E3ECF8] text-xs font-medium text-[#475569]">
            <span className="inline-flex items-center gap-1.5 bg-[#F5F9FF] px-3 py-1 rounded-full border border-[#E3ECF8]">
              <span className="font-semibold text-[#0F2342]">Last Updated:</span>{" "}
              {document.lastUpdated}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#F5F9FF] px-3 py-1 rounded-full border border-[#E3ECF8]">
              <span className="font-semibold text-[#0F2342]">Entity:</span> Hypnocis
              Ventures Pvt. Ltd.
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#F5F9FF] px-3 py-1 rounded-full border border-[#E3ECF8]">
              <span className="font-semibold text-[#0F2342]">Jurisdiction:</span> Republic
              of India
            </span>
          </div>

          {extraAction && <div className="mt-6 pt-4 border-t border-[#E3ECF8]">{extraAction}</div>}
        </header>

        {/* Content Layout with Sticky Table of Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Table of Contents (Desktop Sticky Sidebar) */}
          <aside className="lg:col-span-4 sticky top-28 hidden lg:block">
            <div className="p-6 rounded-3xl bg-white border border-[#E3ECF8] shadow-sm max-h-[calc(100vh-140px)] overflow-y-auto">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F2342] mb-4 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-[#2563EB]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h7"
                  />
                </svg>
                Table of Contents
              </h2>
              <nav aria-label="Table of contents">
                <ul className="space-y-1 text-[13px]">
                  {document.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={() => setActiveSection(section.id)}
                        className={`block py-1.5 px-3 rounded-xl transition-all duration-150 ${
                          activeSection === section.id
                            ? "bg-[#EFF6FF] text-[#1D4ED8] font-bold"
                            : "text-[#51607A] hover:text-[#0F2342] hover:bg-[#F5F9FF]"
                        }`}
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Legal Text Pane */}
          <article className="lg:col-span-8 bg-white rounded-3xl border border-[#E3ECF8] p-6 sm:p-10 md:p-12 shadow-[0_8px_30px_rgba(15,35,66,0.03)] divide-y divide-[#E3ECF8]/70">
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="py-8 first:pt-0 last:pb-0 scroll-mt-32"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F2342] mb-4 tracking-tight">
                  {section.title}
                </h2>
                <div className="space-y-3.5 text-[15px] leading-[1.75] text-[#334155]">
                  {section.content.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={
                        paragraph.startsWith("•")
                          ? "pl-4 font-normal"
                          : paragraph.startsWith("1.") ||
                            paragraph.startsWith("2.") ||
                            paragraph.startsWith("3.")
                          ? "pl-4 font-medium"
                          : ""
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Subsections if present */}
                {section.subsections && section.subsections.length > 0 && (
                  <div className="mt-6 space-y-6 pl-2 border-l-2 border-[#E3ECF8]">
                    {section.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="pl-4">
                        <h3 className="text-base font-bold text-[#0F2342] mb-2.5">
                          {sub.title}
                        </h3>
                        <div className="space-y-2 text-[14px] leading-relaxed text-[#334155]">
                          {sub.content.map((sp, spIdx) => (
                            <p key={spIdx}>{sp}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Custom injected components (such as cookie tables or buttons) */}
            {children && <div className="pt-8">{children}</div>}
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
