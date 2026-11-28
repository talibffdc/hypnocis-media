import React from "react";
import { finalCtaContent } from "@/content/finalCta";
import { Button } from "@/components/common/Button";

export function FinalCta() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918091955857";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Hypnocis Media, I would like to enquire about your digital marketing services."
  )}`;

  return (
    <section
      id="contact"
      className="relative text-center px-6 py-16 sm:px-8 sm:py-20 md:py-[84px] rounded-[32px] sm:rounded-[40px] text-white mb-14 overflow-hidden shadow-2xl scroll-mt-16"
      style={{
        background: "linear-gradient(135deg, #0F2342, #1E3A8A)",
      }}
    >
      {/* Top-Right Ambient Cyan Glow */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 w-[320px] h-[320px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(20, 184, 166, 0.50), transparent 68%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[680px] mx-auto">
        <h2 className="text-[32px] sm:text-[42px] md:text-[50px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white mb-4">
          {finalCtaContent.title}
        </h2>
        <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#C7D5EE] max-w-[480px] mx-auto mb-8 sm:mb-9">
          {finalCtaContent.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Primary Consultation Button */}
          <Button
            href={finalCtaContent.primaryCta.href}
            variant="secondary"
            size="lg"
            showArrow
          >
            {finalCtaContent.primaryCta.label}
          </Button>

          {/* WhatsApp Direct Chat Button */}
          <Button
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="lg"
          >
            {finalCtaContent.secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
