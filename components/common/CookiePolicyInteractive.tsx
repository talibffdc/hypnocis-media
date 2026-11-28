"use client";

import React from "react";
import { openCookieManager } from "@/lib/consent";
import { activeCookiesList } from "@/content/legal/cookies";

export function CookiePolicyInteractive() {
  return (
    <div className="space-y-8">
      {/* Interactive Trigger Button */}
      <div className="p-6 rounded-2xl bg-[#F5F9FF] border border-[#E3ECF8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-[#0F2342] mb-1">
            Current Cookie Preferences
          </h3>
          <p className="text-sm text-[#51607A]">
            You can modify your preferences or withdraw consent for non-essential cookies at any time.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openCookieManager()}
          className="shrink-0 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold shadow-xs active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          Manage Cookie Preferences
        </button>
      </div>

      {/* Responsive Cookie Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#E3ECF8]">
        <table className="w-full text-left text-xs sm:text-[13px]">
          <thead className="bg-[#F5F9FF] border-b border-[#E3ECF8] text-[#0F2342] font-bold">
            <tr>
              <th className="p-3.5">Category</th>
              <th className="p-3.5">Cookie Name</th>
              <th className="p-3.5">Provider</th>
              <th className="p-3.5 min-w-[200px]">Purpose</th>
              <th className="p-3.5">Duration</th>
              <th className="p-3.5">Type</th>
              <th className="p-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3ECF8] text-[#334155]">
            {activeCookiesList.map((item) => (
              <tr key={item.name} className="hover:bg-[#F8FAFC] transition-colors">
                <td className="p-3.5 font-semibold text-[#0F2342]">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold ${
                      item.category === "Necessary"
                        ? "bg-[#E6F8F5] text-[#0F766E]"
                        : item.category === "Analytics"
                        ? "bg-[#EFF6FF] text-[#1D4ED8]"
                        : "bg-[#FAF5FF] text-[#6B21A8]"
                    }`}
                  >
                    {item.category}
                  </span>
                </td>
                <td className="p-3.5 font-mono text-xs text-[#0F2342] select-all font-semibold">
                  {item.name}
                </td>
                <td className="p-3.5 text-[#51607A]">{item.provider}</td>
                <td className="p-3.5 leading-relaxed text-[#334155]">{item.purpose}</td>
                <td className="p-3.5 text-[#51607A] whitespace-nowrap">{item.duration}</td>
                <td className="p-3.5 text-[#51607A] whitespace-nowrap">{item.type}</td>
                <td className="p-3.5 whitespace-nowrap">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      item.status === "Active"
                        ? "bg-[#ECFDF5] text-[#065F46] border border-[#10B981]/30"
                        : "bg-[#FFFBEB] text-[#92400E] border border-[#F59E0B]/30"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
