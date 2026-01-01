import express from "express";
import auth, { auditLog } from "../middleware/auth.middleware.js";
import {
  donate,
  donationCount,
  donationByPeriod,
  singleDonation,
  donationTransaction
} from "../controllers/donation.controller.js";

const router = express.Router();

router.post("/", auth, auditLog, donate);
router.get("/count", auth, donationCount);
router.post("/period", auth, donationByPeriod);
router.get("/:id", auth, singleDonation);
router.get("/:id/transaction", auth, donationTransaction);

export default router;
