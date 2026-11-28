# Hypnocis Media – Remaining Content & Launch Punch List (TODO-content.md)

> **Forms and production keys are connected by the owner at go-live.**  
> *This punch list catalogs only active, open items requiring owner decisions, third-party credentials, DNS configuration, legal confirmation, or post-launch execution. All completed Phase 4 items have been resolved and removed.*

---

## 1. Credentials & External Services (Owner to connect when putting site on live domain)

- **1.1 Resend API Key (`RESEND_API_KEY`)**
  - **What:** Create a production API key in Resend dashboard and add to Vercel environment variables.
  - **Who:** Owner
  - **Unblocks:** Live email delivery for all website forms (Free Audit, Contact, Quote, Grievance, Careers).
- **1.2 Upstash Redis REST Credentials (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`)**
  - **What:** Create a free serverless Redis database on Upstash and configure credentials in Vercel.
  - **Who:** Owner
  - **Unblocks:** Distributed, IP-keyed rate limiting across serverless edge instances (site falls back to in-memory rate limiter locally).
- **1.3 Notification Recipient & Sender (`NOTIFICATION_EMAIL`, `EMAIL_FROM`)**
  - **What:** Configure recipient email (e.g. `hypnocismedia@gmail.com`) and verified sending address (e.g. `Hypnocis Media <notifications@hypnocismedia.com>`).
  - **Who:** Owner
  - **Unblocks:** Form alert delivery to agency inbox and customer auto-replies.
- **1.4 Cloudflare Turnstile Keys (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`)**
  - **What:** Create Turnstile widget in Cloudflare dashboard and configure public site key and secret key in Vercel.
  - **Who:** Owner
  - **Unblocks:** Bot protection on form submissions (system fails closed if only one key is set, and bypasses gracefully during local development).

---

## 2. Domain, DNS & Production Environment

- **2.1 Production Domain Configuration (`NEXT_PUBLIC_SITE_URL`)**
  - **What:** Point custom domain (`hypnocismedia.com`) to Vercel and configure `NEXT_PUBLIC_SITE_URL=https://hypnocismedia.com` in production environment variables.
  - **Who:** Owner
  - **Unblocks:** Production build env-validation gate, canonical URLs, sitemap, and Open Graph image tags.
- **2.2 Official WhatsApp Number (`NEXT_PUBLIC_WHATSAPP_NUMBER`)**
  - **What:** Verify `NEXT_PUBLIC_WHATSAPP_NUMBER=918091955857` in Vercel environment variables.
  - **Who:** Owner
  - **Unblocks:** Direct click-to-chat links across the site and WhatsApp banner.
- **2.3 Resend DNS Domain Verification**
  - **What:** In Resend dashboard, add the sending domain and copy the exact DNS records shown (DKIM, SPF, MX).
  - **Rules:** Do NOT create a second SPF record on the root domain; start DMARC at `p=none` and tighten later. Use a sending subdomain (e.g. `mail.hypnocismedia.com`) if recommended by Resend.
  - **Who:** Owner
  - **Unblocks:** High-deliverability transactional emails without spam filtering.
- **2.4 Content-Security-Policy (CSP) Report-Only Evaluation**
  - **What:** CSP is currently deployed as `Content-Security-Policy-Report-Only` without `'unsafe-eval'`. Review browser console reports during initial production traffic before switching header to enforced `Content-Security-Policy`.
  - **Who:** Owner / Engineer

---

## 3. Legal Confirmation & Bracket Decisions

- **3.1 Terms of Service Section 6.2 Scope of Services Review**
  - **What:** Terms of Service Section 6.2 was maintained as requested. Owner/lawyer may review whether to leave the broad service clause as is or align specifically with the 8 approved services.
  - **Who:** Lawyer / Owner
- **3.2 DPDP Act (2023) Legal Basis Confirmation**
  - **What:** Privacy policy contains simplified compliance text without specific statutory section numbers. Lawyer to review and confirm legal grounds for data processing prior to major scale.
  - **Who:** Lawyer
- **3.3 Data Retention for CVs & Resumes**
  - **What:** Retained policy states: *"Form submissions are kept for as long as we need them for the purposes described in this policy, and we delete them when you ask us to. CVs and resumes are kept on file for recruitment and future roles until you ask us to delete them."* Owner/lawyer may adjust if a fixed duration is preferred.
  - **Who:** Owner / Lawyer
- **3.4 Statutory Grievance Email Confirmation**
  - **What:** Confirmed as `atharv05p@gmail.com`. Owner may eventually transition to a corporate address (e.g. `grievance@hypnocismedia.com`) when domain email is configured.
  - **Who:** Owner

---

## 4. Client Assets & Media

- **4.1 Vector / High-Resolution Client Logos**
  - **What:** Scan4Connect, Barefruit, and Hadscraft Tech currently render as clean, responsive text badges. If vector SVG or high-res PNG files (min 480px width) are obtained, they can be placed in `public/clients/` and enabled in `content/clients.ts`.
  - **Who:** Owner
- **4.2 Founder Portraits & Profiles**
  - **What:** Harsha Pandey and Atharv Pathak currently display initials monograms (HP, AP) with name and role only. High-resolution portrait photographs and detailed bios can be added if desired.
  - **Who:** Owner
- **4.3 Expanding Case Studies**
  - **What:** Real case studies currently feature Go Travelian, Anantsri Infra, and Repair On The Go. As new client campaigns mature, additional case study narratives can be added to `content/caseStudies.ts`.
  - **Who:** Owner

---

## 5. Business Operations & Form Routing

- **5.1 Inbound Lead Notification Routing**
  - **What:** Verify that notifications from Free Audit, Contact, Custom Quote, and Careers forms arrive cleanly in `hypnocismedia@gmail.com` once live keys are connected.
  - **Who:** Owner
- **5.2 Free Audit SLA Management**
  - **What:** Website promises delivery of the audit report *"within 1 business day"*. Ensure operational workflow is established to review ad accounts and send reports on time.
  - **Who:** Operations Team / Founders
- **5.3 Inquiry Response Promise**
  - **What:** General inquiries promise a reply *"within 4 business hours (Monday to Saturday, 9 AM to 7 PM IST)"*. Confirm team coverage during operating hours.
  - **Who:** Operations Team / Founders
- **5.4 Statutory Grievance Desk**
  - **What:** Acknowledge formal grievance filings within 48 hours and resolve within 30 days (Mon–Fri 10 AM to 5 PM IST).
  - **Who:** Atharv Pathak (Grievance Officer)

---

## 6. Future Features & Roadmapped Items

- **6.1 Interactive Website Cost Estimator**
  - **What:** Postponed by owner. The card is currently hidden from the Free Tools section. Can be re-enabled and built out when pricing parameters are finalized.
  - **Who:** Engineering Team
- **6.2 Dynamic Proposal Generator**
  - **What:** Expand multi-currency calculations from the historical results section into a full custom proposal estimator.
  - **Who:** Engineering Team
- **6.3 Expanded Blog & Resource Center**
  - **What:** Currently launched with 3 verified cornerstone articles (`roas-cpl-cac`, `website-not-converting`, `meta-ads-checklist`). Additional industry articles and guides can be added to `content/blog.ts`.
  - **Who:** Content Team
