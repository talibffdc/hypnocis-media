"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  metaAdsPortfolio,
  portfolioCategories,
  PortfolioCategory,
  MetaAdsClientPortfolio,
  formatPortfolioCurrency,
  formatPortfolioInteger,
} from "@/content/metaAdsPortfolio";

function formatFrequency(freq: number): string {
  return Number.isInteger(freq) ? freq.toFixed(1) : String(freq);
}

export function ClientCampaignCard({
  client,
  showCaseStudyLink = true,
}: {
  client: MetaAdsClientPortfolio;
  showCaseStudyLink?: boolean;
}) {
  return (
    <article className="bg-white rounded-3xl border border-[#E3ECF8] p-6 sm:p-8 shadow-[0_8px_30px_rgba(15,35,66,0.04)] flex flex-col justify-between gap-6">
      <div>
        {/* Card Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] bg-[#E6F8F5] px-2.5 py-1 rounded-md inline-block mb-2">
              {client.industry}
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F2342] tracking-tight">
              {client.brand}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {showCaseStudyLink && client.caseStudySlug && (
              <Link
                href={`/case-studies/${client.caseStudySlug}`}
                className="text-xs font-bold text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] px-3 py-1.5 rounded-lg transition-colors"
              >
                Full case study →
              </Link>
            )}
            {client.website && (
              <a
                href={client.website}
                target="_blank"
                rel="noopener nofollow"
                className="text-xs font-semibold text-[#51607A] hover:text-[#2563EB] bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1.5 rounded-lg transition-colors"
              >
                Visit site ↗
              </a>
            )}
          </div>
        </div>

        {/* Account-Level Totals (only rendered when supplied in source data) */}
        {client.accountSummary && (
          <div className="mb-5 p-4 rounded-2xl bg-[#F5F9FF] border border-[#DBEAFE]">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] mb-2.5">
              Ads Manager Account Summary
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              <div>
                <div className="text-[11px] text-[#51607A] font-medium">Total Campaigns</div>
                <div className="text-base sm:text-lg font-extrabold text-[#0F2342] tabular-nums">
                  {formatPortfolioInteger(client.accountSummary.campaignCount)}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#51607A] font-medium">
                  Total Amount Spent ({client.accountSummary.totalAmountSpent.currency})
                </div>
                <div className="text-base sm:text-lg font-extrabold text-[#0F2342] tabular-nums">
                  {formatPortfolioCurrency(
                    client.accountSummary.totalAmountSpent.value,
                    client.accountSummary.totalAmountSpent.currency
                  )}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#51607A] font-medium">Total Impressions</div>
                <div className="text-base sm:text-lg font-extrabold text-[#0F2342] tabular-nums">
                  {formatPortfolioInteger(client.accountSummary.totalImpressions)}
                </div>
              </div>
              {client.accountSummary.totalReach !== undefined && (
                <div>
                  <div className="text-[11px] text-[#51607A] font-medium">Total Reach</div>
                  <div className="text-base sm:text-lg font-extrabold text-[#0F2342] tabular-nums">
                    {formatPortfolioInteger(client.accountSummary.totalReach)}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Individual Sample Campaign Rows */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-3">
            Sample Ads Manager Campaigns ({client.sampleCampaigns.length})
          </div>
          <div className="space-y-3">
            {client.sampleCampaigns.map((camp, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                  <div className="text-xs sm:text-sm font-bold text-[#0F2342] leading-snug">
                    {camp.name}
                  </div>
                  <div className="shrink-0 inline-flex items-center gap-1.5 self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0]">
                    <span className="text-xs sm:text-sm font-extrabold text-[#0F2342]">
                      {formatPortfolioInteger(camp.result)}
                    </span>
                    <span className="text-[11px] font-semibold text-[#0F766E]">
                      {camp.resultType}
                    </span>
                  </div>
                </div>

                {/* Only render metrics explicitly present in source data */}
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#475569]">
                  {camp.costPerResult !== undefined && (
                    <div>
                      <span className="text-[#64748B]">Cost/result: </span>
                      <span className="font-bold text-[#0F2342]">
                        {formatPortfolioCurrency(camp.costPerResult, camp.currency || "INR")}
                      </span>
                    </div>
                  )}
                  {camp.amountSpent !== undefined && (
                    <div>
                      <span className="text-[#64748B]">Spent: </span>
                      <span className="font-bold text-[#0F2342]">
                        {formatPortfolioCurrency(camp.amountSpent, camp.currency || "INR")}
                      </span>
                    </div>
                  )}
                  {camp.reach !== undefined && (
                    <div>
                      <span className="text-[#64748B]">Reach: </span>
                      <span className="font-bold text-[#0F2342]">
                        {formatPortfolioInteger(camp.reach)}
                      </span>
                    </div>
                  )}
                  {camp.impressions !== undefined && (
                    <div>
                      <span className="text-[#64748B]">Impressions: </span>
                      <span className="font-bold text-[#0F2342]">
                        {formatPortfolioInteger(camp.impressions)}
                      </span>
                    </div>
                  )}
                  {camp.frequency !== undefined && (
                    <div>
                      <span className="text-[#64748B]">Frequency: </span>
                      <span className="font-bold text-[#0F2342]">
                        {formatFrequency(camp.frequency)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function MetaAdsPortfolio() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | PortfolioCategory>("all");

  const filteredClients =
    selectedCategory === "all"
      ? metaAdsPortfolio
      : metaAdsPortfolio.filter((c) => c.category === selectedCategory);

  const accountHighlights = metaAdsPortfolio.filter((c) => c.accountSummary);

  return (
    <section
      id="meta-ads-portfolio"
      className="py-16 sm:py-20 border-t border-[#E3ECF8] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold uppercase tracking-wider mb-4 border border-[#BFDBFE]">
            Meta Ads Campaign Performance
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2342] tracking-tight mb-4">
            Verified Ads Manager Snapshots Across 20 Brands
          </h2>
          <p className="text-sm sm:text-base text-[#51607A] leading-relaxed">
            Below are legible, verified campaign metrics and account summaries recorded directly from Meta Ads Manager across client campaigns. Sample rows represent individual campaigns and are shown with their exact reported currency and result type.
          </p>
        </div>

        {/* Account-Level Scale Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {accountHighlights.map((item) => (
            <div
              key={item.slug}
              className="rounded-3xl p-6 sm:p-8 text-white shadow-md"
              style={{
                background: "linear-gradient(125deg, #0F2342 0%, #1E3A8A 100%)",
              }}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#5EEAD4] mb-1">
                    {item.industry}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold">{item.brand}</h3>
                </div>
                {item.website && (
                  <a
                    href={item.website}
                    target="_blank"
                    rel="noopener nofollow"
                    className="text-xs font-semibold text-white/80 hover:text-white bg-white/10 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Website ↗
                  </a>
                )}
              </div>

              {item.accountSummary && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-white/15">
                  <div>
                    <div className="text-[11px] text-white/70">Total Campaigns</div>
                    <div className="text-lg sm:text-xl font-extrabold text-[#5EEAD4] tabular-nums">
                      {formatPortfolioInteger(item.accountSummary.campaignCount)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-white/70">
                      Amount Spent ({item.accountSummary.totalAmountSpent.currency})
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold tabular-nums">
                      {formatPortfolioCurrency(
                        item.accountSummary.totalAmountSpent.value,
                        item.accountSummary.totalAmountSpent.currency
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-white/70">Total Impressions</div>
                    <div className="text-lg sm:text-xl font-extrabold tabular-nums">
                      {formatPortfolioInteger(item.accountSummary.totalImpressions)}
                    </div>
                  </div>
                  {item.accountSummary.totalReach !== undefined && (
                    <div>
                      <div className="text-[11px] text-white/70">Total Reach</div>
                      <div className="text-lg sm:text-xl font-extrabold tabular-nums">
                        {formatPortfolioInteger(item.accountSummary.totalReach)}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2.5 mb-8"
          role="group"
          aria-label="Filter Meta Ads portfolio by sector"
        >
          {portfolioCategories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? "bg-[#0F2342] text-white shadow-xs"
                    : "bg-white text-[#51607A] border border-[#E3ECF8] hover:border-[#CBD5E1] hover:text-[#0F2342]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredClients.map((client) => (
            <ClientCampaignCard key={client.slug} client={client} />
          ))}
        </div>

        {/* Accuracy & Methodology Note */}
        <div className="mt-10 p-5 rounded-2xl bg-white border border-[#E3ECF8] text-xs text-[#64748B] leading-relaxed text-center">
          Figures shown reflect legible values captured from Ads Manager campaign records with exact currency and result types preserved. Sample campaign rows are individual campaign snapshots and are not summed into synthetic account totals. Brands without clearly legible numeric screenshots are omitted from numeric claims. See our{" "}
          <Link href="/disclaimer" className="text-[#2563EB] underline hover:text-[#1D4ED8]">
            Disclaimer
          </Link>
          .
        </div>
      </div>
    </section>
  );
}
