// src/models/Wallet.js
import mongoose from "mongoose";

const walletSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  balance: { type: Number, default: 100000 },
  pinHash: String
}, { timestamps: true });

export default mongoose.model("Wallet", walletSchema);
