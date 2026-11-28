import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { industriesContent } from "@/content/industries";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/common/Button";

interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return industriesContent.industryList.map((ind) => ({
    slug: ind.slug,
  }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = industriesContent.industryList.find((i) => i.slug === slug);
  if (!industry) return {};

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    title: `${industry.title} Marketing & Web Systems | Hypnocis Media`,
    description: industry.tagline,
    alternates: {
      canonical: `/industries/${slug}`,
    },
    openGraph: {
      title: `${industry.title} Marketing & Growth Systems | Hypnocis Media`,
      description: industry.tagline,
      url: `${siteUrl}/industries/${slug}`,
      type: "website",
    },
  };
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = industriesContent.industryList.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // Structured Data (BreadcrumbList & FAQPage)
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
      {
        "@type": "ListItem",
        position: 3,
        name: industry.title,
        item: `${siteUrl}/industries/${slug}`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: industry.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#0F2342] flex flex-col selection:bg-[#14B8A6]/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Navbar />
      </div>

      <main className="flex-1">
        {/* Section: Hero */}
        <section className="pt-12 pb-20 sm:pb-24 border-b border-[#E3ECF8] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <Link
                href="/industries"
                className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
              >
                Industries
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                /
              </span>
              <span className="text-[#0F2342] font-semibold" aria-current="page">
                {industry.title}
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-5 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
                {industry.badge}
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0F2342] tracking-tight leading-[1.12] mb-6">
                {industry.heroHeadline}
              </h1>
              <p className="text-lg sm:text-xl text-[#51607A] leading-relaxed mb-8">
                {industry.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="/pricing#quote" variant="primary" size="lg">
                  Book Industry Consultation
                </Button>
                <Button href="#challenges" variant="secondary" size="lg">
                  Explore Challenges & Solutions
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Statutory Compliance Notice (for Healthcare & Wellness) */}
        {industry.complianceNotice && (
          <section className="py-6 bg-[#FEF3C7] border-b border-[#FDE68A]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-start gap-3.5">
                <span className="text-xl shrink-0" aria-hidden="true">
                  ⚠️
                </span>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#92400E] mb-1">
                    Regulatory Compliance & Health Advertising Standard
                  </h3>
                  <p className="text-xs sm:text-sm text-[#78350F] leading-relaxed">
                    {industry.complianceNotice}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Section: Common Marketing Challenges */}
        <section id="challenges" className="py-20 sm:py-24 border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                Industry Bottlenecks
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2342]">
                Common marketing challenges in {industry.title}
              </h2>
              <p className="mt-3 text-base text-[#51607A]">
                The specific operational friction points and channel inefficiencies holding businesses back in this sector.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industry.challenges.map((challenge, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-[#E3ECF8] shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#FEE2E2] text-[#B91C1C] flex items-center justify-center font-bold text-sm mb-5">
                      0{idx + 1}
                    </div>
                    <h3 className="text-lg font-bold text-[#0F2342] mb-3">
                      {challenge.title}
                    </h3>
                    <p className="text-sm text-[#51607A] leading-relaxed">
                      {challenge.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-6 border-t border-[#F1F5F9] text-xs font-semibold text-[#DC2626] flex items-center gap-1.5">
                    <span>✕</span> Addressed in our growth roadmap
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Which of our 8 services fit and why */}
        <section className="py-20 sm:py-24 bg-white border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Tailored Architecture
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2342]">
                Which of our services fit {industry.title} and why
              </h2>
              <p className="mt-3 text-base text-[#51607A]">
                We configure a specialized combination of our core capabilities to solve the specific unit-economic challenges of your vertical.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {industry.recommendedServices.map((rec) => (
                <div
                  key={rec.serviceSlug}
                  className="p-8 rounded-3xl bg-[#F5F9FF] border border-[#E3ECF8] shadow-xs hover:border-[#CBD5E1] transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full">
                        Core Service
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0F2342] mb-3 group-hover:text-[#2563EB] transition-colors">
                      <Link
                        href={`/services/${rec.serviceSlug}`}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
                      >
                        {rec.serviceTitle}
                      </Link>
                    </h3>
                    <p className="text-sm sm:text-base text-[#51607A] leading-relaxed mb-6">
                      {rec.whyItFits}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E3ECF8] flex items-center justify-between">
                    <span className="text-xs text-[#51607A]">
                      Full deliverable breakdown
                    </span>
                    <Link
                      href={`/services/${rec.serviceSlug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] group-hover:translate-x-1 duration-200"
                    >
                      View {rec.serviceTitle} Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Real Case Study (if exists) */}
        {industry.realCaseStudy && (
          <section className="py-20 sm:py-24 border-b border-[#E3ECF8] bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                  Client Case Study
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2342]">
                  Featured {industry.title} Work
                </h2>
              </div>

              <div className="p-8 sm:p-10 rounded-3xl bg-[#F5F9FF] border border-[#E3ECF8] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#51607A] mb-2">
                    {industry.realCaseStudy.client}
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0F2342] mb-3">
                    {industry.realCaseStudy.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#51607A] leading-relaxed max-w-xl">
                    {industry.realCaseStudy.summary}
                  </p>
                </div>
                <Link
                  href={`/case-studies/${industry.realCaseStudy.slug}`}
                  className="shrink-0 px-6 py-3.5 rounded-xl bg-[#2563EB] text-white text-sm font-bold hover:bg-[#1D4ED8] transition-all shadow-sm"
                >
                  Read Case Study →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Section: Industry FAQs */}
        <section className="py-20 sm:py-24 bg-white border-b border-[#E3ECF8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Questions & Answers
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342]">
                Frequently asked questions for {industry.title}
              </h2>
            </div>

            <div className="space-y-4">
              {industry.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#F5F9FF] border border-[#E3ECF8]"
                >
                  <h3 className="text-base sm:text-lg font-bold text-[#0F2342] mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#51607A] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Final CTA Strip */}
        <section className="py-20 sm:py-24 text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2342] tracking-tight mb-4">
              Ready to scale your {industry.title.toLowerCase()} business?
            </h2>
            <p className="text-base sm:text-lg text-[#51607A] mb-8">
              Schedule a 30-minute growth evaluation. We analyze your customer acquisition funnel, ad spend efficiency, and conversion architecture.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/pricing#quote" variant="primary" size="lg">
                Book a Consultation
              </Button>
              <Button href="/industries" variant="secondary" size="lg">
                View All Industries
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
