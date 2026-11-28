# Hypnocis Media – Production Go-Live & Launch Checklist

**Target Entity:** Hypnocis Media (Hypnocis Ventures Pvt. Ltd.)  
**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS  
**Target Domain:** `hypnocismedia.com` (or specified production domain)  
**Hosting Infrastructure:** Vercel Pro / Enterprise  
**Status:** Pre-Launch Readiness Verification

---

## 1. Domain, DNS & SSL Configuration

- [ ] **Apex & Subdomain Routing**:
  - Configure Root Domain `hypnocismedia.com` with Vercel A Records:
    - `76.76.21.21`
  - Configure `www.hypnocismedia.com` with CNAME Record:
    - `cname.vercel-dns.com`
- [ ] **Redirect Protocol**: Set `www.hypnocismedia.com` to permanently redirect (301) to `hypnocismedia.com` (or vice-versa).
- [ ] **SSL / TLS Certificate**: Confirm automatic Let's Encrypt / Vercel Managed SSL certificate generates and auto-renews. Enforce HSTS (HTTP Strict Transport Security: `max-age=31536000; includeSubDomains`).
- [ ] **Email DNS (Resend Verification)**: Add the domain in Resend and copy the exact records it shows; do not create a second SPF record on the root domain; start DMARC at p=none, tighten later. Use a sending subdomain if Resend recommends it.
- [ ] **DNS Propagation Check**: Verify worldwide DNS resolution via `dig +trace hypnocismedia.com` or `dnschecker.org`.

---

## 2. Environment Variables & Secret Hygiene

Configure in **Vercel Project Settings $\rightarrow$ Environment Variables** (Production Environment):

| Variable Name | Required Value / Source | Verified |
| :--- | :--- | :---: |
| `NEXT_PUBLIC_SITE_URL` | `https://hypnocismedia.com` (no trailing slash) | [ ] |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Official business number with country code (e.g. `919876543210`) | [ ] |
| `NEXT_PUBLIC_GA_ID` | Production Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`) | [ ] |
| `NEXT_PUBLIC_META_PIXEL_ID` | Production Meta Pixel ID (numeric string) | [ ] |
| `RESEND_API_KEY` | Resend Production API Key (`re_xxxxxxxxxxxxxxxxxxxx`) | [ ] |
| `EMAIL_FROM` | Verified sender (e.g. `Hypnocis Media <notifications@hypnocismedia.com>`) | [ ] |
| `NOTIFICATION_EMAIL` | Internal receiving inbox (e.g. `hypnocismedia@gmail.com`) | [ ] |
| `GRIEVANCE_EMAIL` | Statutory recipient for legal grievances (`atharv05p@gmail.com`) | [ ] |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL for serverless rate limiting | [ ] |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST Token | [ ] |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional Cloudflare Turnstile Site Key (if enabled, both required) | [ ] |
| `TURNSTILE_SECRET_KEY` | Optional Cloudflare Turnstile Secret Key (if enabled, both required) | [ ] |
| `WEBHOOK_URL` | Optional Google Sheet / Zapier / Make / n8n lead endpoint | [ ] |
| `ALLOW_PLACEHOLDERS` | Set to `false` in Production (or leave unset). Set to `true` ONLY in Preview / Staging | [ ] |

> [!IMPORTANT]
> **Vercel Preview vs. Production Deployment Rule:**
> - **Preview / Staging Environment:** Set `ALLOW_PLACEHOLDERS=true` in Vercel Project Settings scoping strictly to the **Preview** environment only. This allows stakeholders to review staging builds with placeholder indicators intact.
> - **Production Environment:** Never set `ALLOW_PLACEHOLDERS=true` in Production (`VERCEL_ENV=production`). The pre-build gate (`scripts/check-legal-placeholders.mjs`) MUST intentionally fail the build (exit code 1) while any unresolved `[BRACKET]` placeholder remains in legal documents, terms, or public pages.

---

## 3. Legal Counsel Review & Regulatory Compliance

- [ ] **DPDP Act, 2023 & Statutory Compliance Sign-off**:
  - Formal lawyer review of [content/legal/privacy.ts](file:///Users/talibffdc/Downloads/hypnocis-build/content/legal/privacy.ts) and [content/legal/grievance.ts](file:///Users/talibffdc/Downloads/hypnocis-build/content/legal/grievance.ts).
  - Verify statutory details of designated **Grievance Officer** (Atharv Pathak, Co-founder, Palampur registered office: 124, Palampur 2231, Aima, Palampur, Kangra, HP 176061).
  - Confirm consent logging mechanism meets the standard for withdrawal being as easy as giving consent.
- [ ] **Information Technology Act, 2000 & SPDI Rules, 2011**:
  - Confirm Grievance Redressal mechanism timelines (complaint acknowledgment within 48 hours, resolution within 30 days as per Section 9.3).
- [ ] **Corporate Registration Verification**:
  - Confirm imported CIN (`U73100HP2026PTC013085`) and Registered Office (`124, Palampur 2231, Aima, Palampur, Kangra, HP 176061`) against latest MCA portal records.
- [ ] **Advertising Standard Council of India (ASCI) Verification**:
  - Re-verify that healthcare, wellness, education, real estate, and financial claims contain no deceptive guarantees or unsubstantiated superlatives.

---

## 4. Real Content Replacement (Zero-Invention Exit Gate)

Review [TODO-content.md](file:///Users/talibffdc/Downloads/hypnocis-build/TODO-content.md) and replace all open items with verified company data:
- [ ] **Founder Photos & Bios**: Add real founder portraits and verified bios for Harsha Pandey (CEO & Co-founder) and Atharv Pathak (Co-founder) in `content/about.ts` and `content/team.ts`.
- [ ] **Pricing Intake**: Keep Custom Plan model intact (no fixed tier pricing cards). All enquiries route to bespoke quote intake.
- [ ] **Service & Industry Case Studies**: Replace placeholder examples with audited campaign outcomes and NDA-cleared client names when ready.

---

## 5. End-to-End Form Delivery Testing (Owner at Go-Live)

*Note: Form backend services (Resend API key, Upstash Redis keys, and verified domain inboxes) are connected by the owner upon deploying to the live domain.*

Submit live test submissions across all 5 production route handlers:
- [ ] **Free Account Audit (`/api/audit`)**:
  - Verify email arrives at `NOTIFICATION_EMAIL`.
  - Verify auto-reply arrives at the visitor's inbox.
  - Verify "Chat on WhatsApp with Reference" link carries the valid Reference ID.
- [ ] **Project Enquiry (`/api/contact`)**:
  - Verify multi-select services and project brief payload integrity.
- [ ] **Custom Quote Request (`/api/quote`)**:
  - Verify ad spend bracket and service requirements pass to email.
- [ ] **Careers Application (`/api/careers/apply`)**:
  - Submit application with a real PDF resume ($\le 4\text{MB}$).
  - Confirm the resume is held only in memory during request handling, sent as an email attachment, and not written to disk or accessible via any public web URL.
- [ ] **Grievance Redressal (`/api/grievance`)**:
  - Verify submission routes to `GRIEVANCE_EMAIL` with copy to `NOTIFICATION_EMAIL`.
  - Verify Complainant receives immediate auto-reply with ticket ID (`GRI-2026-XXXX`).
- [ ] **Honeypot & Rate Limiting Check**:
  - Verify submitting $> 5$ requests in 10 minutes returns `429 Too Many Requests`.
  - Verify filling `website_hp` field produces silent mock success with zero spam email sent.

---

## 6. Analytics, Tracking & Consent Verification

- [ ] **Cookie Consent Banner (`CookieBanner.tsx`)**:
  - Test initial visit on incognito window: verify zero analytics/marketing network requests fire before user action.
  - Test "Reject Non-Essential": verify GA4 and Meta Pixel scripts remain completely unloaded.
  - Test "Accept All": verify GA4 (`collect`) and Meta Pixel (`tr?id=...`) fire immediately without page reload.
  - Test "Cookie settings" footer button: verify choices can be withdrawn or customized anytime.
- [ ] **Custom Event Verification**:
  - Verify `form_submit` fires on successful form completion with no PII.
  - Verify `whatsapp_click` fires on floating button and CTA clicks.
  - Verify `calculator_use` fires on ROI calculator interactions.

---

## 7. Search Console, Sitemaps & Technical SEO

- [ ] **Google Search Console**:
  - Add domain property `hypnocismedia.com` via DNS TXT record verification.
  - Submit XML sitemap: `https://hypnocismedia.com/sitemap.xml`.
  - Verify all 41 routes are indexed without crawl errors.
