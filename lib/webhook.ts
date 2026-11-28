export interface WebhookPayload {
  formType: string;
  referenceId: string;
  senderName: string;
  senderEmail: string;
  senderPhone?: string;
  details: Record<string, unknown>;
  consentTimestamp: string;
  consentText: string;
}

export async function forwardToWebhook(payload: WebhookPayload): Promise<void> {
  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) return;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000); // 4s timeout

    await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Hypnocis-Lead-Dispatcher/1.0",
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown webhook error";
    console.warn(`[WEBHOOK_WARNING] Failed to forward lead to webhook: ${message}`);
  }
}
