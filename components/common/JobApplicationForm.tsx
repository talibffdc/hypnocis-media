"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { Turnstile } from "@/components/common/Turnstile";

interface RoleOption {
  slug: string;
  title: string;
}

interface JobApplicationFormProps {
  roles?: RoleOption[];
  preselectedRoleSlug?: string;
}

const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

export function JobApplicationForm({
  roles = [],
  preselectedRoleSlug,
}: JobApplicationFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedRole, setSelectedRole] = useState(preselectedRoleSlug || "");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [shortNote, setShortNote] = useState("");
  const [websiteHp, setWebsiteHp] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  // File state
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [serverError, setServerError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }

    // Validate extension
    const ext = "." + file.name.split(".").pop()?.toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFileError("Invalid file type. Please upload a PDF, DOC, or DOCX document.");
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    // Validate size
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError(
        `File size exceeds 4 MB limit (${(file.size / (1024 * 1024)).toFixed(2)} MB uploaded). Please compress your file.`
      );
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setResumeFile(file);
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = "Full name is required.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please provide a valid email address.";
    }
    if (!phone.trim() || phone.trim().length < 8) {
      errs.phone = "Please provide a valid phone number.";
    }
    if (!selectedRole) {
      errs.role = "Please select a role or general application.";
    }
    if (!resumeFile) {
      errs.resume = "Please upload your resume (PDF, DOC, DOCX up to 4 MB).";
    }
    if (!consent) {
      errs.consent = "You must accept the data processing terms to apply.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("role", selectedRole);
      formData.append("portfolioUrl", portfolioUrl);
      formData.append("shortNote", shortNote);
      formData.append("website_hp", websiteHp);
      formData.append("consent", consent.toString());
      if (turnstileToken) formData.append("turnstileToken", turnstileToken);
      if (resumeFile) formData.append("resume", resumeFile);

      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Failed to submit application. Please try again.");
        return;
      }

      setReferenceId(data.referenceId || `APP-${new Date().getFullYear()}-0000`);
      setIsSubmitted(true);
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setSelectedRole(preselectedRoleSlug || "");
    setPortfolioUrl("");
    setShortNote("");
    setWebsiteHp("");
    setConsent(false);
    setTurnstileToken("");
    setResumeFile(null);
    setFileError("");
    setServerError("");
    setErrors({});
    setIsSubmitted(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918091955857";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Hypnocis Media, I submitted a job application with Reference: ${referenceId}. I would like to follow up.`
  )}`;

  if (isSubmitted) {
    return (
      <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#14B8A6]/30 shadow-sm text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#E6F8F5] text-[#0F766E] flex items-center justify-center text-3xl mx-auto mb-6">
          ✓
        </div>
        <div className="inline-block px-3 py-1 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
          Application Received
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342] mb-3">
          Thank you for applying to Hypnocis Media
        </h3>
        <p className="text-sm sm:text-base text-[#51607A] max-w-lg mx-auto leading-relaxed mb-6">
          Your application and resume have been securely logged. Our talent team reviews every submission against our active craft benchmarks.
        </p>

        <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#E3ECF8] max-w-sm mx-auto mb-8 text-xs text-[#51607A]">
          <div>
            Application Reference:{" "}
            <span className="font-mono font-bold text-[#0F2342]">{referenceId}</span>
          </div>
          <div className="mt-1">
            Transmitted securely over encrypted channels.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow-xs"
          >
            <span>💬</span> Message Talent Team on WhatsApp
          </a>
          <Button onClick={resetForm} variant="secondary" size="md" className="w-full sm:w-auto">
            Submit Another Application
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
        <h3 className="text-2xl font-extrabold text-[#0F2342] mb-2">
          Apply to join our squad
        </h3>
        <p className="text-sm text-[#51607A]">
          Fill in the details below. Our talent and engineering teams review all submissions personally.
        </p>
      </div>

      {serverError && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
          {serverError}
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
        {/* Full Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Priya Sharma"
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all ${
                errors.fullName ? "border-red-500" : "border-[#E2E8F0]"
              }`}
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-red-500">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="priya@example.com"
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all ${
                errors.email ? "border-red-500" : "border-[#E2E8F0]"
              }`}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Phone & Role */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
            >
              Phone / WhatsApp <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all ${
                errors.phone ? "border-red-500" : "border-[#E2E8F0]"
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-red-500">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="role"
              className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
            >
              Role of Interest <span className="text-red-500">*</span>
            </label>
            <select
              id="role"
              required
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all ${
                errors.role ? "border-red-500" : "border-[#E2E8F0]"
              }`}
            >
              <option value="">Select a role...</option>
              {roles.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.title}
                </option>
              ))}
              <option value="general-application">General Application / Spontaneous</option>
              <option value="fellowship-internship">Fellowship / Student Internship</option>
            </select>
            {errors.role && (
              <p className="mt-1.5 text-xs text-red-500">{errors.role}</p>
            )}
          </div>
        </div>

        {/* Portfolio / LinkedIn Link */}
        <div>
          <label
            htmlFor="portfolioUrl"
            className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
          >
            Portfolio / LinkedIn / GitHub URL{" "}
            <span className="text-[#94A3B8] font-normal text-xs">(Recommended)</span>
          </label>
          <input
            id="portfolioUrl"
            type="url"
            value={portfolioUrl}
            onChange={(e) => setPortfolioUrl(e.target.value)}
            placeholder="https://linkedin.com/in/username or https://github.com/username"
            className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all"
          />
        </div>

        {/* Resume Upload */}
        <div>
          <label
            htmlFor="resume"
            className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
          >
            Upload Resume / CV <span className="text-red-500">*</span>{" "}
            <span className="text-[#94A3B8] font-normal text-xs">
              (PDF, DOC, DOCX up to 4 MB)
            </span>
          </label>
          <div className="relative">
            <input
              id="resume"
              ref={fileInputRef}
              type="file"
              required
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
              className="block w-full text-sm text-[#51607A] file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#EFF6FF] file:text-[#1D4ED8] hover:file:bg-[#DBEAFE] file:cursor-pointer cursor-pointer border border-[#E2E8F0] rounded-xl p-2 bg-[#F8FAFC]"
            />
          </div>
          {resumeFile && (
            <p className="mt-1.5 text-xs text-[#0F766E] font-medium flex items-center gap-1.5">
              <span>✓</span> {resumeFile.name} ({(resumeFile.size / 1024).toFixed(0)} KB)
            </p>
          )}
          {fileError && <p className="mt-1.5 text-xs text-red-500">{fileError}</p>}
          {errors.resume && !fileError && (
            <p className="mt-1.5 text-xs text-red-500">{errors.resume}</p>
          )}
        </div>

        {/* Short Note */}
        <div>
          <label
            htmlFor="shortNote"
            className="block text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-2"
          >
            Short Note / Why Hypnocis Media?{" "}
            <span className="text-[#94A3B8] font-normal text-xs">(Optional)</span>
          </label>
          <textarea
            id="shortNote"
            rows={3}
            value={shortNote}
            onChange={(e) => setShortNote(e.target.value)}
            placeholder="Tell us what you're excited to build and what you're best at..."
            className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-[#0F2342] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all resize-none"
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
              I consent to Hypnocis Media processing my personal data and resume for recruitment purposes in accordance with the{" "}
              <Link
                href="/privacy-policy"
                target="_blank"
                className="text-[#2563EB] underline hover:text-[#1D4ED8]"
              >
                Privacy Policy
              </Link>
              . We keep your application on file until you ask us to delete it.
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1.5 text-xs text-red-500">{errors.consent}</p>
          )}
        </div>

        {/* Cloudflare Turnstile (Optional spam defense, renders only if site key set) */}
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
                Submitting Application...
              </span>
            ) : (
              "Submit Application →"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
