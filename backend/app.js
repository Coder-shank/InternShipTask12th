import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import cookieParser from "cookie-parser";
import rateLimiter from "./middleware/rateLimiter.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// --------- GLOBAL MIDDLEWARE ---------
app.use(helmet()); // Security headers
app.use(cors({ origin: "http://localhost:5173", credentials: true })); // Frontend URL
app.use(mongoSanitize()); // Prevent NoSQL injection
app.use(express.json({ limit: "10mb" })); // JSON body parsing
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser()); // Parse cookies
app.use(morgan("dev")); // Request logging
app.use(rateLimiter); // Rate limiting

// --------- ROUTES ---------
app.get("/", (req, res) => {
  res.send("Backend running");
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/chats", chatRoutes);

// --------- ERROR HANDLER ---------
app.use(errorHandler);

export default app;
