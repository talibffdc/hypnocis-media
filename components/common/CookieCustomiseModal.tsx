"use client";

import React, { useEffect, useRef, useState } from "react";
import { saveConsentChoice } from "@/lib/consent";

interface CookieCustomiseModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAnalytics?: boolean;
  initialMarketing?: boolean;
}

export function CookieCustomiseModal({
  isOpen,
  onClose,
  initialAnalytics = false,
  initialMarketing = false,
}: CookieCustomiseModalProps) {
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const [marketing, setMarketing] = useState(initialMarketing);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Sync state when opened
  useEffect(() => {
    if (isOpen) {
      setAnalytics(initialAnalytics);
      setMarketing(initialMarketing);
      previousFocusRef.current = document.activeElement as HTMLElement;

      // Trap focus to first focusable element inside modal
      setTimeout(() => {
        const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable && focusable.length > 0) {
          focusable[0].focus();
        }
      }, 50);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
    }
  }, [isOpen, initialAnalytics, initialMarketing]);

  // Handle Esc key and keyboard trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab") {
        const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = () => {
    saveConsentChoice({ analytics, marketing });
    onClose();
  };

  const handleAcceptAll = () => {
    saveConsentChoice({ analytics: true, marketing: true });
    onClose();
  };

  const handleRejectAll = () => {
    saveConsentChoice({ analytics: false, marketing: false });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2342]/50 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-title"
      aria-describedby="cookie-modal-desc"
    >
      <div
        ref={modalRef}
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#E3ECF8] p-6 sm:p-8 overflow-hidden max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-[#E3ECF8] shrink-0">
          <div>
            <h2
              id="cookie-modal-title"
              className="text-xl sm:text-2xl font-bold text-[#0F2342]"
            >
              Customise Cookie Preferences
            </h2>
            <p id="cookie-modal-desc" className="text-sm text-[#51607A] mt-1">
              Choose which categories of cookies you consent to under DPDPA and
              global privacy regulations.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cookie preferences modal"
            className="p-2 text-[#51607A] hover:text-[#0F2342] rounded-full hover:bg-[#F5F9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Categories List */}
        <div className="py-4 space-y-4 overflow-y-auto flex-1 pr-1">
          {/* 1. Necessary */}
          <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#E3ECF8]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-bold text-[#0F2342] text-[15px]">
                Necessary Cookies
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E6F8F5] text-[#0F766E] border border-[#14B8A6]/20">
                Always Active
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#51607A] leading-relaxed">
              Essential for core functions such as session security, page navigation,
              currency display, and storing your consent choices. These cannot be switched off.
            </p>
          </div>

          {/* 2. Analytics */}
          <div className="p-4 rounded-2xl bg-white border border-[#E3ECF8] hover:border-[#CBD5E1] transition-colors">
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="analytics-toggle"
                className="font-bold text-[#0F2342] text-[15px] cursor-pointer"
              >
                Analytics Cookies
              </label>
              <button
                id="analytics-toggle"
                type="button"
                role="switch"
                aria-checked={analytics}
                onClick={() => setAnalytics(!analytics)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  analytics ? "bg-[#2563EB]" : "bg-[#CBD5E1]"
                }`}
              >
                <span className="sr-only">Enable analytics cookies</span>
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    analytics ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
            <p className="text-xs sm:text-[13px] text-[#51607A] leading-relaxed">
              Help us understand how visitors interact with the site through aggregate,
              anonymous metrics to evaluate and improve website performance.
            </p>
          </div>

          {/* 3. Marketing */}
          <div className="p-4 rounded-2xl bg-white border border-[#E3ECF8] hover:border-[#CBD5E1] transition-colors">
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="marketing-toggle"
                className="font-bold text-[#0F2342] text-[15px] cursor-pointer"
              >
                Marketing Cookies
              </label>
              <button
                id="marketing-toggle"
                type="button"
                role="switch"
                aria-checked={marketing}
                onClick={() => setMarketing(!marketing)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  marketing ? "bg-[#2563EB]" : "bg-[#CBD5E1]"
                }`}
              >
                <span className="sr-only">Enable marketing cookies</span>
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    marketing ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
            <p className="text-xs sm:text-[13px] text-[#51607A] leading-relaxed">
              Used to measure the performance of our advertising campaigns across external
              platforms and deliver relevant agency communications.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#E3ECF8] flex flex-col sm:flex-row items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleRejectAll}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F5F9FF] text-[#0F2342] text-xs sm:text-[13px] font-semibold transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Reject non-essential
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#2563EB] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-[13px] font-semibold transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Save preferences
          </button>
          <button
            type="button"
            onClick={handleAcceptAll}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#0F2342] hover:bg-[#1E3A8A] text-white text-xs sm:text-[13px] font-semibold transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
