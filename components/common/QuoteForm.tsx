"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesContent } from "@/content/services";
import { Turnstile } from "@/components/common/Turnstile";

export function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    selectedServices: [] as string[],
    budgetRange: "₹50,000 to ₹2,00,000",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [referenceId, setReferenceId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [websiteHp, setWebsiteHp] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const budgetOptions = [
    "Under ₹50,000",
    "₹50,000 to ₹2,00,000",
    "₹2,00,000 to ₹5,00,000",
    "Above ₹5,00,000",
    "Not sure yet",
  ];

  const handleServiceToggle = (title: string) => {
    setFormData((prev) => {
      const exists = prev.selectedServices.includes(title);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== title)
          : [...prev.selectedServices, title],
      };
    });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Business email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone or WhatsApp number is required";
    } else if (formData.phone.replace(/\D/g, "").length < 8) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.company.trim()) {
      newErrors.company = "Company name is required";
    }

    if (!formData.consent) {
      newErrors.consent = "Consent is required under DPDP Act to submit your inquiry";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          website: formData.website,
          services: formData.selectedServices,
          adBudget: formData.budgetRange,
          message: formData.message,
          website_hp: websiteHp,
          consent: formData.consent,
          turnstileToken,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Failed to submit quote request. Please try again.");
        return;
      }

      setReferenceId(data.referenceId || `QUO-${new Date().getFullYear()}-0000`);
      setIsSubmitted(true);
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918091955857";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Hypnocis Media, I requested a custom quote with Reference: ${referenceId}. I would like to discuss my project scope.`
  )}`;

  if (isSubmitted) {
    return (
      <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E3ECF8] shadow-sm text-center max-w-2xl mx-auto animate-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-[#E6F8F5] text-[#0F766E] flex items-center justify-center text-2xl font-bold mx-auto mb-4">
          ✓
        </div>
        <div className="inline-block px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-2">
          Custom Plan Request Logged
        </div>
        <h3 className="text-2xl font-extrabold text-[#0F2342] mb-2">
          Custom Plan Request Received!
        </h3>
        <p className="text-base text-[#51607A] leading-relaxed mb-6">
          Thank you, <span className="font-semibold text-[#0F2342]">{formData.name}</span>.
          Our growth strategist will review your requirements for{" "}
          <span className="font-semibold text-[#0F2342]">{formData.company}</span> and
          reach out to <strong className="text-[#0F2342]">{formData.email}</strong> within 4 business hours (Monday to Saturday, 9 AM to 7 PM IST) with a proposal.
        </p>

        <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#E3ECF8] max-w-sm mx-auto mb-6 text-xs text-[#51607A]">
          <div>
            Quote Reference:{" "}
            <span className="font-mono font-bold text-[#0F2342]">{referenceId}</span>
          </div>
          <div className="mt-1">
            Data protected under DPDP Act 2023.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow-xs"
          >
            <span>💬</span> Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                name: "",
                email: "",
                phone: "",
                company: "",
                website: "",
                selectedServices: [],
                budgetRange: "₹50,000 to ₹2,00,000",
                message: "",
                consent: false,
              });
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#F5F9FF] hover:bg-[#E3ECF8] text-[#0F2342] font-semibold text-xs border border-[#CBD5E1] transition-all"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="p-6 sm:p-10 md:p-12 rounded-3xl bg-white border border-[#E3ECF8] shadow-sm max-w-3xl mx-auto"
    >
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-[#0F2342] mb-1">
          Get a Custom Plan
        </h3>
        <p className="text-sm text-[#51607A]">
          Tell us about your business, channels, and goals. We'll contact you within 4 business hours (Monday to Saturday, 9 AM to 7 PM IST) with a tailored proposal.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
          {errorMessage}
        </div>
      )}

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

      <div className="space-y-6">
        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="quote-name"
              className="block text-xs font-bold text-[#0F2342] uppercase tracking-wider mb-2"
            >
              Full Name *
            </label>
            <input
              id="quote-name"
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g. Rahul Sharma"
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all ${
                errors.name ? "border-red-500 bg-red-50/30" : "border-[#E2E8F0]"
              }`}
            />
            {errors.name && (
              <p className="text-xs text-red-600 mt-1 font-medium">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="quote-email"
              className="block text-xs font-bold text-[#0F2342] uppercase tracking-wider mb-2"
            >
              Business Email *
            </label>
            <input
              id="quote-email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="rahul@brand.com"
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all ${
                errors.email ? "border-red-500 bg-red-50/30" : "border-[#E2E8F0]"
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1 font-medium">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Phone & Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="quote-phone"
              className="block text-xs font-bold text-[#0F2342] uppercase tracking-wider mb-2"
            >
              Phone / WhatsApp Number *
            </label>
            <input
              id="quote-phone"
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="+91 98765 43210"
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all ${
                errors.phone ? "border-red-500 bg-red-50/30" : "border-[#E2E8F0]"
              }`}
            />
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1 font-medium">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="quote-company"
              className="block text-xs font-bold text-[#0F2342] uppercase tracking-wider mb-2"
            >
              Company / Brand Name *
            </label>
            <input
              id="quote-company"
              type="text"
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              placeholder="e.g. Acme Ventures"
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all ${
                errors.company ? "border-red-500 bg-red-50/30" : "border-[#E2E8F0]"
              }`}
            />
            {errors.company && (
              <p className="text-xs text-red-600 mt-1 font-medium">
                {errors.company}
              </p>
            )}
          </div>
        </div>

        {/* Row 3: Website & Ad Budget */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="quote-website"
              className="block text-xs font-bold text-[#0F2342] uppercase tracking-wider mb-2"
            >
              Website URL (Optional)
            </label>
            <input
              id="quote-website"
              type="url"
              value={formData.website}
              onChange={(e) =>
                setFormData({ ...formData, website: e.target.value })
              }
              placeholder="https://yourbrand.com"
              className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="quote-budget"
              className="block text-xs font-bold text-[#0F2342] uppercase tracking-wider mb-2"
            >
              Monthly Ad Budget Range
            </label>
            <select
              id="quote-budget"
              value={formData.budgetRange}
              onChange={(e) =>
                setFormData({ ...formData, budgetRange: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all"
            >
              {budgetOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Services of Interest Pills */}
        <div>
          <label className="block text-xs font-bold text-[#0F2342] uppercase tracking-wider mb-2.5">
            Services of Interest (Select all that apply)
          </label>
          <div className="flex flex-wrap gap-2">
            {servicesContent.services.map((s) => {
              const selected = formData.selectedServices.includes(s.title);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleServiceToggle(s.title)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    selected
                      ? "bg-[#2563EB] text-white border-[#2563EB]"
                      : "bg-[#F8FAFC] text-[#51607A] border-[#E2E8F0] hover:border-[#CBD5E1]"
                  }`}
                >
                  {selected && "✓ "}
                  {s.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="quote-message"
            className="block text-xs font-bold text-[#0F2342] uppercase tracking-wider mb-2"
          >
            Project Goals / Context
          </label>
          <textarea
            id="quote-message"
            rows={3}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            placeholder="Tell us about your current challenges, target timelines, or specific deliverables needed..."
            className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all resize-none"
          />
        </div>

        {/* DPDP Act Consent Checkbox */}
        <div className="pt-2">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={formData.consent}
              onChange={(e) =>
                setFormData({ ...formData, consent: e.target.checked })
              }
              className="w-4 h-4 rounded text-[#2563EB] border-[#CBD5E1] focus:ring-[#2563EB] mt-0.5 shrink-0"
            />
            <span className="text-xs text-[#51607A] leading-relaxed">
              I consent to Hypnocis Media (Hypnocis Ventures Pvt. Ltd.) processing
              my details to contact me regarding this proposal in accordance with
              the{" "}
              <Link
                href="/privacy-policy"
                target="_blank"
                className="text-[#2563EB] hover:underline font-semibold"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.consent && (
            <p className="text-xs text-red-600 mt-1.5 font-medium">
              {errors.consent}
            </p>
          )}
        </div>

        <Turnstile
          onVerify={(token) => setTurnstileToken(token)}
          onExpire={() => setTurnstileToken("")}
        />

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-xl bg-[#0F2342] hover:bg-[#1E3A8A] text-white font-bold text-sm tracking-wide shadow-md active:scale-98 transition-all disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            {isSubmitting ? "Submitting request..." : "Get a Custom Plan →"}
          </button>
        </div>
      </div>
    </form>
  );
}
