import React from "react";
import { aiMarketingContent } from "@/content/aiMarketing";

export function AiMarketing() {
  return (
    <section className="pb-24 sm:pb-28">
      <div
        className="px-6 py-10 sm:p-12 md:p-14 rounded-[28px] sm:rounded-[36px] text-white shadow-xl"
        style={{
          background: "linear-gradient(135deg, #0F2342, #1E3A8A)",
        }}
      >
        <div className="text-[13px] font-bold tracking-[0.14em] uppercase text-[#5EEAD4] mb-3.5 select-none">
          {aiMarketingContent.tag}
        </div>
        <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white max-w-[640px] mb-9">
          {aiMarketingContent.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6">
          {aiMarketingContent.features.map((feature, index) => (
            <div key={index}>
              <h3 className="text-[20px] font-bold text-white mb-2.5">
                {feature.title}
              </h3>
              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#C7D5EE] m-0">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
