import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { grievanceFormSchema } from "@/lib/validation/schemas";
import { sendGrievanceEmails } from "@/lib/email";

const MAX_ATTACHMENT_SIZE = 4 * 1024 * 1024; // 4 MB

const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"];

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting Check (5 attempts / 10 min per IP)
    const rateLimit = await checkRateLimit(req, 5, 600000);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          error:
            "Too many submissions from this network. Please wait a few minutes before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": rateLimit.reset.toString() },
        }
      );
    }

    // 2. Gateway Payload Ceiling Enforcement
    const contentLength = parseInt(req.headers.get("content-length") || "0", 10);
    if (contentLength > 4.5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Payload too large. Maximum allowed file size is 4 MB." },
        { status: 413 }
      );
    }

    const formData = await req.formData();
    const name = (formData.get("name") as string) || "";
    const email = (formData.get("email") as string) || "";
    const phone = (formData.get("phone") as string) || "";
    const concernType = (formData.get("concernType") as string) || "";
    const description = (formData.get("description") as string) || "";
    const website_hp = (formData.get("website_hp") as string) || "";
    const turnstileToken = (formData.get("turnstileToken") as string) || "";
    const consent = formData.get("consent") === "true";
    const attachmentFile = formData.get("attachment") as File | null;

    // 3. Cloudflare Turnstile Spam Verification
    const clientIp = getClientIp(req);
    const turnstile = await verifyTurnstileToken(turnstileToken, clientIp);
    if (!turnstile.success) {
      return NextResponse.json(
        { error: turnstile.error || "Security verification failed." },
        { status: 400 }
      );
    }

    // 4. Honeypot check
    const ticketId = `GRI-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    if (website_hp && website_hp.trim() !== "") {
      return NextResponse.json({
        success: true,
        ticketId,
        message:
          "We have received your grievance. The Grievance Officer will acknowledge within 48 hours and resolve within 30 days as per our Grievance Redressal Policy.",
      });
    }

    // 5. Zod Validation
    const parsed = grievanceFormSchema.safeParse({
      name,
      email,
      phone,
      concernType,
      description,
      website_hp,
      consent,
    });

    if (!parsed.success) {
      const issue = parsed.error.issues[0]?.message || "Invalid grievance submission";
      return NextResponse.json({ error: issue }, { status: 400 });
    }

    // 6. Optional File Attachment Processing (Memory-only, no disk write)
    const attachments = [];
    if (attachmentFile && attachmentFile.size > 0) {
      if (attachmentFile.size > MAX_ATTACHMENT_SIZE) {
        return NextResponse.json(
          {
            error: `Attachment exceeds 4 MB limit (${(
              attachmentFile.size /
              (1024 * 1024)
            ).toFixed(2)} MB). Please attach a smaller file.`,
          },
          { status: 400 }
        );
      }

      const lowerName = attachmentFile.name.toLowerCase();
      const isValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
      if (!isValidExt) {
        return NextResponse.json(
          {
            error:
              "Invalid file format. Only PDF, DOC, DOCX, JPG, and PNG are accepted.",
          },
          { status: 400 }
        );
      }

      const arrayBuffer = await attachmentFile.arrayBuffer();
      attachments.push({
        filename: attachmentFile.name,
        content: Buffer.from(arrayBuffer),
      });
    }

    const consentTimestamp = new Date().toISOString();
    const consentText =
      "I agree to the Privacy Policy and consent to Hypnocis Media processing my contact and grievance details for dispute resolution.";

    // 7. Dispatch Emails
    await sendGrievanceEmails({
      ticketId,
      name,
      email,
      phone,
      concernType,
      description,
      consentTimestamp,
      consentText,
      attachments,
    });

    return NextResponse.json({
      success: true,
      ticketId,
      message: `We have received your grievance (Ticket ${ticketId}). The Grievance Officer will acknowledge within 48 hours and resolve within 30 days as per our Grievance Redressal Policy.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error processing grievance." },
      { status: 500 }
    );
  }
}
