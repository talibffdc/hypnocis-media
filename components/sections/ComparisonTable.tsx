import React from "react";
import { howWeWorkContent } from "@/content/howWeWork";

export function ComparisonTable() {
  const { comparisonTable } = howWeWorkContent;

  return (
    <div className="overflow-x-auto rounded-3xl border border-[#E3ECF8] bg-white shadow-xs">
      <table className="w-full text-left text-xs sm:text-[14px]">
        <thead>
          <tr className="border-b border-[#E3ECF8] bg-[#F5F9FF]">
            <th className="p-4 sm:p-5 font-bold text-[#0F2342] w-1/4">Dimension</th>
            <th className="p-4 sm:p-5 font-bold text-[#1D4ED8] bg-[#EFF6FF] w-1/3 border-x border-[#DBEAFE]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                Hypnocis Media
              </div>
            </th>
            <th className="p-4 sm:p-5 font-bold text-[#475569] w-1/5">In-House Team</th>
            <th className="p-4 sm:p-5 font-bold text-[#475569] w-1/5">Freelancers</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E3ECF8] text-[#334155]">
          {comparisonTable.rows.map((row) => (
            <tr key={row.dimension} className="hover:bg-[#F8FAFC] transition-colors">
              <td className="p-4 sm:p-5 font-bold text-[#0F2342] bg-[#F8FAFC]/50 align-top">
                {row.dimension}
              </td>
              <td className="p-4 sm:p-5 font-medium text-[#0F2342] bg-[#EFF6FF]/40 border-x border-[#DBEAFE] align-top leading-relaxed">
                <div className="flex items-start gap-2">
                  <span className="text-[#2563EB] font-bold text-sm shrink-0">✓</span>
                  <span>{row.hypnocis}</span>
                </div>
              </td>
              <td className="p-4 sm:p-5 text-[#51607A] align-top leading-relaxed">
                {row.inHouse}
              </td>
              <td className="p-4 sm:p-5 text-[#51607A] align-top leading-relaxed">
                {row.freelancer}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
