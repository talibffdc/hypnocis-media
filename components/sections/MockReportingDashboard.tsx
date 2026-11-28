import React from "react";

export function MockReportingDashboard() {
  return (
    <div className="rounded-3xl bg-white border border-[#E3ECF8] shadow-[0_16px_48px_rgba(15,35,66,0.06)] overflow-hidden">
      {/* Top Bar with Clear "Sample Data" Watermark */}
      <div className="bg-[#0F2342] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-[#10B981] animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
            Hypnocis Growth Portal v2.4
          </span>
          <span className="hidden sm:inline text-[#475569]">|</span>
          <span className="text-xs font-semibold text-white">Client Performance Hub</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider border border-[#14B8A6]/30 self-start sm:self-auto">
          Sample Data · Illustrative Mockup
        </div>
      </div>

      {/* Main Dashboard Canvas */}
      <div className="p-6 sm:p-8 bg-[#F8FAFC]">
        {/* KPI Quick Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-white border border-[#E3ECF8] shadow-xs">
            <div className="text-xs text-[#51607A] font-medium mb-1">Blended ROAS</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0F2342]">4.62x</div>
            <div className="text-xs text-[#065F46] bg-[#ECFDF5] px-1.5 py-0.5 rounded-md font-semibold mt-1 inline-block">
              ↑ +18.4% vs last period
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E3ECF8] shadow-xs">
            <div className="text-xs text-[#51607A] font-medium mb-1">Cost Per Acquisition (CPA)</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0F2342]">₹418</div>
            <div className="text-xs text-[#065F46] bg-[#ECFDF5] px-1.5 py-0.5 rounded-md font-semibold mt-1 inline-block">
              ↓ -12.1% efficiency gain
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E3ECF8] shadow-xs">
            <div className="text-xs text-[#51607A] font-medium mb-1">Tracked Revenue</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0F2342]">₹24.8L</div>
            <div className="text-xs text-[#51607A] font-medium mt-1">From ₹5.36L media spend</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#E3ECF8] shadow-xs">
            <div className="text-xs text-[#51607A] font-medium mb-1">Qualified Enquiries / Sales</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0F2342]">1,284</div>
            <div className="text-xs text-[#065F46] bg-[#ECFDF5] px-1.5 py-0.5 rounded-md font-semibold mt-1 inline-block">
              ↑ +24.6% volume surge
            </div>
          </div>
        </div>

        {/* Visual Charts & Attribution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Simulated Media Pacing Chart (8 cols) */}
          <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-[#E3ECF8] shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-[#0F2342] text-sm sm:text-base">
                  Campaign Spend & Conversion Pacing (Sample)
                </h3>
                <p className="text-xs text-[#51607A]">Daily attribution reconciliation: Meta + Google Ads</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#F1F5F9] text-[#475569]">
                Last 30 Days
              </span>
            </div>

            {/* Simulated Bar Graph */}
            <div className="h-44 flex items-end gap-2 pt-6 pb-2 px-2 border-b border-[#E3ECF8]">
              {[42, 58, 65, 48, 72, 85, 94, 78, 88, 92, 100, 89, 95, 110, 105, 120].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                  <div
                    style={{ height: `${h}px` }}
                    className="w-full rounded-t-md bg-gradient-to-t from-[#2563EB] to-[#14B8A6] opacity-85 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[11px] text-[#51607A] pt-2">
              <span>Day 01</span>
              <span>Day 15</span>
              <span>Day 30</span>
            </div>
          </div>

          {/* Simulated Channel Allocation (4 cols) */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E3ECF8] shadow-xs">
            <h3 className="font-bold text-[#0F2342] text-sm sm:text-base mb-1">
              Channel Contribution
            </h3>
            <p className="text-xs text-[#51607A] mb-4">Attributed revenue by acquisition platform</p>

            <div className="space-y-3.5">
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#0F2342] mb-1">
                  <span>Meta Ads (IG & FB)</span>
                  <span>58%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div className="h-full bg-[#2563EB] rounded-full" style={{ width: "58%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#0F2342] mb-1">
                  <span>Google Search & Shopping</span>
                  <span>32%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div className="h-full bg-[#14B8A6] rounded-full" style={{ width: "32%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#0F2342] mb-1">
                  <span>Organic Search (SEO)</span>
                  <span>10%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div className="h-full bg-[#64748B] rounded-full" style={{ width: "10%" }} />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E3ECF8] text-[11px] text-[#51607A] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              Verified via GA4 & Server CAPI Webhooks
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
