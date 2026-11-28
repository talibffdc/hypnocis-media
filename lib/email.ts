import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const NOTIFICATION_EMAIL =
  process.env.NOTIFICATION_EMAIL || "leads@hypnocismedia.com";
const FROM_EMAIL =
  process.env.EMAIL_FROM ||
  process.env.FROM_EMAIL ||
  "Hypnocis Media <notifications@hypnocismedia.com>";
const GRIEVANCE_EMAIL = process.env.GRIEVANCE_EMAIL;

export interface EmailAttachment {
  filename: string;
  content: Buffer;
}

export interface SendFormEmailParams {
  formType: "Free Audit" | "Contact" | "Custom Quote" | "Careers Application";
  referenceId: string;
  senderName: string;
  senderEmail: string;
  senderPhone?: string;
  details: Record<string, string | number | undefined | null>;
  consentTimestamp: string;
  consentText: string;
  attachments?: EmailAttachment[];
}

export async function sendFormEmails({
  formType,
  referenceId,
  senderName,
  senderEmail,
  senderPhone,
  details,
  consentTimestamp,
  consentText,
  attachments = [],
}: SendFormEmailParams): Promise<{ success: boolean; error?: string }> {
  const subjectLine = `[Hypnocis Media · ${formType}] New Lead from ${senderName} (${referenceId})`;

  // Construct internal notification HTML
  const detailsRows = Object.entries(details)
    .filter(([_, val]) => val !== undefined && val !== null && val !== "")
    .map(
      ([key, val]) =>
        `<tr>
          <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC; width: 35%;">${key}</td>
          <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;">${String(
            val
          ).replace(/\n/g, "<br/>")}</td>
        </tr>`
    )
    .join("");

  const internalHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0F2342; max-width: 650px; margin: 0 auto; line-height: 1.5;">
      <div style="background: #0F2342; padding: 24px 30px; border-radius: 12px 12px 0 0;">
        <h2 style="color: #FFFFFF; margin: 0; font-size: 20px;">Hypnocis Media · New Inbound ${formType}</h2>
        <p style="color: #14B8A6; margin: 6px 0 0 0; font-size: 13px; font-weight: 600;">Reference: ${referenceId}</p>
      </div>
      <div style="padding: 24px 30px; border: 1px solid #E2E8F0; border-top: none; background: #FFFFFF; border-radius: 0 0 12px 12px;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
          <tbody>
            <tr>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC; width: 35%;">Lead Name</td>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;">${senderName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC;">Email Address</td>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;"><a href="mailto:${senderEmail}">${senderEmail}</a></td>
            </tr>
            ${
              senderPhone
                ? `<tr>
                    <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC;">Phone / WhatsApp</td>
                    <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;">${senderPhone}</td>
                  </tr>`
                : ""
            }
            ${detailsRows}
          </tbody>
        </table>

        <div style="padding: 16px; background: #F1F5F9; border-radius: 8px; font-size: 12px; color: #64748B;">
          <div style="font-weight: 700; margin-bottom: 4px; color: #475569;">DPDP Act Statutory Consent Record:</div>
          <div>Consent Text: "${consentText}"</div>
          <div style="margin-top: 4px;">Timestamp: <strong>${consentTimestamp}</strong></div>
        </div>
      </div>
    </div>
  `;

  // Construct auto-reply HTML to applicant/lead
  const autoReplyHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0F2342; max-width: 600px; margin: 0 auto; line-height: 1.6;">
      <div style="background: #0F2342; padding: 24px 30px; border-radius: 12px 12px 0 0;">
        <h2 style="color: #FFFFFF; margin: 0; font-size: 20px;">Hypnocis Media</h2>
        <p style="color: #14B8A6; margin: 4px 0 0 0; font-size: 13px;">Performance Marketing, Web Engineering & AI Systems</p>
      </div>
      <div style="padding: 30px; border: 1px solid #E2E8F0; border-top: none; background: #FFFFFF; border-radius: 0 0 12px 12px;">
        <h3 style="font-size: 18px; color: #0F2342; margin-top: 0;">Hello ${senderName},</h3>
        <p style="font-size: 14px; color: #51607A;">
          Thank you for reaching out regarding your <strong>${formType}</strong> request. We have received your submission and our team is already reviewing your details.
        </p>

        <div style="padding: 16px; background: #F5F9FF; border: 1px solid #E3ECF8; border-radius: 8px; margin: 20px 0; font-size: 13px; color: #0F2342;">
          <div>Submission Reference: <strong>${referenceId}</strong></div>
          <div style="margin-top: 4px; color: #51607A;">
            Expected Response: ${
              formType === "Free Audit"
                ? "Within 1 business day."
                : formType === "Careers Application"
                ? "Within 3 to 5 business days."
                : "Within 4 business hours (Monday to Saturday, 9 AM to 7 PM IST)."
            }
          </div>
          ${
            formType === "Careers Application"
              ? '<div style="margin-top: 8px; font-size: 12px; color: #64748B;">We keep your application on file until you ask us to delete it.</div>'
              : ""
          }
        </div>

        <p style="font-size: 14px; color: #51607A;">
          If you have urgent questions or would like to share additional files, you can reply directly to this email or chat with our team on WhatsApp.
        </p>

        <p style="font-size: 14px; color: #0F2342; margin-bottom: 0; padding-top: 16px; border-top: 1px solid #E2E8F0;">
          Best regards,<br/>
          <strong>The Hypnocis Media Team</strong><br/>
          <span style="font-size: 12px; color: #64748B;">Hypnocis Ventures Pvt. Ltd.</span>
        </p>
      </div>
    </div>
  `;

  // If no Resend API key is configured (local dev / pre-launch), log safely and return success
  if (!resend) {
    console.log(
      `[MOCK_EMAIL] Resend API key not set. Simulated email dispatch for ${formType} (${referenceId}) to ${NOTIFICATION_EMAIL}.`
    );
    return { success: true };
  }

  try {
    // 1. Send internal notification email
    await resend.emails.send({
      from: FROM_EMAIL,
      to: [NOTIFICATION_EMAIL],
      replyTo: senderEmail,
      subject: subjectLine,
      html: internalHtml,
      attachments: attachments.map((att) => ({
        filename: att.filename,
        content: att.content,
      })),
    });

    // 2. Send auto-reply to the submitter
    await resend.emails.send({
      from: FROM_EMAIL,
      to: [senderEmail],
      subject: `We have received your ${formType} request [${referenceId}] · Hypnocis Media`,
      html: autoReplyHtml,
    });

    return { success: true };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Email dispatch failed";
    console.error(`[EMAIL_ERROR] Failed sending email for ${referenceId}:`, errorMsg);
    // Don't fail the visitor experience if email fails; return false so handler knows
    return { success: false, error: errorMsg };
  }
}

export interface SendGrievanceEmailParams {
  ticketId: string;
  name: string;
  email: string;
  phone: string;
  concernType: string;
  description: string;
  consentTimestamp: string;
  consentText: string;
  attachments?: EmailAttachment[];
}

export async function sendGrievanceEmails({
  ticketId,
  name,
  email,
  phone,
  concernType,
  description,
  consentTimestamp,
  consentText,
  attachments = [],
}: SendGrievanceEmailParams): Promise<{ success: boolean; error?: string }> {
  const subjectLine = `Grievance ${ticketId}: ${concernType} from ${name}`;

  const internalHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0F2342; max-width: 650px; margin: 0 auto; line-height: 1.5;">
      <div style="background: #991B1B; padding: 24px 30px; border-radius: 12px 12px 0 0;">
        <h2 style="color: #FFFFFF; margin: 0; font-size: 20px;">Grievance Notice · ${ticketId}</h2>
        <p style="color: #FEE2E2; margin: 6px 0 0 0; font-size: 13px; font-weight: 600;">Type: ${concernType}</p>
      </div>
      <div style="padding: 24px 30px; border: 1px solid #E2E8F0; border-top: none; background: #FFFFFF; border-radius: 0 0 12px 12px;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
          <tbody>
            <tr>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC; width: 35%;">Complainant Name</td>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC;">Email Address</td>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC;">Phone</td>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC;">Concern Type</td>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;">${concernType}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC;">Description</td>
              <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;">${description.replace(/\n/g, "<br/>")}</td>
            </tr>
            ${
              attachments.length > 0
                ? `<tr>
                    <td style="padding: 10px 14px; border: 1px solid #E2E8F0; font-weight: 600; color: #0F2342; background: #F8FAFC;">Attachment</td>
                    <td style="padding: 10px 14px; border: 1px solid #E2E8F0; color: #334155;">${attachments[0].filename}</td>
                  </tr>`
                : ""
            }
          </tbody>
        </table>

        <div style="padding: 16px; background: #F1F5F9; border-radius: 8px; font-size: 12px; color: #64748B;">
          <div style="font-weight: 700; margin-bottom: 4px; color: #475569;">DPDP Act Statutory Consent Record:</div>
          <div>Consent Text: "${consentText}"</div>
          <div style="margin-top: 4px;">Timestamp: <strong>${consentTimestamp}</strong></div>
        </div>
      </div>
    </div>
  `;

  const autoReplyHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0F2342; max-width: 600px; margin: 0 auto; line-height: 1.6;">
      <div style="background: #0F2342; padding: 24px 30px; border-radius: 12px 12px 0 0;">
        <h2 style="color: #FFFFFF; margin: 0; font-size: 20px;">Hypnocis Media · Grievance Acknowledgment</h2>
        <p style="color: #14B8A6; margin: 4px 0 0 0; font-size: 13px;">Grievance Redressal Mechanism</p>
      </div>
      <div style="padding: 30px; border: 1px solid #E2E8F0; border-top: none; background: #FFFFFF; border-radius: 0 0 12px 12px;">
        <h3 style="font-size: 18px; color: #0F2342; margin-top: 0;">Hello ${name},</h3>
        <p style="font-size: 14px; color: #334155;">
          We have received your grievance (Ticket ${ticketId}). The Grievance Officer will acknowledge within 48 hours and resolve within 30 days as per our Grievance Redressal Policy.
        </p>

        <div style="padding: 16px; background: #F5F9FF; border: 1px solid #E3ECF8; border-radius: 8px; margin: 20px 0; font-size: 13px; color: #0F2342;">
          <div>Ticket Reference: <strong>${ticketId}</strong></div>
          <div style="margin-top: 4px;">Concern Type: <strong>${concernType}</strong></div>
          <div style="margin-top: 4px; color: #51607A;">Official SLA: Acknowledgment in 48 hours · Resolution within 30 days.</div>
        </div>

        <p style="font-size: 14px; color: #51607A;">
          If you have further context or supporting documentation, reply directly to this email or write to <a href="mailto:atharv05p@gmail.com" style="color: #2563EB;">atharv05p@gmail.com</a>.
        </p>

        <p style="font-size: 14px; color: #0F2342; margin-bottom: 0; padding-top: 16px; border-top: 1px solid #E2E8F0;">
          Regards,<br/>
          <strong>Office of the Grievance Officer</strong><br/>
          Hypnocis Ventures Pvt. Ltd.<br/>
          <span style="font-size: 12px; color: #64748B;">124, Palampur 2231, Aima, Palampur, Kangra, HP 176061</span>
        </p>
      </div>
    </div>
  `;

  const grievanceRecipients = Array.from(
    new Set([
      ...(GRIEVANCE_EMAIL ? [GRIEVANCE_EMAIL] : []),
      NOTIFICATION_EMAIL,
    ].filter(Boolean))
  );

  if (!resend) {
    console.log(
      `[MOCK_EMAIL] Resend API key not set. Simulated grievance dispatch for ${ticketId} (${concernType}) to ${grievanceRecipients.join(", ")}.`
    );
    return { success: true };
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: grievanceRecipients,
      replyTo: email,
      subject: subjectLine,
      html: internalHtml,
      attachments: attachments.map((att) => ({
        filename: att.filename,
        content: att.content,
      })),
    });

    await resend.emails.send({
      from: FROM_EMAIL,
      to: [email],
      subject: `We have received your grievance (Ticket ${ticketId}) · Hypnocis Media`,
      html: autoReplyHtml,
    });

    return { success: true };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Email dispatch failed";
    console.error(`[EMAIL_ERROR] Failed sending grievance email for ${ticketId}:`, errorMsg);
    return { success: false, error: errorMsg };
  }
}
