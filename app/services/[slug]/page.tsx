import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { servicesContent } from "@/content/services";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/common/Button";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesContent.services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesContent.services.find((s) => s.slug === slug);
  if (!service) return {};

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    title: `${service.title} | Hypnocis Media`,
    description: service.promise,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} | Hypnocis Media`,
      description: service.promise,
      url: `${siteUrl}/services/${slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesContent.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // Related services
  const relatedServices = servicesContent.services.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );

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
        name: "Services",
        item: `${siteUrl}/#services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${siteUrl}/services/${slug}`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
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
        {/* Hero Section */}
        <section className="pt-12 pb-20 sm:pb-24 border-b border-[#E3ECF8] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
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
                href="/#services"
                className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
              >
                Services
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                /
              </span>
              <span className="text-[#0F2342] font-semibold" aria-current="page">
                {service.title}
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-5 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
                {service.tagline}
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0F2342] tracking-tight leading-[1.12] mb-6">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#51607A] leading-relaxed mb-8">
                {service.promise}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button href="/pricing#quote" variant="primary" size="lg" showArrow>
                  Enquire about {service.title}
                </Button>
                <a
                  href="#deliverables"
                  className="px-6 py-3.5 rounded-full bg-[#F5F9FF] hover:bg-[#E3ECF8] text-[#0F2342] font-bold text-sm border border-[#CBD5E1] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  See deliverables ↓
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Who It Is For */}
        <section className="py-20 sm:py-24 border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Ideal Profile
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342]">
                Who this service is engineered for
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.whoItIsFor.map((item, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-[#E3ECF8] shadow-xs flex flex-col justify-between"
                >
                  <div className="w-10 h-10 rounded-2xl bg-[#E6F8F5] text-[#0F766E] flex items-center justify-center font-bold text-sm mb-4">
                    0{idx + 1}
                  </div>
                  <p className="text-[15px] sm:text-base text-[#334155] leading-relaxed font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: What Is Included (Deliverables) */}
        <section id="deliverables" className="py-20 sm:py-24 bg-white border-b border-[#E3ECF8] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Scope & Scope Items
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342] mb-4">
                What is included in the engagement
              </h2>
              <p className="text-base text-[#51607A]">
                Every component is documented, executed, and handed over with full ownership.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-3xl bg-[#F5F9FF] border border-[#E3ECF8] hover:border-[#CBD5E1] transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-xs font-bold mb-4 shadow-xs">
                    ✓
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2342] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#51607A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: How We Deliver (Steps) */}
        <section className="py-20 sm:py-24 border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Delivery Methodology
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342]">
                How we deliver {service.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {service.deliverySteps.map((step) => (
                <div
                  key={step.step}
                  className="p-6 rounded-3xl bg-white border border-[#E3ECF8] relative"
                >
                  <div className="text-3xl font-extrabold text-[#2563EB]/25 mb-3 font-mono">
                    {step.step}
                  </div>
                  <h3 className="text-base font-bold text-[#0F2342] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#51607A] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Real Case Studies */}
        {service.caseStudies.length > 0 && (
          <section className="py-20 sm:py-24 border-b border-[#E3ECF8]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                  Case Studies
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342]">
                  Featured work in {service.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {service.caseStudies.map((cs) => (
                  <Link
                    key={cs.slug}
                    href={`/case-studies/${cs.slug}`}
                    className="p-8 rounded-3xl bg-white border border-[#E3ECF8] shadow-xs hover:border-[#2563EB]/40 hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                        {cs.industry} · {cs.client}
                      </div>
                      <h3 className="text-xl font-bold text-[#0F2342] group-hover:text-[#2563EB] transition-colors mb-3">
                        {cs.title}
                      </h3>
                      <p className="text-sm text-[#51607A] leading-relaxed">
                        {cs.summary}
                      </p>
                    </div>
                    <div className="pt-6 mt-6 border-t border-[#E3ECF8] text-xs font-semibold text-[#2563EB] flex items-center gap-1">
                      Read full case study →
                    </div>
                  </Link>
                ))}
              </div>

              {service.slug === "performance-marketing" && (
                <div className="mt-10 text-center">
                  <Link
                    href="/case-studies#meta-ads-portfolio"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>Explore verified Meta Ads campaign snapshots across 20 brands →</span>
                  </Link>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Section: Service FAQs */}
        <section className="py-20 sm:py-24 bg-white border-b border-[#E3ECF8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Questions & Answers
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342]">
                Frequently asked questions
              </h2>
            </div>

            <div className="space-y-4">
              {service.faqs.map((faq, idx) => (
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

        {/* Section: Related Services */}
        {relatedServices.length > 0 && (
          <section className="py-20 sm:py-24 border-b border-[#E3ECF8]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-10">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                  Integrated Execution
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342]">
                  Frequently paired with {service.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}`}
                    className="p-6 rounded-3xl bg-white border border-[#E3ECF8] hover:border-[#2563EB]/40 hover:shadow-md transition-all group block"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                      Service
                    </div>
                    <h3 className="text-lg font-bold text-[#0F2342] group-hover:text-[#2563EB] transition-colors mb-2">
                      {rel.title} →
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#51607A] leading-relaxed">
                      {rel.promise}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA Banner */}
        <section className="py-20 sm:py-24 bg-[#0F2342] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Ready to scale your brand with {service.title}?
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] mb-8 max-w-2xl mx-auto leading-relaxed">
              Book a consultation to review your current performance and receive an honest audit.
            </p>
            <Button
              href="/pricing#quote"
              variant="primary"
              size="lg"
              showArrow
            >
              Book consultation
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
