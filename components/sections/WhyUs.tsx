import React from "react";
import { whyUsContent } from "@/content/whyUs";
import { SectionHeader } from "@/components/common/SectionHeader";

export function WhyUs() {
  return (
    <section className="pb-24 sm:pb-28">
      <SectionHeader
        tag={whyUsContent.tag}
        title={whyUsContent.title}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {whyUsContent.items.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-[24px] p-7 sm:p-8 shadow-[0_12px_40px_rgba(15,35,66,0.08)] border border-[#E3ECF8] hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,35,66,0.12)] transition-all duration-300"
          >
            <h3 className="text-[20px] font-bold text-[#0F2342] mb-2.5">
              {item.title}
            </h3>
            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#51607A] m-0">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
