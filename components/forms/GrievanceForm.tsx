"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { Turnstile } from "@/components/common/Turnstile";
import { grievanceConcernTypes } from "@/lib/validation/schemas";
import { grievanceRedressalContent } from "@/content/legal/grievance";

const MAX_ATTACHMENT_SIZE = 4 * 1024 * 1024; // 4 MB

export function GrievanceForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [concernType, setConcernType] = useState<string>("privacy or data");
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [websiteHp, setWebsiteHp] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }

    if (file.size > MAX_ATTACHMENT_SIZE) {
      setErrorMessage(
        `File exceeds 4 MB limit (${(file.size / (1024 * 1024)).toFixed(2)} MB). Please select a smaller file.`
      );
      e.target.value = "";
      setAttachment(null);
      return;
    }

    setErrorMessage("");
    setAttachment(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim() || !email.trim() || !phone.trim() || !description.trim()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    if (!consent) {
      setErrorMessage("You must agree to the Privacy Policy to submit a grievance.");
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("concernType", concernType);
      formData.append("description", description);
      formData.append("website_hp", websiteHp);
      formData.append("consent", consent ? "true" : "false");
      if (turnstileToken) {
        formData.append("turnstileToken", turnstileToken);
      }
      if (attachment) {
        formData.append("attachment", attachment);
      }

      const res = await fetch("/api/grievance", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      setTicketId(data.ticketId);
      setIsSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to submit grievance.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const officerSection = grievanceRedressalContent.sections.find(
    (s) => s.id === "grievance-officer"
  );
  const officerName =
    officerSection?.content
      .find((l) => l.startsWith("Name:"))
      ?.replace("Name:", "")
      .trim() || "Atharv Pathak";
  const officerRole =
    officerSection?.content
      .find((l) => l.startsWith("Designation:"))
      ?.replace("Designation:", "")
      .trim() || "Co-founder";
  const officerEmail =
    officerSection?.content
      .find((l) => l.startsWith("Email:"))
      ?.replace("Email:", "")
      .trim() || "atharv05p@gmail.com";

  if (isSubmitted) {
    return (
      <div className="p-8 sm:p-10 rounded-3xl bg-[#EFF6FF] border border-[#2563EB]/20 text-[#0F2342] text-center max-w-2xl mx-auto shadow-sm">
        <div className="w-16 h-16 bg-[#2563EB] text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md shadow-[#2563EB]/20">
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold uppercase tracking-wider mb-3">
          Grievance Acknowledged
        </span>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] mb-3">
          Ticket Logged: {ticketId}
        </h3>

        <p className="text-base text-[#334155] leading-relaxed mb-6">
          We have received your grievance (Ticket <strong>{ticketId}</strong>). The Grievance Officer will acknowledge within 48 hours and resolve within 30 days as per our Grievance Redressal Policy.
        </p>

        <div className="p-4 rounded-xl bg-white border border-[#BFDBFE] text-xs text-[#51607A] mb-8 text-left space-y-1.5">
          <div>• An official acknowledgment email has been dispatched to <strong>{email}</strong>.</div>
          <div>• Designated Grievance Officer: {officerName} ({officerRole})</div>
          <div>• Direct Grievance Email: {officerEmail}</div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="secondary"
            onClick={() => {
              setIsSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setDescription("");
              setAttachment(null);
              setConsent(false);
              setTicketId("");
            }}
          >
            Submit Another Query
          </Button>
          <Link href="/">
            <Button variant="primary">Return to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E3ECF8] shadow-[0_8px_30px_rgba(15,35,66,0.04)]"
      noValidate
    >
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-bold text-[#0F2342] mb-2">
          File a Grievance
        </h3>
        <p className="text-sm text-[#51607A]">
          Submit your complaint directly to our statutory Grievance Officer. All submissions are logged with an immutable ticket reference and handled under strict SLA guidelines.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] text-sm flex items-start gap-3"
        >
          <svg
            className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Honeypot field (hidden from screen readers & users) */}
      <div style={{ display: "none" }} aria-hidden="true">
        <label htmlFor="website_hp">Leave this empty</label>
        <input
          type="text"
          id="website_hp"
          name="website_hp"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHp}
          onChange={(e) => setWebsiteHp(e.target.value)}
        />
      </div>

      <div className="space-y-5">
        {/* Name & Email Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="grievance-name"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
            >
              Full Name <span className="text-[#DC2626]">*</span>
            </label>
            <input
              type="text"
              id="grievance-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2342] text-sm placeholder-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="grievance-email"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
            >
              Email Address <span className="text-[#DC2626]">*</span>
            </label>
            <input
              type="email"
              id="grievance-email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rahul@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2342] text-sm placeholder-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Phone & Concern Type Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="grievance-phone"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
            >
              Phone / WhatsApp <span className="text-[#DC2626]">*</span>
            </label>
            <input
              type="tel"
              id="grievance-phone"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2342] text-sm placeholder-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="grievance-type"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
            >
              Type of Concern <span className="text-[#DC2626]">*</span>
            </label>
            <select
              id="grievance-type"
              value={concernType}
              onChange={(e) => setConcernType(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2342] text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all capitalize"
            >
              {grievanceConcernTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="grievance-description"
            className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
          >
            Description of the Concern <span className="text-[#DC2626]">*</span>
          </label>
          <textarea
            id="grievance-description"
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Please provide specific details, transaction dates, campaign references, or relevant context..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F2342] text-sm placeholder-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
          />
        </div>

        {/* Optional File Upload */}
        <div>
          <label
            htmlFor="grievance-file"
            className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-1.5"
          >
            Optional Supporting Document (PDF, DOC, DOCX, JPG, PNG up to 4 MB)
          </label>
          <input
            type="file"
            id="grievance-file"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="block w-full text-xs text-[#51607A] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#EFF6FF] file:text-[#1D4ED8] hover:file:bg-[#DBEAFE] cursor-pointer"
          />
          {attachment && (
            <p className="mt-1 text-xs text-[#059669]">
              Attached: {attachment.name} ({(attachment.size / 1024).toFixed(0)} KB)
            </p>
          )}
        </div>

        {/* Cloudflare Turnstile */}
        <Turnstile
          onVerify={(tok) => setTurnstileToken(tok)}
          onExpire={() => setTurnstileToken("")}
        />

        {/* Statutory Consent */}
        <div className="flex items-start gap-3 pt-2">
          <input
            type="checkbox"
            id="grievance-consent"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
          />
          <label htmlFor="grievance-consent" className="text-xs text-[#51607A] leading-relaxed">
            I agree to the{" "}
            <Link href="/privacy-policy" className="text-[#2563EB] underline hover:text-[#1D4ED8]">
              Privacy Policy
            </Link>{" "}
            and consent to Hypnocis Media processing my contact and grievance details for statutory dispute resolution.
          </label>
        </div>

        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="w-full justify-center py-3"
        >
          {isSubmitting ? "Submitting Grievance..." : "Submit Grievance to Grievance Officer"}
        </Button>
      </div>
    </form>
  );
}
