import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { pricingConfig } from "@/content/pricing";
import { groupedFaqs, allFaqs } from "@/content/faq";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { QuoteForm } from "@/components/common/QuoteForm";

export const metadata: Metadata = {
  title: "Plans and pricing | Hypnocis Media",
  description:
    "No fixed packages. Every growth plan is custom-built around your specific goals, channels, and budget.",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // FAQPage JSON-LD Schema
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#0F2342] flex flex-col selection:bg-[#14B8A6]/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Navbar />
      </div>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-12 pb-16 sm:pb-20 border-b border-[#E3ECF8] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <span className="text-[#0F2342] font-semibold" aria-current="page">
                Plans and pricing
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-5 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
                {pricingConfig.tag}
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0F2342] tracking-tight leading-[1.12] mb-6">
                {pricingConfig.title}
              </h1>

              <div className="p-6 sm:p-8 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] mb-8 space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F2342]">
                  {pricingConfig.introHeading}
                </h2>
                {pricingConfig.introParagraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-[#51607A] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#custom-plan"
                  className="px-8 py-3.5 rounded-full bg-[#0F2342] hover:bg-[#1E3A8A] text-white font-bold text-sm shadow-md active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  Get a Custom Plan ↓
                </a>
                <a
                  href="#faq"
                  className="px-6 py-3.5 rounded-full bg-[#F5F9FF] hover:bg-[#E3ECF8] text-[#0F2342] font-bold text-sm border border-[#CBD5E1] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  View FAQ ↓
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Custom Plan Form Section */}
        <section id="custom-plan" className="py-20 sm:py-24 border-b border-[#E3ECF8]">
          <span id="quote" className="sr-only" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Tailored Engagements
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342]">
                Request Your Custom Plan
              </h2>
              <p className="text-base text-[#51607A] mt-2">
                {pricingConfig.adSpendNotice}
              </p>
            </div>

            <QuoteForm />
          </div>
        </section>

        {/* Full FAQ Section (Grouped by Heading) */}
        <section id="faq" className="py-20 sm:py-24 bg-white border-b border-[#E3ECF8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Questions & Answers
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342] mb-3">
                Frequently Asked Questions
              </h2>
              <p className="text-base text-[#51607A]">
                Clear details on how we work, custom proposals, ad spend, and reporting.
              </p>
            </div>

            <div className="space-y-12">
              {groupedFaqs.map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-4">
                  <h3 className="text-xl font-bold text-[#0F2342] border-b border-[#E2E8F0] pb-2.5">
                    {group.category}
                  </h3>

                  <div className="space-y-3">
                    {group.items.map((item, itemIdx) => (
                      <details
                        key={itemIdx}
                        className="group rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 sm:p-6 open:bg-white open:shadow-xs transition-all"
                      >
                        <summary className="flex items-center justify-between cursor-pointer font-bold text-[#0F2342] text-[15px] sm:text-base select-none list-none">
                          <span>{item.question}</span>
                          <span className="text-[#2563EB] text-xl font-normal ml-4 shrink-0 transition-transform duration-200 group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <p className="mt-3.5 text-sm sm:text-[15px] text-[#51607A] leading-relaxed border-t border-[#E2E8F0] pt-3.5 m-0">
                          {item.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Footer Strip */}
        <section className="py-20 sm:py-24 bg-[#0F2342] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Ready to explore what fits your business?
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] mb-8 max-w-xl mx-auto">
              Requesting a custom plan and consultation is free and carries zero obligation.
            </p>
            <a
              href="#custom-plan"
              className="inline-block px-8 py-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-lg transition-all"
            >
              Get a Custom Plan →
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
