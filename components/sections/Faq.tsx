"use client";

import React, { useState } from "react";
import Link from "next/link";
import { homeFaqs } from "@/content/faq";
import { SectionHeader } from "@/components/common/SectionHeader";

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="max-w-[820px] mx-auto pb-24 sm:pb-28" aria-label="FAQ">
      <SectionHeader
        tag="FAQs"
        title="Frequently asked questions"
      />

      <div className="flex flex-col gap-3.5 mb-8">
        {homeFaqs.map((faq, idx) => {
          const isOpen = openIdx === idx;

          return (
            <div
              key={idx}
              className="bg-white rounded-[20px] border border-[#E3ECF8] overflow-hidden shadow-sm transition-all duration-200"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                aria-controls={`home-faq-answer-${idx}`}
                className="w-full text-left px-7 py-6 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <h3 className="text-[17px] sm:text-[19px] font-bold text-[#0F2342] m-0">
                  {faq.question}
                </h3>
                <span
                  className={`w-7 h-7 rounded-full bg-[#F5F9FF] border border-[#D5E3F7] flex items-center justify-center shrink-0 text-[#2563EB] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </button>

              {isOpen && (
                <div
                  id={`home-faq-answer-${idx}`}
                  className="px-7 pb-6 pt-0 text-[14px] sm:text-[15px] leading-[1.65] text-[#51607A] animate-in fade-in duration-200"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <Link
          href="/pricing#faq"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
        >
          View all 20 questions on our Plans and pricing page →
        </Link>
      </div>
    </section>
  );
}
