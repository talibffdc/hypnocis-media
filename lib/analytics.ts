"use client";

import { getConsentState } from "@/lib/consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Privacy-first event tracker for Hypnocis Media.
 * Strictly avoids capturing any PII (names, emails, phone numbers, exact inputs).
 * Gated by user consent preferences under Indian DPDP Act & GDPR principles.
 */

export function trackFormSubmit(formName: string, referenceId?: string) {
  if (typeof window === "undefined") return;
  const consent = getConsentState();

  // 1. Google Analytics (Requires Analytics Consent)
  if (consent.analytics && typeof window.gtag === "function") {
    window.gtag("event", "form_submit", {
      form_name: formName,
      reference_id: referenceId,
      timestamp: new Date().toISOString(),
    });
  }

  // 2. Meta Pixel (Requires Marketing Consent)
  if (consent.marketing && typeof window.fbq === "function") {
    window.fbq("trackCustom", "FormSubmit", {
      form_name: formName,
      reference_id: referenceId,
    });
  }
}

export function trackWhatsAppClick(placement: string = "floating") {
  if (typeof window === "undefined") return;
  const consent = getConsentState();

  if (consent.analytics && typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_click", {
      placement,
      page_path: window.location.pathname,
    });
  }

  if (consent.marketing && typeof window.fbq === "function") {
    window.fbq("trackCustom", "WhatsAppClick", {
      placement,
    });
  }
}

export function trackCtaClick(ctaLabel: string, destination: string) {
  if (typeof window === "undefined") return;
  const consent = getConsentState();

  if (consent.analytics && typeof window.gtag === "function") {
    window.gtag("event", "cta_click", {
      cta_label: ctaLabel,
      destination,
      page_path: window.location.pathname,
    });
  }
}

export function trackCalculatorUse(meta?: { currency?: string; budgetBracket?: string }) {
  if (typeof window === "undefined") return;
  const consent = getConsentState();

  if (consent.analytics && typeof window.gtag === "function") {
    window.gtag("event", "calculator_use", {
      currency: meta?.currency || "INR",
      budget_bracket: meta?.budgetBracket || "default",
    });
  }
}
