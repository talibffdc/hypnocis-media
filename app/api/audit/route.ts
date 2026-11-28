import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { auditFormSchema } from "@/lib/validation/schemas";
import { sendFormEmails } from "@/lib/email";
import { forwardToWebhook } from "@/lib/webhook";

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting Check (5 submissions / 10 min per IP)
    const rateLimit = await checkRateLimit(req, 5, 600000);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          error:
            "Too many audit requests from this network. Please wait a few minutes before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": rateLimit.reset.toString() },
        }
      );
    }

    // 2. Body Size Enforcement (Max 100 KB)
    const contentLength = parseInt(req.headers.get("content-length") || "0", 10);
    if (contentLength > 102400) {
      return NextResponse.json(
        { error: "Payload too large (maximum 100 KB allowed)." },
        { status: 413 }
      );
    }

    const body = await req.json();

    // 3. Cloudflare Turnstile Spam Verification (Optional, fail-closed on misconfig)
    const clientIp = getClientIp(req);
    const turnstile = await verifyTurnstileToken(body.turnstileToken, clientIp);
    if (!turnstile.success) {
      return NextResponse.json(
        { error: turnstile.error || "Security verification failed." },
        { status: 400 }
      );
    }

    // 4. Honeypot check (Silent rejection of spam bots)
    if (body.website_hp && body.website_hp.trim() !== "") {
      return NextResponse.json({
        success: true,
        referenceId: `AUD-${new Date().getFullYear()}-0000`,
        message: "Audit request received.",
      });
    }

    // 4. Zod Schema Validation
    const parsed = auditFormSchema.safeParse(body);
    if (!parsed.success) {
      const issue = parsed.error.issues[0]?.message || "Invalid input data";
      return NextResponse.json({ error: issue }, { status: 400 });
    }

    const {
      fullName,
      email,
      phone,
      websiteUrl,
      monthlyAdSpend,
      growthBottleneck,
    } = parsed.data;

    const referenceId = `AUD-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const consentTimestamp = new Date().toISOString();
    const consentText =
      "I consent to Hypnocis Media processing my contact information and website URL to perform a complimentary growth audit in accordance with the Privacy Policy.";

    // 5. Send Dual Emails (Internal Alert + Visitor Auto-Reply)
    await sendFormEmails({
      formType: "Free Audit",
      referenceId,
      senderName: fullName,
      senderEmail: email,
      senderPhone: phone,
      details: {
        "Website / Brand URL": websiteUrl,
        "Monthly Ad Spend": monthlyAdSpend,
        "Current Bottleneck": growthBottleneck || "Not specified",
      },
      consentTimestamp,
      consentText,
    });

    // 6. Forward to Optional Webhook / Google Sheets
    await forwardToWebhook({
      formType: "Free Audit",
      referenceId,
      senderName: fullName,
      senderEmail: email,
      senderPhone: phone,
      details: {
        websiteUrl,
        monthlyAdSpend,
        growthBottleneck,
      },
      consentTimestamp,
      consentText,
    });

    return NextResponse.json({
      success: true,
      referenceId,
      message:
        "Your free account audit request has been received. You will receive your audit report within 1 business day.",
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error processing audit request." },
      { status: 500 }
    );
  }
}
