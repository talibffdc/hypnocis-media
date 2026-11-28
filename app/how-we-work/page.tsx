import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { howWeWorkContent } from "@/content/howWeWork";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Process } from "@/components/sections/Process";
import { MockReportingDashboard } from "@/components/sections/MockReportingDashboard";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "How We Work & Reporting | Hypnocis Media",
  description:
    "Explore our 5-step delivery process, live sample reporting dashboards, KPI attribution frameworks, and agency comparison matrix.",
  alternates: {
    canonical: "/how-we-work",
  },
};

export default function HowWeWorkPage() {
  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#0F2342] flex flex-col selection:bg-[#14B8A6]/20">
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
                How We Work
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-5 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
                {howWeWorkContent.tag}
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0F2342] tracking-tight leading-[1.12] mb-6">
                {howWeWorkContent.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#51607A] leading-relaxed mb-8">
                {howWeWorkContent.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button href="/pricing#quote" variant="primary" size="lg" showArrow>
                  Start a project
                </Button>
                <a
                  href="#reporting"
                  className="px-6 py-3.5 rounded-full bg-[#F5F9FF] hover:bg-[#E3ECF8] text-[#0F2342] font-bold text-sm border border-[#CBD5E1] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  View sample reporting ↓
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Animated 5-Step Connected Chain */}
        <section className="py-20 sm:py-24 border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Process />
          </div>
        </section>

        {/* Section 2: Detailed 5-Step Process Cards */}
        <section className="py-20 sm:py-24 bg-white border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Detailed Scope
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342]">
                What happens in each stage
              </h2>
            </div>

            <div className="space-y-8">
              {howWeWorkContent.processSteps.map((step) => (
                <div
                  key={step.number}
                  className="p-8 sm:p-10 rounded-3xl bg-[#F5F9FF] border border-[#E3ECF8] shadow-xs"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E3ECF8]">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#0F2342] text-white flex items-center justify-center font-mono font-bold text-lg shrink-0">
                        {step.number}
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-[#0F2342]">
                          {step.name}
                        </h3>
                        <p className="text-sm text-[#51607A]">{step.headline}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* What we do */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-3">
                        What We Do
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                        {step.whatWeDo.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#14B8A6] font-bold">›</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-3">
                        Deliverables
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                        {step.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#2563EB] font-bold">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What we need from client */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#B45309] mb-3">
                        What We Need From You
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                        {step.whatWeNeedFromClient.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#F59E0B] font-bold">↳</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: How We Report (Sample UI + Cadence + KPIs) */}
        <section id="reporting" className="py-20 sm:py-24 border-b border-[#E3ECF8] scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Attribution & Dashboards
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342] mb-4">
                How we report performance
              </h2>
              <p className="text-base text-[#51607A]">
                No static monthly PDF decks with vanity impressions. You receive clear weekly performance reports tracking traffic, leads, CPL, and ROAS with concise video walkthroughs.
              </p>
            </div>

            {/* Mock Reporting Dashboard UI Component */}
            <div className="mb-16">
              <MockReportingDashboard />
            </div>

            {/* Reporting Cadence Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {howWeWorkContent.reportingCadence.map((item) => (
                <div
                  key={item.frequency}
                  className="p-6 rounded-3xl bg-white border border-[#E3ECF8] shadow-xs"
                >
                  <div className="text-xs font-bold text-[#0F766E] uppercase mb-1">
                    {item.channel.replace(/\s*\[BRACKET\]/g, "")}
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2342] mb-2">
                    {item.frequency}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#51607A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* KPIs Tracked by Goal */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#E3ECF8]">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F2342] mb-6">
                KPIs we measure, grouped by commercial goal
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {howWeWorkContent.kpiGroups.map((group) => (
                  <div
                    key={group.goal}
                    className="p-5 rounded-2xl bg-[#F5F9FF] border border-[#E3ECF8]"
                  >
                    <h4 className="font-bold text-[#0F2342] text-sm mb-1">
                      {group.goal}
                    </h4>
                    <p className="text-[11px] text-[#51607A] mb-4">
                      {group.description}
                    </p>
                    <ul className="space-y-2.5">
                      {group.kpis.map((kpi) => (
                        <li key={kpi.name} className="text-xs">
                          <div className="font-bold text-[#0F2342]">{kpi.name}</div>
                          <div className="text-[11px] text-[#51607A] leading-tight">
                            {kpi.description}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Comparison Table */}
        <section className="py-20 sm:py-24 bg-white border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Objective Evaluation
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342] mb-3">
                {howWeWorkContent.comparisonTable.title}
              </h2>
              <p className="text-base text-[#51607A]">
                {howWeWorkContent.comparisonTable.subtitle}
              </p>
            </div>

            <ComparisonTable />
          </div>
        </section>

        {/* Section 5: Our Promise Block */}
        <section className="py-20 sm:py-24 border-b border-[#E3ECF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-2">
                Commitment to Clients
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342]">
                {howWeWorkContent.ourPromise.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {howWeWorkContent.ourPromise.items.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-3xl bg-white border border-[#E3ECF8] shadow-xs"
                >
                  <div className="w-8 h-8 rounded-full bg-[#E6F8F5] text-[#0F766E] flex items-center justify-center font-bold text-xs mb-3">
                    ✓
                  </div>
                  <h3 className="font-bold text-[#0F2342] text-[15px] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#51607A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Internal Review Note */}
            <div className="text-center text-xs text-[#64748B] italic">
              [Note: Terms above reflect our operating standards; verified by Hypnocis Ventures Pvt. Ltd.]
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 sm:py-24 bg-[#0F2342] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Ready to work with a structured growth partner?
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] mb-8 max-w-2xl mx-auto leading-relaxed">
              Book a free consultation and let's map out your initial 90-day scaling sprint.
            </p>
            <Button href="/pricing#quote" variant="primary" size="lg" showArrow>
              Book your consultation
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
