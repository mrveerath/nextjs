// lib/rateLimiter.ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

// Create rate limiter instance (100 requests per 15 minutes)
const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(1000, "15 m"),
  analytics: true,
});

export interface RateLimitResponse {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

/**
 * Rate limits based on identifier (e.g., IP)
 * @param identifier - Unique identifier (IP or user ID)
 * @returns RateLimitResponse with detailed info
 */
export async function rateLimit(identifier: string): Promise<RateLimitResponse> {
  if (!identifier || typeof identifier !== "string") {
    throw new Error("Invalid identifier");
  }

  const result = await ratelimit.limit(identifier);
  return {
    success: result.success,
    limit: result.limit,
    remaining: result.remaining,
    reset: result.reset,
  };
}