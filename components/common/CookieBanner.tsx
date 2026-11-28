"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  getConsentState,
  saveConsentChoice,
  OPEN_MANAGER_EVENT,
  CookieConsentState,
} from "@/lib/consent";
import { CookieCustomiseModal } from "./CookieCustomiseModal";

export function CookieBanner() {
  const [consentState, setConsentState] = useState<CookieConsentState | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const state = getConsentState();
      setConsentState(state);
      if (!state.hasInteracted) {
        setShowBanner(true);
      }

      // Listen for manual requests to open the cookie manager
      const handleOpenManager = () => {
        setShowModal(true);
      };

      window.addEventListener(OPEN_MANAGER_EVENT, handleOpenManager);
      return () => {
        window.removeEventListener(OPEN_MANAGER_EVENT, handleOpenManager);
      };
    }
  }, []);

  const handleAcceptAll = () => {
    saveConsentChoice({ analytics: true, marketing: true });
    setShowBanner(false);
    setConsentState(getConsentState());
  };

  const handleRejectNonEssential = () => {
    saveConsentChoice({ analytics: false, marketing: false });
    setShowBanner(false);
    setConsentState(getConsentState());
  };

  const handleCustomise = () => {
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    const updated = getConsentState();
    setConsentState(updated);
    if (updated.hasInteracted) {
      setShowBanner(false);
    }
  };

  return (
    <>
      {/* Non-blocking Bottom Cookie Banner */}
      {showBanner && (
        <aside
          role="region"
          aria-label="Cookie consent banner"
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-xl z-40 p-5 bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl shadow-[0_16px_48px_rgba(15,35,66,0.18)] border border-[#E3ECF8] animate-in fade-in slide-in-from-bottom-4 duration-300 print:hidden"
        >
          <div className="flex items-start gap-3 mb-3">
            <div
              className="w-8 h-8 rounded-full bg-[#E6F8F5] text-[#0F766E] flex items-center justify-center shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <svg
                className="w-4 h-4 fill-none stroke-current"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-[14px] sm:text-[15px] font-bold text-[#0F2342] mb-1">
                Your Privacy & Cookie Choices
              </h2>
              <p className="text-[12px] sm:text-[13px] text-[#51607A] leading-relaxed">
                We use cookies to ensure site operations, remember preferences, and analyze
                usage under the Digital Personal Data Protection Act (DPDPA) and global privacy
                standards. You may accept all, reject non-essential cookies, or customise your
                preferences. Read our{" "}
                <Link
                  href="/cookie-policy"
                  className="text-[#2563EB] hover:underline font-medium"
                >
                  Cookie Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#2563EB] hover:underline font-medium"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Buttons of EQUAL visual weight */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="w-full py-2.5 px-3 rounded-xl bg-[#0F2342] hover:bg-[#1E3A8A] text-white text-xs sm:text-[13px] font-bold transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] text-center"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={handleRejectNonEssential}
              className="w-full py-2.5 px-3 rounded-xl bg-[#F5F9FF] hover:bg-[#E3ECF8] text-[#0F2342] text-xs sm:text-[13px] font-bold border border-[#CBD5E1] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] text-center"
            >
              Reject non-essential
            </button>
            <button
              type="button"
              onClick={handleCustomise}
              className="w-full py-2.5 px-3 rounded-xl bg-[#F5F9FF] hover:bg-[#E3ECF8] text-[#0F2342] text-xs sm:text-[13px] font-bold border border-[#CBD5E1] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] text-center"
            >
              Customise
            </button>
          </div>
        </aside>
      )}

      {/* Accessible Customise Preferences Modal */}
      <CookieCustomiseModal
        isOpen={showModal}
        onClose={handleModalClose}
        initialAnalytics={consentState?.analytics ?? false}
        initialMarketing={consentState?.marketing ?? false}
      />
    </>
  );
}
