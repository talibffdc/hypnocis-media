import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { aboutContent } from "@/content/about";
import { teamContent } from "@/content/team";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "About Us | Hypnocis Media",
  description:
    "Learn about Hypnocis Media (Hypnocis Ventures Pvt. Ltd.), our startup journey, founders, and performance marketing philosophy.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Hypnocis Media",
    description:
      "Learn about Hypnocis Media (Hypnocis Ventures Pvt. Ltd.), our startup journey, founders, and performance marketing philosophy.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/about`,
    type: "website",
  },
};

export default function AboutPage() {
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
        name: "About Us",
        item: `${siteUrl}/about`,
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
        <section className="pt-12 pb-20 sm:pb-24 border-b border-[#E3ECF8] bg-white">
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
                About Us
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-5 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
                {aboutContent.tag}
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0F2342] tracking-tight leading-[1.12] mb-6">
                {aboutContent.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#51607A] leading-relaxed mb-8">
                {aboutContent.brandStatement}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button href="/pricing#quote" variant="primary" size="lg" showArrow>
                  Work with our team
                </Button>
                <Link
                  href="/how-we-work"
                  className="px-6 py-3.5 rounded-full bg-[#F5F9FF] hover:bg-[#E3ECF8] text-[#0F2342] font-bold text-sm border border-[#CBD5E1] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  See how we work →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Our Story */}
        <section className="py-20 sm:py-24 border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                  Genesis & Journey
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342] leading-tight">
                  {aboutContent.story.heading}
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#334155] leading-relaxed">
                {aboutContent.story.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Founder Message */}
        <section className="py-20 sm:py-24 bg-white border-b border-[#E3ECF8]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 sm:p-12 rounded-3xl bg-[#F5F9FF] border border-[#E3ECF8] shadow-xs flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="shrink-0 text-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-[#0F2342] to-[#1E3A8A] text-[#5EEAD4] flex items-center justify-center font-extrabold text-2xl sm:text-3xl shadow-sm mb-3 mx-auto">
                  {aboutContent.founder.initials}
                </div>
                <div className="font-bold text-[#0F2342] text-base">
                  {aboutContent.founder.name}
                </div>
                <div className="text-xs text-[#51607A]">
                  {aboutContent.founder.role}
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  Founder Message
                </div>
                <blockquote className="text-lg sm:text-xl font-bold text-[#0F2342] italic leading-snug">
                  &ldquo;{aboutContent.founder.quote}&rdquo;
                </blockquote>
                <div className="text-sm font-semibold text-[#0F2342] pt-2">
                  — Harsha Pandey, CEO and Co-founder, Hypnocis Media
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Meet the Founders (Team Grid) */}
        <section className="py-20 sm:py-24 border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                {teamContent.tag}
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342] mb-3">
                {teamContent.title}
              </h2>
              <p className="text-base text-[#51607A]">
                {teamContent.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto gap-8">
              {teamContent.members.map((member) => (
                <div
                  key={member.id}
                  className="p-8 rounded-3xl bg-white border border-[#E3ECF8] shadow-xs flex items-center gap-5 hover:border-[#CBD5E1] transition-all"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0F2342] to-[#1E3A8A] text-[#5EEAD4] flex items-center justify-center font-extrabold text-xl shrink-0 shadow-sm">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F2342] text-xl mb-1">
                      {member.name}
                    </h3>
                    <div className="text-sm font-semibold text-[#0F766E]">
                      {member.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Strip with Corporate Ownership Line */}
        <section className="py-20 sm:py-24 bg-[#0F2342] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Partner with a dedicated growth team
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] mb-8 max-w-2xl mx-auto leading-relaxed">
              Let&apos;s review your channels and build a disciplined scaling roadmap together.
            </p>
            <div className="mb-6">
              <Button href="/pricing#quote" variant="primary" size="lg" showArrow>
                Book your consultation
              </Button>
            </div>
            <div className="text-xs text-[#94A3B8] select-all">
              {aboutContent.ownershipStatement}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
