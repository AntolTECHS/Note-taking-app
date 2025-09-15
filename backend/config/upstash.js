import dotenv from "dotenv";
dotenv.config();  // 👈 load .env before using Redis

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Create a Redis instance from env vars
const redis = Redis.fromEnv();

// Create a rate limiter: 5 requests per 10 seconds per IP
const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "10 s"),
  analytics: true,
});

export default ratelimit;
