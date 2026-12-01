import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { caseStudies } from "@/content/caseStudies";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/common/Button";
import { MetaAdsPortfolio } from "@/components/sections/MetaAdsPortfolio";

export const metadata: Metadata = {
  title: "Client Case Studies | Hypnocis Media",
  description:
    "Explore real growth partnerships and digital marketing execution across travel, real estate, and consumer services.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Client Case Studies | Hypnocis Media",
    description:
      "Explore real growth partnerships and digital marketing execution across travel, real estate, and consumer services.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/case-studies`,
    type: "website",
  },
};

export default function CaseStudiesIndexPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: `${siteUrl}/case-studies`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#0F2342] flex flex-col selection:bg-[#14B8A6]/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
                Case Studies
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-4 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
                Verified Client Collaborations
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F2342] tracking-tight leading-[1.15] mb-6">
                Client Case Studies
              </h1>
              <p className="text-base sm:text-lg text-[#51607A] leading-relaxed">
                We believe in long-term partnerships built from the foundation up. Explore how we work alongside emerging and established businesses to build digital marketing foundations, implement paid advertising, and scale customer acquisition.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
              <article
                key={study.slug}
                className="bg-white rounded-3xl border border-[#E3ECF8] p-6 sm:p-8 flex flex-col justify-between shadow-[0_8px_30px_rgba(15,35,66,0.04)] hover:shadow-[0_16px_40px_rgba(15,35,66,0.08)] hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] bg-[#E6F8F5] px-2.5 py-1 rounded-md">
                      {study.industry}
                    </span>
                    <span className="text-xs text-[#64748B] font-medium">
                      {study.engagement}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F2342] mb-3 leading-snug">
                    <Link
                      href={`/case-studies/${study.slug}`}
                      className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
                    >
                      {study.client}
                    </Link>
                  </h2>

                  <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                    {study.summary}
                  </p>

                  <div className="mb-6">
                    <div className="text-xs font-bold text-[#0F2342] uppercase tracking-wider mb-2">
                      Services Provided:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {study.services.map((srv, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium bg-[#F1F5F9] text-[#475569] px-2.5 py-1 rounded-md"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E3ECF8] flex items-center justify-between">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>Read full case study</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Footnote linking to disclaimer */}
          <div className="mt-12 text-center text-xs text-[#64748B]">
            Results shown are specific to each client engagement and do not guarantee future performance. See our{" "}
            <Link href="/disclaimer" className="text-[#2563EB] underline hover:text-[#1D4ED8]">
              Disclaimer
            </Link>
            .
          </div>
        </section>

        {/* Verified Meta Ads Portfolio Across 20+ Brands */}
        <MetaAdsPortfolio />

        {/* CTA Strip */}
        <section className="bg-white border-t border-[#E3ECF8] py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] mb-4">
              Want results like this?
            </h2>
            <p className="text-base text-[#51607A] max-w-2xl mx-auto mb-8">
              Discuss your growth objectives with our strategists. We will evaluate your current marketing foundation and propose an honest, custom execution plan.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button variant="primary" size="lg">
                  Book a consultation
                </Button>
              </Link>
              <Link href="/pricing">
                <Button variant="secondary" size="lg">
                  Explore custom plans
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Footer />
      </div>
    </div>
  );
}
