// src/models/Donation.js
import mongoose from "mongoose";

const donationSchema = new mongoose.Schema({
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  beneficiaryId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  amount: Number,
  transactionId: { type: String, unique: true }
}, { timestamps: true });

export default mongoose.model("Donation", donationSchema);
