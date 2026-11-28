import React from "react";
import { testimonialsContent } from "@/content/testimonials";
import { SectionHeader } from "@/components/common/SectionHeader";

export function Testimonials() {
  return (
    <section className="pb-24 sm:pb-28">
      <SectionHeader
        tag={testimonialsContent.tag}
        title={testimonialsContent.title}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonialsContent.testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white rounded-[24px] p-7 sm:p-8 shadow-[0_12px_40px_rgba(15,35,66,0.08)] border border-[#E3ECF8] flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,35,66,0.12)] transition-all duration-300"
          >
            <p className="text-[17px] text-[#0F2342] leading-[1.65] m-0 italic">
              {testimonial.quote}
            </p>
            <div className="mt-[22px] pt-4 border-t border-[#E3ECF8]/60">
              <div className="font-bold text-[#0F2342] text-[15px]">
                {testimonial.name}
              </div>
              <div className="text-[14px] text-[#51607A] mt-0.5">
                {testimonial.role}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
