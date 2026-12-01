import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies } from "@/content/caseStudies";
import { metaAdsPortfolio } from "@/content/metaAdsPortfolio";
import { ClientCampaignCard } from "@/components/sections/MetaAdsPortfolio";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/common/Button";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    return {
      title: "Case Study Not Found | Hypnocis Media",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    title: `${study.client} Case Study | Hypnocis Media`,
    description: study.summary,
    alternates: {
      canonical: `/case-studies/${study.slug}`,
    },
    openGraph: {
      title: `${study.client} Case Study | Hypnocis Media`,
      description: study.summary,
      url: `${siteUrl}/case-studies/${study.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    notFound();
  }

  const portfolioSnapshot = metaAdsPortfolio.find(
    (item) => item.caseStudySlug === study.slug
  );

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // Article JSON-LD strictly using verified facts with NO invented dates or fields
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.summary,
    url: `${siteUrl}/case-studies/${study.slug}`,
    publisher: {
      "@type": "Corporation",
      name: "Hypnocis Media",
      url: siteUrl,
      parentOrganization: {
        "@type": "Corporation",
        name: "Hypnocis Ventures Pvt. Ltd.",
      },
    },
    about: {
      "@type": "Organization",
      name: study.client,
    },
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: study.client,
        item: `${siteUrl}/case-studies/${study.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#0F2342] flex flex-col selection:bg-[#14B8A6]/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Navbar />
      </div>

      <main className="flex-1 pt-8 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#51607A]"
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
              href="/case-studies"
              className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
            >
              Case Studies
            </Link>
            <span aria-hidden="true" className="text-[#CBD5E1]">
              /
            </span>
            <span className="text-[#0F2342] font-semibold" aria-current="page">
              {study.client}
            </span>
          </nav>

          {/* Header Block */}
          <header className="mb-10 p-6 sm:p-10 rounded-3xl bg-white border border-[#E3ECF8] shadow-[0_8px_30px_rgba(15,35,66,0.04)]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-4 border border-[#14B8A6]/20">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
              {study.industry}
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342] tracking-tight leading-tight mb-6">
              {study.title}
            </h1>

            {/* Frontmatter Metadata Block */}
            <div className="pt-6 border-t border-[#E3ECF8] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <div>
                  <span className="text-[#64748B] font-medium">Client: </span>
                  <span className="font-bold text-[#0F2342]">{study.client}</span>
                </div>

                <div>
                  <span className="text-[#64748B] font-medium">Industry: </span>
                  <span className="font-semibold text-[#0F2342]">{study.industry}</span>
                </div>

                {study.location && (
                  <div>
                    <span className="text-[#64748B] font-medium">Location: </span>
                    <span className="font-semibold text-[#0F2342]">{study.location}</span>
                  </div>
                )}

                {study.founder && (
                  <div>
                    <span className="text-[#64748B] font-medium">Founder / Leadership: </span>
                    <span className="font-semibold text-[#0F2342]">{study.founder}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div>
                  <span className="text-[#64748B] font-medium">Engagement: </span>
                  <span className="font-semibold text-[#0F2342]">{study.engagement}</span>
                </div>

                {study.partnershipStarted && (
                  <div>
                    <span className="text-[#64748B] font-medium">Partnership Started: </span>
                    <span className="font-semibold text-[#0F2342]">{study.partnershipStarted}</span>
                  </div>
                )}

                {study.website && (
                  <div>
                    <span className="text-[#64748B] font-medium">Website: </span>
                    <a
                      href={`https://${study.website}`}
                      target="_blank"
                      rel="noopener nofollow"
                      className="font-semibold text-[#2563EB] hover:underline"
                    >
                      {study.website}
                    </a>
                  </div>
                )}

                <div>
                  <span className="text-[#64748B] font-medium">Services Provided: </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {study.services.map((srv, idx) => (
                      <span
                        key={idx}
                        className="bg-[#F1F5F9] text-[#334155] px-2 py-0.5 rounded text-[11px] font-medium"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Full Markdown Text Body */}
          <article className="bg-white rounded-3xl border border-[#E3ECF8] p-6 sm:p-10 md:p-12 shadow-[0_8px_30px_rgba(15,35,66,0.03)] space-y-8">
            {study.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F2342] tracking-tight">
                  {section.title}
                </h2>
                <div className="space-y-3.5 text-[15px] sm:text-[16px] leading-[1.75] text-[#334155]">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {section.bulletPoints && section.bulletPoints.length > 0 && (
                  <ul className="space-y-2 pl-4 text-[15px] leading-relaxed text-[#334155] list-disc">
                    {section.bulletPoints.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {portfolioSnapshot && (
              <section className="pt-6 border-t border-[#E3ECF8] space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Verified Ads Manager Snapshot
                </div>
                <ClientCampaignCard client={portfolioSnapshot} showCaseStudyLink={false} />
              </section>
            )}

            {/* Bottom Actions and Footnote */}
            <div className="pt-8 border-t border-[#E3ECF8] space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#51607A] hover:text-[#0F2342] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Back to all case studies</span>
                </Link>

                <Link href="/contact">
                  <Button variant="primary">
                    Want results like this? Book a consultation
                  </Button>
                </Link>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-center text-xs text-[#64748B] leading-relaxed">
                Results shown are specific to this client and do not guarantee future performance. See our{" "}
                <Link href="/disclaimer" className="text-[#2563EB] underline hover:text-[#1D4ED8]">
                  Disclaimer
                </Link>
                .
              </div>
            </div>
          </article>
        </div>
      </main>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Footer />
      </div>
    </div>
  );
}
