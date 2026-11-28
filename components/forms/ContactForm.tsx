"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { Turnstile } from "@/components/common/Turnstile";

const SERVICE_OPTIONS = [
  "Performance Marketing",
  "Web Development",
  "App Development",
  "AI & Automation",
  "SEO",
  "Video Editing",
  "Growth Consultancy",
  "Funnel Creation",
];

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [websiteHp, setWebsiteHp] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!fullName.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    if (!consent) {
      setErrorMessage("You must accept the privacy policy terms to send your enquiry.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          company,
          services: selectedServices,
          message,
          website_hp: websiteHp,
          consent,
          turnstileToken,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Failed to submit enquiry. Please try again.");
        return;
      }

      setReferenceId(data.referenceId || `CON-${new Date().getFullYear()}-0000`);
      setIsSubmitted(true);
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918091955857";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Hypnocis Media, I submitted an enquiry with Reference: ${referenceId}. I would like to discuss my project.`
  )}`;

  if (isSubmitted) {
    return (
      <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#14B8A6]/30 shadow-xs text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#E6F8F5] text-[#0F766E] flex items-center justify-center text-3xl mx-auto mb-6">
          ✓
        </div>
        <div className="inline-block px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
          Enquiry Received
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] mb-3">
          Thank you for reaching out
        </h3>
        <p className="text-sm sm:text-base text-[#51607A] max-w-lg mx-auto leading-relaxed mb-6">
          Your project brief has been logged. Our strategy squad will review your requirements and respond to <strong className="text-[#0F2342]">{email}</strong> within 4 business hours (Monday to Saturday, 9 AM to 7 PM IST).
        </p>

        <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#E3ECF8] max-w-sm mx-auto mb-8 text-xs text-[#51607A]">
          <div>
            Enquiry Reference ID:{" "}
            <span className="font-mono font-bold text-[#0F2342]">{referenceId}</span>
          </div>
          <div className="mt-1">
            Data processed in compliance with Indian DPDP Act 2023.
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
          <Button
            onClick={() => {
              setIsSubmitted(false);
              setFullName("");
              setEmail("");
              setPhone("");
              setCompany("");
              setSelectedServices([]);
              setMessage("");
              setConsent(false);
            }}
            variant="secondary"
            size="md"
            className="w-full sm:w-auto"
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="p-8 sm:p-10 rounded-3xl bg-white border border-[#E3ECF8] shadow-xs"
    >
      <div className="mb-8">
        <div className="inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-xs font-bold uppercase tracking-wider mb-2">
          Project Inquiries
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] mb-2">
          Send us a project brief
        </h3>
        <p className="text-sm text-[#51607A]">
          Tell us about your brand, goals, and current acquisition bottlenecks.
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Rahul Verma"
              className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
            >
              Work Email <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rahul@company.com"
              className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
            >
              Phone / WhatsApp <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-company"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
            >
              Company / Brand Name{" "}
              <span className="text-[#94A3B8] font-normal">(Optional)</span>
            </label>
            <input
              id="contact-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Acme Retail Pvt Ltd"
              className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
        </div>

        {/* Services of Interest Multi-select */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2">
            Services of Interest{" "}
            <span className="text-[#94A3B8] font-normal">(Select all that apply)</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {SERVICE_OPTIONS.map((srv) => {
              const selected = selectedServices.includes(srv);
              return (
                <button
                  key={srv}
                  type="button"
                  onClick={() => toggleService(srv)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    selected
                      ? "bg-[#2563EB] text-white border-[#2563EB] shadow-xs"
                      : "bg-[#F8FAFC] text-[#51607A] border-[#E2E8F0] hover:border-[#CBD5E1]"
                  }`}
                >
                  {selected ? `✓ ${srv}` : `+ ${srv}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
          >
            Project Brief / Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your brand, current targets, target timeline, or specific challenges..."
            className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-none"
          />
        </div>

        {/* Consent Checkbox */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span className="text-xs text-[#51607A] leading-relaxed">
              I consent to Hypnocis Media processing my contact information to respond to my business enquiry in accordance with the{" "}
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

        {/* Submit Button */}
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
                Sending Enquiry...
              </span>
            ) : (
              "Send Project Enquiry →"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
