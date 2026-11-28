import React from "react";

export function WhatsAppBanner() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918091955857";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Hypnocis Media, I would like to enquire about your digital marketing services."
  )}`;

  return (
    <section className="pb-24 sm:pb-28">
      <div
        className="px-6 py-10 sm:p-12 md:p-14 rounded-[28px] sm:rounded-[36px] text-white shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        style={{
          background: "linear-gradient(135deg, #064E3B, #0F766E)",
        }}
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#A7F3D0] text-xs font-bold uppercase tracking-wider mb-4 border border-white/15">
            <span className="w-2 h-2 rounded-full bg-[#34D399]" />
            Direct Communication
          </div>
          <h2 className="text-[26px] sm:text-[34px] md:text-[38px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white mb-3">
            Prefer to chat directly? Message us on WhatsApp
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#D1FAE5] m-0">
            Get a quick response to your questions within 4 business hours (Monday to Saturday, 9 AM to 7 PM IST). Direct message line: +91 80919 55857.
          </p>
        </div>

        <div className="shrink-0 w-full lg:w-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full lg:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm tracking-wide transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg
              className="w-5 h-5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.78 14.15c-.24.68-1.39 1.3-1.92 1.38-.5.08-1.13.12-3.32-.78-2.6-1.07-4.24-3.75-4.37-3.92-.13-.17-1.04-1.38-1.04-2.64s.66-1.87.89-2.13c.24-.25.52-.32.7-.32.18 0 .35 0 .5.01.16.01.38-.06.59.45.23.55.78 1.9.85 2.04.07.15.11.32.02.51-.08.19-.13.31-.26.46-.13.15-.28.34-.4.46-.13.13-.27.28-.12.53.15.26.68 1.11 1.45 1.8 1 .89 1.84 1.17 2.1 1.3.26.13.41.11.56-.06.15-.17.65-.76.82-1.02.18-.26.35-.22.59-.13.24.09 1.52.72 1.78.85.26.13.44.19.5.3.07.11.07.65-.17 1.33z" />
            </svg>
            <span>Chat on WhatsApp</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
