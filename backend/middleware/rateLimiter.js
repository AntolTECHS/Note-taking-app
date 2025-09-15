// backend/middleware/rateLimiter.js
import ratelimit from "../config/upstash.js";   // ✅ import ratelimit instance

const ratelimiter = async (req, res, next) => {
  try {
    // Use a unique key per user (example: by IP)
    const { success } = await ratelimit.limit("my-rate-limit");

    if (!success) {
      return res
        .status(429)
        .json({ message: "Too many requests, please try again later" });
    }

    next();
  } catch (error) {
    console.log("Rate limit error", error);
    next(error);
  }
};

export default ratelimiter;
