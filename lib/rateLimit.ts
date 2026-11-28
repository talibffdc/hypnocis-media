import { NextRequest } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
}

interface RateLimitRecord {
  timestamps: number[];
}

const inMemoryRateLimitMap = new Map<string, RateLimitRecord>();

// Fallback in-memory rate limiter for local dev / tests when Upstash is not configured
function checkInMemoryRateLimit(
  ip: string,
  limit: number = 5,
  windowMs: number = 600000 // 10 minutes
): { success: boolean; remaining: number; reset: number } {
  const now = Date.now();
  let record = inMemoryRateLimitMap.get(ip);
  if (!record) {
    record = { timestamps: [] };
    inMemoryRateLimitMap.set(ip, record);
  }

  // Filter timestamps within current sliding window
  record.timestamps = record.timestamps.filter((ts) => now - ts < windowMs);

  if (record.timestamps.length >= limit) {
    const oldest = record.timestamps[0];
    const reset = Math.ceil((oldest + windowMs - now) / 1000);
    return {
      success: false,
      remaining: 0,
      reset: Math.max(1, reset),
    };
  }

  record.timestamps.push(now);
  return {
    success: true,
    remaining: limit - record.timestamps.length,
    reset: Math.ceil(windowMs / 1000),
  };
}

// Cached Upstash Ratelimit instance
let upstashRatelimit: Ratelimit | null = null;
const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

if (upstashUrl && upstashToken) {
  try {
    const redis = new Redis({
      url: upstashUrl,
      token: upstashToken,
    });
    upstashRatelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      analytics: false,
      prefix: "hypnocis_ratelimit",
    });
  } catch (err) {
    console.warn(
      "Failed to initialize Upstash Redis rate limiter. Falling back to in-memory:",
      err
    );
  }
}

export async function checkRateLimit(
  req: NextRequest,
  limit: number = 5,
  windowMs: number = 600000
): Promise<{ success: boolean; remaining: number; reset: number }> {
  const ip = getClientIp(req);

  // Use Upstash Redis if configured (production serverless)
  if (upstashRatelimit) {
    try {
      const res = await upstashRatelimit.limit(`ip:${ip}`);
      const resetSeconds = Math.max(
        1,
        Math.ceil((res.reset - Date.now()) / 1000)
      );
      return {
        success: res.success,
        remaining: res.remaining,
        reset: resetSeconds,
      };
    } catch (err) {
      console.error(
        "Upstash rate limit error, falling back to in-memory limiter:",
        err
      );
      return checkInMemoryRateLimit(ip, limit, windowMs);
    }
  }

  // Fallback to in-memory limiter (local dev / build / missing env vars)
  return checkInMemoryRateLimit(ip, limit, windowMs);
}
