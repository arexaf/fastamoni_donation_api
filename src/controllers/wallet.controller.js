// src/controllers/wallet.controller.js
import bcrypt from "bcryptjs";
import Wallet from "../models/Wallet.js";

export const createPin = async (req, res) => {
  const pinHash = await bcrypt.hash(req.body.pin, 12);

  await Wallet.findOneAndUpdate(
    { userId: req.user.id },
    { pinHash }
  );

  res.json({ message: "PIN created" });
};

export const getWallet = async (req, res) => {
  const wallet = await Wallet.findOne({ userId: req.user.id });
  res.json(wallet);
};
