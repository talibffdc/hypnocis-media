"use client";

import React, { useState } from "react";
import Link from "next/link";
import { freeToolsContent } from "@/content/tools";
import { SectionHeader } from "@/components/common/SectionHeader";

export function FreeTools() {
  const { adBudgetCalculator, roasCalculator } = freeToolsContent;

  // State for Ad Budget & ROI Calculator
  const [budgetStr, setBudgetStr] = useState("");
  const [cplStr, setCplStr] = useState("");
  const [conversionRateStr, setConversionRateStr] = useState("");
  const [aovStr, setAovStr] = useState("");

  // State for ROAS & Break-Even Calculator
  const [spendStr, setSpendStr] = useState("");
  const [revenueStr, setRevenueStr] = useState("");
  const [marginStr, setMarginStr] = useState("");
  const [ordersStr, setOrdersStr] = useState("");

  const parseNumber = (val: string): number => {
    const cleaned = val.replace(/[^0-9.]/g, "");
    if (!cleaned) return 0;
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  };

  // Calculations: Ad Budget
  const budget = parseNumber(budgetStr);
  const cpl = parseNumber(cplStr);
  const conversionRate = parseNumber(conversionRateStr);
  const aov = parseNumber(aovStr);

  const isBudgetValid = budget > 0 && cpl > 0 && conversionRate > 0;
  const estLeads = isBudgetValid ? Math.round(budget / cpl) : 0;
  const estSales = isBudgetValid ? Math.round(estLeads * (conversionRate / 100)) : 0;
  const estRevenue = isBudgetValid && aov > 0 ? Math.round(estSales * aov) : null;

  // Calculations: ROAS & Break-even
  const spend = parseNumber(spendStr);
  const revenue = parseNumber(revenueStr);
  const margin = parseNumber(marginStr);
  const orders = parseNumber(ordersStr);

  const isRoasValid = spend > 0 && revenue > 0 && margin > 0;
  const calculatedRoas = isRoasValid ? revenue / spend : 0;
  const breakEvenRoas = isRoasValid && margin > 0 ? 1 / (margin / 100) : 0;
  const profitOrLoss = isRoasValid ? revenue * (margin / 100) - spend : 0;
  const costPerOrder = isRoasValid && orders > 0 ? spend / orders : null;

  return (
    <section id="tools" className="pb-24 sm:pb-28 scroll-mt-20">
      <SectionHeader tag={freeToolsContent.tag} title={freeToolsContent.title} />

      <p className="text-[#51607A] text-center max-w-2xl mx-auto -mt-6 mb-12 text-sm sm:text-base">
        {freeToolsContent.description}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Card 1: Ad Budget & ROI Calculator */}
        <div className="bg-white rounded-[24px] p-6 sm:p-8 shadow-[0_12px_40px_rgba(15,35,66,0.08)] border border-[#E3ECF8] flex flex-col justify-between h-full">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-1">
              Planning Tool 1
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F2342] mb-2">
              {adBudgetCalculator.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#51607A] mb-6">
              {adBudgetCalculator.description}
            </p>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="tool-budget" className="block text-xs font-semibold text-[#51607A] mb-1.5">
                  {adBudgetCalculator.budgetLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="tool-budget"
                  type="text"
                  value={budgetStr}
                  onChange={(e) => setBudgetStr(e.target.value)}
                  placeholder="e.g. 50,000"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E3F7] bg-[#F5F9FF] text-sm text-[#0F2342] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/40 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="tool-cpl" className="block text-xs font-semibold text-[#51607A] mb-1.5">
                  {adBudgetCalculator.cplLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="tool-cpl"
                  type="text"
                  value={cplStr}
                  onChange={(e) => setCplStr(e.target.value)}
                  placeholder="e.g. 350"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E3F7] bg-[#F5F9FF] text-sm text-[#0F2342] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/40 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="tool-conv-rate" className="block text-xs font-semibold text-[#51607A] mb-1.5">
                  {adBudgetCalculator.conversionRateLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="tool-conv-rate"
                  type="text"
                  value={conversionRateStr}
                  onChange={(e) => setConversionRateStr(e.target.value)}
                  placeholder="e.g. 10"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E3F7] bg-[#F5F9FF] text-sm text-[#0F2342] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/40 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="tool-aov" className="block text-xs font-semibold text-[#51607A] mb-1.5">
                  {adBudgetCalculator.aovLabel}
                </label>
                <input
                  id="tool-aov"
                  type="text"
                  value={aovStr}
                  onChange={(e) => setAovStr(e.target.value)}
                  placeholder="e.g. 2,000"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E3F7] bg-[#F5F9FF] text-sm text-[#0F2342] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/40 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E3ECF8]">
            {isBudgetValid ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#F0F6FF] border border-[#D5E3F7]">
                    <div className="text-xs text-[#51607A] font-medium">{adBudgetCalculator.leadsLabel}</div>
                    <div className="text-2xl font-extrabold text-[#0F2342] mt-1">
                      {estLeads.toLocaleString("en-IN")}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]">
                    <div className="text-xs text-[#065F46] font-medium">{adBudgetCalculator.salesLabel}</div>
                    <div className="text-2xl font-extrabold text-[#065F46] mt-1">
                      {estSales.toLocaleString("en-IN")}
                    </div>
                  </div>
                  {estRevenue !== null && (
                    <div className="col-span-2 sm:col-span-1 p-3.5 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF]">
                      <div className="text-xs text-[#6B21A8] font-medium">{adBudgetCalculator.revenueLabel}</div>
                      <div className="text-2xl font-extrabold text-[#6B21A8] mt-1">
                        ₹{estRevenue.toLocaleString("en-IN")}
                      </div>
                    </div>
                  )}
                </div>
                <div className="text-[11px] text-[#51607A] bg-[#F8FAFC] p-2.5 rounded-lg border border-[#E2E8F0]">
                  <span className="font-semibold text-[#0F2342]">Formulas:</span> Leads = Budget ÷ CPL · Sales = Leads × (Conversion Rate ÷ 100){estRevenue !== null ? " · Revenue = Sales × AOV" : ""}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] text-center text-xs text-[#64748B]">
                Fill in your monthly budget, estimated CPL, and conversion rate above to view projected leads and sales.
              </div>
            )}

            <p className="text-[11px] text-[#64748B] mt-4 leading-relaxed">
              {adBudgetCalculator.disclaimer}
            </p>
          </div>
        </div>

        {/* Card 2: ROAS & Break-Even Calculator */}
        <div className="bg-white rounded-[24px] p-6 sm:p-8 shadow-[0_12px_40px_rgba(15,35,66,0.08)] border border-[#E3ECF8] flex flex-col justify-between h-full">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-1">
              Planning Tool 2
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F2342] mb-2">
              {roasCalculator.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#51607A] mb-6">
              {roasCalculator.description}
            </p>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="tool-spend" className="block text-xs font-semibold text-[#51607A] mb-1.5">
                  {roasCalculator.spendLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="tool-spend"
                  type="text"
                  value={spendStr}
                  onChange={(e) => setSpendStr(e.target.value)}
                  placeholder="e.g. 10,000"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E3F7] bg-[#F5F9FF] text-sm text-[#0F2342] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/40 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="tool-rev" className="block text-xs font-semibold text-[#51607A] mb-1.5">
                  {roasCalculator.revenueLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="tool-rev"
                  type="text"
                  value={revenueStr}
                  onChange={(e) => setRevenueStr(e.target.value)}
                  placeholder="e.g. 40,000"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E3F7] bg-[#F5F9FF] text-sm text-[#0F2342] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/40 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="tool-margin" className="block text-xs font-semibold text-[#51607A] mb-1.5">
                  {roasCalculator.marginLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="tool-margin"
                  type="text"
                  value={marginStr}
                  onChange={(e) => setMarginStr(e.target.value)}
                  placeholder="e.g. 25"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E3F7] bg-[#F5F9FF] text-sm text-[#0F2342] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/40 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="tool-orders" className="block text-xs font-semibold text-[#51607A] mb-1.5">
                  {roasCalculator.ordersLabel}
                </label>
                <input
                  id="tool-orders"
                  type="text"
                  value={ordersStr}
                  onChange={(e) => setOrdersStr(e.target.value)}
                  placeholder="e.g. 50"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5E3F7] bg-[#F5F9FF] text-sm text-[#0F2342] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/40 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E3ECF8]">
            {isRoasValid ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#F0F6FF] border border-[#D5E3F7]">
                    <div className="text-xs text-[#51607A] font-medium">{roasCalculator.roasLabel}</div>
                    <div className="text-2xl font-extrabold text-[#2563EB] mt-1">
                      {calculatedRoas.toFixed(2)}x
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1]">
                    <div className="text-xs text-[#51607A] font-medium">{roasCalculator.breakEvenRoasLabel}</div>
                    <div className="text-2xl font-extrabold text-[#0F2342] mt-1">
                      {breakEvenRoas.toFixed(2)}x
                    </div>
                  </div>

                  <div
                    className={`col-span-2 p-3.5 rounded-xl border ${
                      profitOrLoss > 0
                        ? "bg-[#ECFDF5] border-[#A7F3D0]"
                        : profitOrLoss === 0
                        ? "bg-[#F8FAFC] border-[#CBD5E1]"
                        : "bg-[#FEF2F2] border-[#FECACA]"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="text-xs font-medium text-[#51607A]">{roasCalculator.netProfitLabel}</div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          profitOrLoss > 0
                            ? "bg-[#10B981]/20 text-[#065F46]"
                            : profitOrLoss === 0
                            ? "bg-[#64748B]/20 text-[#334155]"
                            : "bg-[#EF4444]/20 text-[#991B1B]"
                        }`}
                      >
                        {profitOrLoss > 0 ? "Profitable" : profitOrLoss === 0 ? "Break-Even" : "Loss"}
                      </span>
                    </div>
                    <div
                      className={`text-2xl font-extrabold mt-1 ${
                        profitOrLoss > 0
                          ? "text-[#065F46]"
                          : profitOrLoss === 0
                          ? "text-[#0F2342]"
                          : "text-[#DC2626]"
                      }`}
                    >
                      {profitOrLoss > 0
                        ? `+₹${Math.round(profitOrLoss).toLocaleString("en-IN")}`
                        : profitOrLoss < 0
                        ? `-₹${Math.abs(Math.round(profitOrLoss)).toLocaleString("en-IN")}`
                        : "₹0"}
                    </div>
                  </div>

                  {costPerOrder !== null && (
                    <div className="col-span-2 p-3 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex justify-between items-center">
                      <span className="text-xs font-semibold text-[#166534]">{roasCalculator.costPerOrderLabel}</span>
                      <span className="text-base font-extrabold text-[#166534]">
                        ₹{Math.round(costPerOrder).toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-[11px] text-[#51607A] bg-[#F8FAFC] p-2.5 rounded-lg border border-[#E2E8F0] space-y-1">
                  <div className="font-semibold text-[#0F2342]">Plain Language Formulas:</div>
                  <div>• ROAS = Revenue ÷ Ad Spend</div>
                  <div>• Break-Even ROAS = 1 ÷ (Profit Margin ÷ 100)</div>
                  <div>• Profit / Loss = (Revenue × Profit Margin ÷ 100) − Ad Spend</div>
                  {costPerOrder !== null && <div>• Cost Per Order = Ad Spend ÷ Orders</div>}
                </div>

                <div className="p-3 rounded-xl bg-[#E6F8F5] border border-[#14B8A6]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <span className="text-xs text-[#0F766E] font-medium">
                    Want an audit of your ad performance and unit economics?
                  </span>
                  <Link
                    href="#audit"
                    className="text-xs font-bold text-[#0F766E] hover:text-[#0D5F58] underline underline-offset-2 shrink-0"
                  >
                    Request Free Audit →
                  </Link>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] text-center text-xs text-[#64748B]">
                Fill in ad spend, attributed revenue, and gross profit margin above to calculate your ROAS and profitability.
              </div>
            )}

            <p className="text-[11px] text-[#64748B] mt-4 leading-relaxed">
              {roasCalculator.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
