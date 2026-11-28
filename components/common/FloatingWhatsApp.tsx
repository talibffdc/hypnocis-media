"use client";

import React, { useState, useEffect } from "react";

export function FloatingWhatsApp() {
  const [cookieBannerActive, setCookieBannerActive] = useState(false);
  const [showPulseRing, setShowPulseRing] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const consent = localStorage.getItem("cookie_consent");
      setCookieBannerActive(!consent);

      const handler = () => {
        setCookieBannerActive(false);
      };
      window.addEventListener("cookie-consent-changed", handler);
      window.addEventListener("hypnocis-consent-updated", handler);

      // Stop pulse ring after 4 seconds
      const timer = setTimeout(() => {
        setShowPulseRing(false);
      }, 4000);

      return () => {
        window.removeEventListener("cookie-consent-changed", handler);
        window.removeEventListener("hypnocis-consent-updated", handler);
        clearTimeout(timer);
      };
    }
  }, []);

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918091955857";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Hypnocis Media, I would like to enquire about your services."
  )}`;

  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className={`fixed right-6 z-40 print:hidden transition-all duration-300 ease-out ${
        cookieBannerActive ? "bottom-24 sm:bottom-6 sm:right-6" : "bottom-6"
      }`}
    >
      <div className="relative group">
        {/* Soft pulse ring stopping after 4s */}
        {showPulseRing && (
          <span
            className="absolute -inset-1 rounded-full bg-[#25D366] opacity-70 animate-ping pointer-events-none"
            aria-hidden="true"
          />
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BA56] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_28px_rgba(37,211,102,0.55)] hover:-translate-y-1 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          {/* WhatsApp SVG Icon */}
          <svg
            className="w-7 h-7 fill-current"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.031 2c-5.507 0-9.982 4.475-9.982 9.982 0 1.76.459 3.479 1.331 4.992l-1.38 5.026 5.163-1.353c1.46.797 3.109 1.218 4.868 1.218 5.507 0 9.982-4.475 9.982-9.982 0-2.667-1.039-5.174-2.925-7.06-1.887-1.886-4.394-2.923-7.057-2.923zm5.828 14.184c-.244.686-1.42 1.309-1.956 1.393-.497.078-1.127.112-3.237-.76-2.697-1.116-4.408-3.856-4.542-4.035-.134-.179-1.089-1.447-1.089-2.76 0-1.313.686-1.957.93-2.221.244-.265.534-.33.712-.33.178 0 .356.002.512.01.167.008.39-.063.61.464.223.535.757 1.849.824 1.983.067.134.111.29.022.467-.089.178-.134.289-.267.445-.134.156-.28.349-.401.468-.134.133-.274.279-.118.547.156.268.694 1.144 1.488 1.85 1.022.909 1.884 1.192 2.152 1.325.267.134.423.112.579-.067.156-.178.668-.78 1.024-1.047.356-.267.712-.223.979-.134.267.089 1.692.798 1.982.942.289.145.49.212.556.323.067.111.067.646-.177 1.332z" />
          </svg>
        </a>
      </div>
    </aside>
  );
}
