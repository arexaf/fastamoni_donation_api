import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  createPin,
  getWallet
} from "../controllers/wallet.controller.js";

const router = express.Router();

router.post("/pin", auth, createPin);
router.get("/", auth, getWallet);

export default router;
