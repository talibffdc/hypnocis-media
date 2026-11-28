#!/usr/bin/env node
/**
 * Hypnocis Media – Production Environment Validation Gate
 *
 * Rules:
 * - When VERCEL_ENV === "production": Fails the build (exit code 1) if essential production
 *   environment variables are missing or misconfigured.
 * - In local builds or preview environments: Emits a clean diagnostic warning banner and exits 0.
 */

const isVercelProduction = process.env.VERCEL_ENV === "production";

const requiredEnvVars = [
  {
    key: "RESEND_API_KEY",
    validate: (val) => Boolean(val && val.startsWith("re_")),
    message: "Must be a valid Resend API key starting with 're_'",
  },
  {
    key: "NOTIFICATION_EMAIL",
    validate: (val) => Boolean(val && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)),
    message: "Must be a valid notification recipient email address (e.g. leads@hypnocismedia.com)",
  },
  {
    key: "EMAIL_FROM",
    fallbackKey: "FROM_EMAIL",
    validate: (val) => Boolean(val && val.trim().length > 0),
    message: "Must specify a sender address (e.g. Hypnocis Media <notifications@hypnocismedia.com>)",
  },
  {
    key: "NEXT_PUBLIC_SITE_URL",
    validate: (val) =>
      Boolean(val && val.startsWith("https://") && !val.includes("localhost")),
    message: "Must be a production HTTPS URL without trailing slash (e.g. https://hypnocismedia.com)",
  },
  {
    key: "NEXT_PUBLIC_WHATSAPP_NUMBER",
    validate: (val) => Boolean(val && /^\d{10,15}$/.test(val.replace(/\D/g, ""))),
    message: "Must be an official WhatsApp number with country code digits (e.g. 919876543210)",
  },
  {
    key: "GRIEVANCE_EMAIL",
    validate: (val) => Boolean(val && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)),
    message: "Must be a valid recipient email for legal grievances (e.g. atharv05p@gmail.com)",
  },
];

const missingOrInvalid = [];

for (const item of requiredEnvVars) {
  let val = process.env[item.key];
  if (!val && item.fallbackKey) {
    val = process.env[item.fallbackKey];
  }

  if (!item.validate(val)) {
    missingOrInvalid.push({
      key: item.key,
      current: val ? `"${val}" (invalid)` : "(missing / undefined)",
      expected: item.message,
    });
  }
}

if (missingOrInvalid.length > 0) {
  if (isVercelProduction) {
    console.error("\n========================================================");
    console.error("  ❌ PRODUCTION BUILD HALTED: ENVIRONMENT VALIDATION FAILED");
    console.error("========================================================");
    console.error("The following required environment variables are missing or invalid in VERCEL_ENV=production:\n");

    missingOrInvalid.forEach((item, idx) => {
      console.error(`  ${idx + 1}. [${item.key}]`);
      console.error(`     Current:  ${item.current}`);
      console.error(`     Expected: ${item.expected}\n`);
    });

    console.error("Please configure these variables in Vercel Project Settings -> Environment Variables");
    console.error("========================================================\n");
    process.exit(1);
  } else {
    console.warn("\n--------------------------------------------------------");
    console.warn("  ⚠️  LOCAL BUILD NOTICE: PRODUCTION ENV VARS UNCONFIGURED");
    console.warn("--------------------------------------------------------");
    console.warn("The following environment variables are not yet configured for production:");
    missingOrInvalid.forEach((item) => {
      console.warn(`  • ${item.key}: ${item.current}`);
    });
    console.warn("Build will proceed for local testing, but these must be set before deploying to production.");
    console.warn("--------------------------------------------------------\n");
    process.exit(0);
  }
} else {
  console.log("✅ [validate-env] All production environment variables verified successfully.");
  process.exit(0);
}
