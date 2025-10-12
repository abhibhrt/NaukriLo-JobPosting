import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import rateLimit from "express-rate-limit";
import morgan from "morgan";

import connectDB from "./configs/db.connect.js";
import userRoutes from "./routes/users.route.js";
import jobsRoutes from "./routes/jobs.route.js";
import applicationRoute from "./routes/application.route.js";
import adminRoute from "./routes/admin.route.js";
import reviewRoute from "./routes/reviews.route.js";

dotenv.config();
const app = express();

// --- Middleware ---
// security headers
app.use(helmet());

// CORS (configure in prod: whitelist domains)
app.use(cors({
    origin: [
        "https://naukrilo.vercel.app",
        "http://localhost:5173"
    ]
}));

// compress responses
app.use(compression());

// parse JSON
app.use(express.json({ limit: "1mb" }));

// HTTP request logger (use 'combined' for more logs in prod)
if (process.env.NODE_ENV !== "test") {
    app.use(morgan("dev"));
}

// rate limiter (to prevent brute force on auth routes)
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
});

// --- Routes ---
app.use("/api/users", apiLimiter, userRoutes);
app.use("/api/jobs", apiLimiter, jobsRoutes);
app.use("/api/applications", apiLimiter, applicationRoute);
app.use("/api/admin", adminRoute);
app.use("/api/reviews", apiLimiter, reviewRoute);

// Health check route (useful for uptime monitoring)
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
});

// --- Error handler middleware ---
app.use((err, req, res, next) => {
    console.error("Error:", err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});

// --- Start server ---
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
    const server = app.listen(PORT, () =>
        console.log(`Server running in ${process.env.NODE_ENV} on port ${PORT}`)
    );

    // Graceful shutdown
    process.on("SIGINT", () => {
        server.close(() => {
            console.log("Server closed");
            process.exit(0);
        });
    });

    process.on("SIGTERM", () => {
        server.close(() => {
            console.log("Server closed");
            process.exit(0);
        });
    });
});