- [ ] **Bing Webmaster Tools**:
  - Import verified GSC profile to Bing Webmaster Tools.
- [ ] **OpenGraph Social Previews**:
  - Test homepage, service, and industry URLs using:
    - Meta Sharing Debugger (`developers.facebook.com/tools/debug`)
    - LinkedIn Post Inspector (`linkedin.com/post-inspector`)
    - Twitter/X Card Validator
  - Confirm `public/og-image.png` (1200x630) previews crisp and centered.

---

## 8. Performance & Accessibility Regression Gate

Run automated Lighthouse checks on the final production build:
- [ ] **Homepage (`/`)**: Performance $\ge 90$, Accessibility $\ge 95$, Best Practices $\ge 95$, SEO $\ge 95$.
- [ ] **Service Detail (`/services/performance-marketing`)**: Performance $\ge 90$, Accessibility $\ge 95$, Best Practices $\ge 95$, SEO $\ge 95$.
- [ ] **Pricing (`/pricing`)**: Performance $\ge 90$, Accessibility $\ge 95$, Best Practices $\ge 95$, SEO $\ge 95$.
- [ ] **Careers (`/careers`)**: Performance $\ge 90$, Accessibility $\ge 95$, Best Practices $\ge 95$, SEO $\ge 95$.
- [ ] **Core Web Vitals**:
  - LCP (Largest Contentful Paint) $\le 2.0\text{s}$
  - CLS (Cumulative Layout Shift) $\le 0.05$
  - FID / INP (Interaction to Next Paint) $\le 100\text{ms}$

---

## 9. Disaster Recovery & Backups

- [ ] **Git Versioning**: Tag release commit as `v1.0.0-production` in GitHub repository.
- [ ] **Instant Rollback**: Confirm Vercel rollback deployment button is accessible.
- [ ] **External Form Backup**: Verify that if email provider experiences downtime, webhook receiver (Google Sheets / CRM) preserves inbound lead data.
