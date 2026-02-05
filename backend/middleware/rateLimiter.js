import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100, // max 100 requests per IP per windowMs
  message: "Too many requests from this IP, please try again later.",
});

export default limiter;
