import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { industriesContent } from "@/content/industries";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Industries We Serve | Hypnocis Media",
  description:
    "Explore tailored digital marketing, performance media, and web systems across 10 specialized industry sectors including E-commerce, Real Estate, Healthcare, and Education.",
  alternates: {
    canonical: "/industries",
  },
  openGraph: {
    title: "Industries We Serve | Hypnocis Media",
    description:
      "Specialized performance marketing, funnel engineering, and web systems adapted to the unique unit economics of 10 distinct industries.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/industries`,
    type: "website",
  },
};

export default function IndustriesIndexPage() {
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
        name: "Industries",
        item: `${siteUrl}/industries`,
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
                Industries
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-5 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
                Industry Focus
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0F2342] tracking-tight leading-[1.12] mb-6">
                Specialized growth systems for 10 key sectors
              </h1>
              <p className="text-lg sm:text-xl text-[#51607A] leading-relaxed mb-8">
                Every vertical possesses unique unit economics, regulatory boundaries, and customer acquisition cycles. Discover how our performance media, funnel engineering, and web systems adapt to your industry.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="/pricing#quote" variant="primary" size="lg">
                  Request an Industry Growth Audit
                </Button>
                <Button href="/how-we-work" variant="secondary" size="lg">
                  Explore How We Work
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Industries Grid */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] mb-4">
                Select your industry
              </h2>
              <p className="text-base text-[#51607A]">
                Deep-dive into verified challenges, recommended service architectures, and honest answers for your specific sector.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industriesContent.industryList.map((industry) => (
                <div
                  key={industry.slug}
                  className="p-8 rounded-3xl bg-white border border-[#E3ECF8] shadow-xs hover:shadow-md hover:border-[#CBD5E1] transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-xs font-bold uppercase tracking-wide">
                        {industry.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl font-extrabold text-[#0F2342] mb-3 group-hover:text-[#2563EB] transition-colors">
                      <Link
                        href={`/industries/${industry.slug}`}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
                      >
                        {industry.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                      {industry.tagline}
                    </p>

                    <div className="mb-6 pt-4 border-t border-[#F1F5F9]">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-3">
                        Key Challenges Addressed
                      </div>
                      <ul className="space-y-2">
                        {industry.challenges.slice(0, 3).map((ch, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#51607A]"
                          >
                            <span className="text-[#EF4444] font-bold shrink-0">
                              ✕
                            </span>
                            <span className="line-clamp-1">{ch.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0F766E] bg-[#E6F8F5] px-2.5 py-1 rounded-full">
                      {industry.recommendedServices.length} Recommended Services
                    </span>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors group-hover:translate-x-1 duration-200"
                    >
                      Explore Solutions →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ethical Standards & Compliance Strip */}
        <section className="py-16 bg-[#0F2342] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[#14B8A6] text-xs font-bold uppercase tracking-wider mb-4">
                Statutory Compliance & Ethics
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
                Sector-specific compliance built into every campaign
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6">
                We operate with strict adherence to Indian regulatory frameworks—including ASCI advertising codes, RERA property guidelines, medical claim sensitivities, and the Digital Personal Data Protection (DPDP) Act 2023. We never deploy deceptive marketing or unverified claims.
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-[#CBD5E1]">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                  ASCI Code Alignment
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                  RERA Disclosures Verified
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                  DPDP Act Consent Gating
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                  Zero Deceptive Guarantees
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Strip */}
        <section className="py-20 sm:py-24 border-t border-[#E3ECF8] bg-white text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2342] tracking-tight mb-4">
              Want a tailored growth strategy for your business?
            </h2>
            <p className="text-base sm:text-lg text-[#51607A] mb-8">
              Book a 30-minute discovery consultation. We will audit your current unit economics, acquisition channels, and conversion bottlenecks.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/pricing#quote" variant="primary" size="lg">
                Book a Consultation
              </Button>
              <Button href="/about" variant="secondary" size="lg">
                Learn About Our Team
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
