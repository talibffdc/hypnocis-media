import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { careersContent } from "@/content/careers";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { JobApplicationForm } from "@/components/common/JobApplicationForm";

export const metadata: Metadata = {
  title: "Careers & Internships | Hypnocis Media",
  description:
    "Explore career and internship opportunities at Hypnocis Media. Apply to join our performance marketing and digital engineering team.",
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: "Careers & Internships | Hypnocis Media",
    description:
      "Explore career and internship opportunities at Hypnocis Media. Apply to join our performance marketing and digital engineering team.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/careers`,
    type: "website",
  },
};

export default function CareersPage() {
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
        name: "Careers",
        item: `${siteUrl}/careers`,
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
        {/* Header Section */}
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
                Careers
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-5 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
                {careersContent.tag}
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F2342] tracking-tight leading-[1.15] mb-5">
                {careersContent.heroTitle}
              </h1>
              <p className="text-lg text-[#51607A] leading-relaxed">
                {careersContent.heroSubtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Content Section: Open Positions Status & Internships */}
        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Open Positions Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E3ECF8] shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1F5F9] text-[#51607A] text-xs font-bold uppercase tracking-wider mb-4">
                Open Positions
              </div>
              <h2 className="text-2xl font-bold text-[#0F2342] mb-3">
                Current Openings
              </h2>
              <p className="text-base text-[#51607A] leading-relaxed m-0">
                {careersContent.noOpeningsMessage}
              </p>
            </div>

            {/* Internships Block */}
            <div
              className="rounded-3xl p-8 sm:p-10 text-white shadow-md"
              style={{
                background: "linear-gradient(135deg, #0F2342, #1E3A8A)",
              }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#5EEAD4] text-xs font-bold uppercase tracking-wider mb-4 border border-white/15">
                {careersContent.internship.title}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Internships at Hypnocis Media
              </h2>
              <p className="text-base sm:text-lg text-[#C7D5EE] leading-relaxed m-0">
                {careersContent.internship.description}
              </p>
            </div>

            {/* Application Form */}
            <div id="apply" className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E3ECF8] shadow-sm scroll-mt-24">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3 border border-[#14B8A6]/20">
                  General Application
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] mb-2">
                  Apply for future roles or internships
                </h2>
                <p className="text-sm text-[#51607A]">
                  Submit your details and CV below (PDF, DOC, DOCX up to 4 MB). We keep your application on file for recruitment and future opportunities.
                </p>
              </div>

              <JobApplicationForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
