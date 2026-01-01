import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cors from "cors";
//import mongoSanitize from "express-mongo-sanitize";

// ROUTES
import authRoutes from "./routes/auth.routes.js";
import walletRoutes from "./routes/wallet.routes.js";
import donationRoutes from "./routes/donation.routes.js";

const app = express();

// ALLOW ALL CLIENTS
app.use(cors());

// MIDDLEWARE
app.use(express.json());
app.use(helmet());
app.use(
  rateLimit({
    windowMs: 60000,
    max: 100000 
  })
);

// ROUTE REGISTRATION
app.use("/auth", authRoutes);
app.use("/wallet", walletRoutes);
app.use("/donations", donationRoutes);

// HEALTH CHECK
app.get("/", (req, res) => {
  res.json({ status: "Donation API running!" });
});

export default app;
