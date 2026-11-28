"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { Turnstile } from "@/components/common/Turnstile";

interface FreeAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FreeAuditModal({ isOpen, onClose }: FreeAuditModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [monthlyAdSpend, setMonthlyAdSpend] = useState("");
  const [growthBottleneck, setGrowthBottleneck] = useState("");
  const [websiteHp, setWebsiteHp] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!fullName.trim() || !email.trim() || !phone.trim() || !websiteUrl.trim() || !monthlyAdSpend) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    if (!consent) {
      setErrorMessage("You must accept the data processing terms to request an audit.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          websiteUrl,
          monthlyAdSpend,
          growthBottleneck,
          website_hp: websiteHp,
          consent,
          turnstileToken,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Failed to submit audit request. Please try again.");
        return;
      }

      setReferenceId(data.referenceId || `AUD-${new Date().getFullYear()}-0000`);
      setIsSubmitted(true);
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918091955857";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Hypnocis Media, I just submitted an audit request with Reference: ${referenceId}. I would like to discuss my account.`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2342]/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
    >
      <div
        ref={modalRef}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-[#E3ECF8] relative"
      >
        <button
          onClick={onClose}
          type="button"
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#51607A] flex items-center justify-center text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          ✕
        </button>

        {isSubmitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-2xl bg-[#E6F8F5] text-[#0F766E] flex items-center justify-center text-3xl mx-auto mb-5">
              ✓
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
              Audit Request Received
            </div>
            <h3
              id="audit-modal-title"
              className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] mb-3"
            >
              We're preparing your audit report
            </h3>
            <p className="text-sm text-[#51607A] leading-relaxed mb-6">
              Thank you, <strong className="text-[#0F2342]">{fullName}</strong>. Our team is reviewing your website and ad accounts. You will receive your audit report within 1 business day.
            </p>

            <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#E3ECF8] max-w-sm mx-auto mb-6 text-xs text-[#51607A]">
              <div>
                Audit Reference ID:{" "}
                <span className="font-mono font-bold text-[#0F2342]">{referenceId}</span>
              </div>
              <div className="mt-1">
                A confirmation has been sent to <strong className="text-[#0F2342]">{email}</strong>.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow-xs"
              >
                <span>💬</span> Chat on WhatsApp with Reference
              </a>
              <Button onClick={onClose} variant="secondary" size="md" className="w-full sm:w-auto">
                Close Window
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-2">
              Complimentary Growth Audit
            </div>
            <h3
              id="audit-modal-title"
              className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] mb-2"
            >
              Get your free account audit
            </h3>
            <p className="text-sm text-[#51607A] mb-6">
              We review your website, ad accounts and current marketing, then recommend what will make the biggest difference. You receive your audit report within 1 business day.
            </p>

            {errorMessage && (
              <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot field (hidden from real users) */}
              <div className="sr-only" aria-hidden="true">
                <input
                  type="text"
                  name="website_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteHp}
                  onChange={(e) => setWebsiteHp(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="audit-fullName"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="audit-fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="audit-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
                  >
                    Business Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="audit-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@brand.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="audit-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
                  >
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="audit-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="audit-website"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
                  >
                    Website or Brand URL <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="audit-website"
                    type="text"
                    required
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://yourbrand.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="audit-spend"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
                >
                  Current Monthly Ad Spend <span className="text-red-500">*</span>
                </label>
                <select
                  id="audit-spend"
                  required
                  value={monthlyAdSpend}
                  onChange={(e) => setMonthlyAdSpend(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="">Select ad spend range...</option>
                  <option value="Under ₹50,000">Under ₹50,000</option>
                  <option value="₹50,000 to ₹2,00,000">₹50,000 to ₹2,00,000</option>
                  <option value="₹2,00,000 to ₹5,00,000">₹2,00,000 to ₹5,00,000</option>
                  <option value="Above ₹5,00,000">Above ₹5,00,000</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="audit-bottleneck"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
                >
                  What is your biggest growth bottleneck?{" "}
                  <span className="text-[#94A3B8] font-normal">(Optional)</span>
                </label>
                <textarea
                  id="audit-bottleneck"
                  rows={2}
                  value={growthBottleneck}
                  onChange={(e) => setGrowthBottleneck(e.target.value)}
                  placeholder="e.g. Surging CAC on Meta, low mobile checkout conversion, tracking discrepancies..."
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-none"
                />
              </div>

              <div>
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
                  />
                  <span className="text-xs text-[#51607A] leading-relaxed">
                    I consent to Hypnocis Media processing my details to deliver my diagnostic audit in accordance with the{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      className="text-[#2563EB] underline hover:text-[#1D4ED8]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </div>

              <Turnstile
                onVerify={(token) => setTurnstileToken(token)}
                onExpire={() => setTurnstileToken("")}
              />

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full justify-center"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Analyzing & Submitting...
                    </span>
                  ) : (
                    "Submit for Free Audit →"
                  )}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
