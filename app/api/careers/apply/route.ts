import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { careersFormSchema } from "@/lib/validation/schemas";
import { sendFormEmails } from "@/lib/email";
import { forwardToWebhook } from "@/lib/webhook";

const MAX_RESUME_SIZE = 4 * 1024 * 1024; // 4 MB

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting Check (5 applications / 10 min per IP)
    const rateLimit = await checkRateLimit(req, 5, 600000);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          error:
            "Too many application attempts from this network. Please wait a few minutes.",
        },
        {
          status: 429,
          headers: { "Retry-After": rateLimit.reset.toString() },
        }
      );
    }

    // 2. Body Size Enforcement (Max 4.5 MB gateway ceiling)
    const contentLength = parseInt(req.headers.get("content-length") || "0", 10);
    if (contentLength > 4.5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Payload too large (maximum 4 MB file size allowed)." },
        { status: 413 }
      );
    }

    const formData = await req.formData();
    const fullName = (formData.get("fullName") as string) || "";
    const email = (formData.get("email") as string) || "";
    const phone = (formData.get("phone") as string) || "";
    const role = (formData.get("role") as string) || "";
    const portfolioUrl = (formData.get("portfolioUrl") as string) || "";
    const shortNote = (formData.get("shortNote") as string) || "";
    const website_hp = (formData.get("website_hp") as string) || "";
    const turnstileToken = (formData.get("turnstileToken") as string) || "";
    const consent = formData.get("consent") === "true";
    const resume = formData.get("resume") as File | null;

    // 3. Cloudflare Turnstile Spam Verification (Optional, fail-closed on misconfig)
    const clientIp = getClientIp(req);
    const turnstile = await verifyTurnstileToken(turnstileToken, clientIp);
    if (!turnstile.success) {
      return NextResponse.json(
        { error: turnstile.error || "Security verification failed." },
        { status: 400 }
      );
    }

    // 4. Honeypot check
    if (website_hp && website_hp.trim() !== "") {
      return NextResponse.json({
        success: true,
        referenceId: `APP-${new Date().getFullYear()}-0000`,
        message: "Application received.",
      });
    }

    // 5. Zod Validation
    const parsed = careersFormSchema.safeParse({
      fullName,
      email,
      phone,
      role,
      portfolioUrl,
      shortNote,
      website_hp,
      consent,
    });

    if (!parsed.success) {
      const issue = parsed.error.issues[0]?.message || "Invalid application data";
      return NextResponse.json({ error: issue }, { status: 400 });
    }

    // 6. File Validation & In-Memory Attachment Processing
    if (!resume) {
      return NextResponse.json(
        { error: "Please attach your resume/CV (PDF, DOC, or DOCX)." },
        { status: 400 }
      );
    }

    if (resume.size > MAX_RESUME_SIZE) {
      return NextResponse.json(
        {
          error: `Resume file exceeds 4 MB limit (${(
            resume.size /
            (1024 * 1024)
          ).toFixed(2)} MB uploaded). Please compress your document.`,
        },
        { status: 400 }
      );
    }

    const fileName = resume.name.toLowerCase();
    const hasValidExt =
      fileName.endsWith(".pdf") ||
      fileName.endsWith(".doc") ||
      fileName.endsWith(".docx");

    if (!hasValidExt) {
      return NextResponse.json(
        { error: "Invalid resume format. Only PDF, DOC, and DOCX are accepted." },
        { status: 400 }
      );
    }

    // The resume file is held only in memory during request handling and is not written to disk
    const arrayBuffer = await resume.arrayBuffer();
    const resumeBuffer = Buffer.from(arrayBuffer);

    const referenceId = `APP-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const consentTimestamp = new Date().toISOString();
    const consentText =
      "I consent to Hypnocis Media processing my personal data and resume for recruitment purposes in accordance with the Privacy Policy.";

    // 6. Send Dual Emails (with Resume Attachment)
    await sendFormEmails({
      formType: "Careers Application",
      referenceId,
      senderName: fullName,
      senderEmail: email,
      senderPhone: phone,
      details: {
        "Target Role": role,
        "Portfolio / LinkedIn": portfolioUrl || "Not provided",
        "Short Note": shortNote || "None",
        "Resume Filename": resume.name,
        "Resume File Size": `${(resume.size / 1024).toFixed(0)} KB`,
      },
      consentTimestamp,
      consentText,
      attachments: [
        {
          filename: resume.name,
          content: resumeBuffer,
        },
      ],
    });

    // 7. Forward to Optional Webhook / Google Sheets
    await forwardToWebhook({
      formType: "Careers Application",
      referenceId,
      senderName: fullName,
      senderEmail: email,
      senderPhone: phone,
      details: {
        role,
        portfolioUrl,
        shortNote,
        resumeName: resume.name,
        resumeSizeKb: (resume.size / 1024).toFixed(0),
      },
      consentTimestamp,
      consentText,
    });

    return NextResponse.json({
      success: true,
      referenceId,
      message:
        "Your application has been logged successfully. Our talent team reviews every submission against our craft benchmarks.",
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error processing application." },
      { status: 500 }
    );
  }
}
