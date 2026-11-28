import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ContactForm } from "@/components/forms/ContactForm";
import { footerContent } from "@/content/footer";

export const metadata: Metadata = {
  title: "Contact Us & Project Inquiries | Hypnocis Media",
  description:
    "Get in touch with the digital growth squad at Hypnocis Media. Request a consultation, audit, or project proposal.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Hypnocis Media | Start Your Growth Project",
    description:
      "Schedule a consultation or submit a project brief for performance marketing, web engineering, or AI automation.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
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
        name: "Contact",
        item: `${siteUrl}/contact`,
      },
    ],
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918091955857";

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
        {/* Section: Hero */}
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
                Contact
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-5 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
                Direct Communication
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0F2342] tracking-tight leading-[1.12] mb-6">
                Let's discuss your next phase of growth
              </h1>
              <p className="text-lg sm:text-xl text-[#51607A] leading-relaxed">
                Whether you're looking to scale paid customer acquisition, re-engineer your web architecture, or eliminate manual bottlenecks with AI automations, we're ready to collaborate.
              </p>
            </div>
          </div>
        </section>

        {/* Section: Contact Grid & Form */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column: Direct Contact Info */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#0F2342] mb-4">
                    Contact information
                  </h2>
                  <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                    Our strategy team is based in India and operates across standard business hours (Monday–Friday, 9:30 AM – 6:30 PM IST).
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-white border border-[#E3ECF8] shadow-xs">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                      Direct Email
                    </div>
                    <div className="text-base font-semibold text-[#0F2342]">
                      {footerContent.contact.email}
                    </div>
                    <div className="text-xs text-[#51607A] mt-1">
                      Average response time: &lt; 24 business hours
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E3ECF8] shadow-xs">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#14B8A6] mb-1">
                      Phone & WhatsApp
                    </div>
                    <div className="text-base font-semibold text-[#0F2342]">
                      {footerContent.contact.phone}
                    </div>
                    <div className="mt-2">
                      <a
                        href={`https://wa.me/${whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14B8A6] hover:underline"
                      >
                        <span>💬</span> Chat on WhatsApp →
                      </a>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-[#E3ECF8] shadow-xs">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#51607A] mb-1">
                      Registered Office
                    </div>
                    <div className="text-sm font-semibold text-[#0F2342]">
                      {footerContent.ownerEntity}
                    </div>
                    <div className="text-xs text-[#51607A] mt-1">
                      {footerContent.contact.address}
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-2">
                      {footerContent.legalInfo}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
