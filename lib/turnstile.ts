export interface TurnstileVerificationResult {
  success: boolean;
  error?: string;
  enabled?: boolean;
}

/**
 * Validates a Cloudflare Turnstile token on the server.
 *
 * Rules:
 * 1. Off by default: If neither key is configured, pass through successfully.
 * 2. Fail closed: If only one of NEXT_PUBLIC_TURNSTILE_SITE_KEY or TURNSTILE_SECRET_KEY is configured,
 *    reject the submission and log a configuration error.
 * 3. Enabled: If both keys are configured, verify the client token with Cloudflare's API.
 */
export async function verifyTurnstileToken(
  token?: string,
  ip?: string
): Promise<TurnstileVerificationResult> {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();

  const hasSiteKey = Boolean(siteKey && siteKey.length > 0);
  const hasSecretKey = Boolean(secretKey && secretKey.length > 0);

  // 1. Off by default: neither key is set
  if (!hasSiteKey && !hasSecretKey) {
    return { success: true, enabled: false };
  }

  // 2. Fail closed: only one key is set (misconfiguration)
  if (!hasSiteKey || !hasSecretKey) {
    console.error(
      "Turnstile configuration mismatch: Both NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY must be configured together. Failing closed."
    );
    return {
      success: false,
      error:
        "Security verification service configuration error. Please contact the site administrator.",
      enabled: true,
    };
  }

  // 3. Both keys set: verify token
  if (!token || token.trim() === "") {
    return {
      success: false,
      error: "Please complete the security check before submitting.",
      enabled: true,
    };
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey!);
    formData.append("response", token);
    if (ip && ip !== "127.0.0.1") {
      formData.append("remoteip", ip);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      }
    );

    if (!res.ok) {
      console.error(
        `Cloudflare Turnstile verification HTTP error: status ${res.status}`
      );
      return {
        success: false,
        error: "Security verification service unavailable. Please retry shortly.",
        enabled: true,
      };
    }

    const data = await res.json();

    if (data.success) {
      return { success: true, enabled: true };
    }

    console.warn("Cloudflare Turnstile verification rejected:", data["error-codes"]);
    return {
      success: false,
      error:
        "Security challenge validation failed or expired. Please refresh and try again.",
      enabled: true,
    };
  } catch (err) {
    console.error("Cloudflare Turnstile network verification error:", err);
    return {
      success: false,
      error: "Unable to verify security challenge. Please try again.",
      enabled: true,
    };
  }
}
