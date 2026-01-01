import { v4 as uuid } from "uuid";
import Donation from "../models/Donation.js";
import Wallet from "../models/Wallet.js";
import sendMail from "../config/mail.js";

export const donate = async (req, res) => {
  try {
    const { beneficiaryId, amount } = req.body;
    const transactionId = uuid();

    // Check if transaction already exists
    const exists = await Donation.findOne({ transactionId });
    if (exists) return res.json(exists);

    // Atomically decrement wallet balance if enough funds
    const wallet = await Wallet.findOneAndUpdate(
      { userId: req.user.id, balance: { $gte: amount } },
      { $inc: { balance: -amount } },
      { new: true }
    );

    if (!wallet) throw new Error("Insufficient funds");

    // Create donation
    const donation = await Donation.create({
      donorId: req.user.id,
      beneficiaryId,
      amount,
      transactionId
    });

    // Optional: send email if donor has donated >= 2 times
    const count = await Donation.countDocuments({ donorId: req.user.id });
    if (count >= 2) await sendMail(req.user.email);

    res.json(donation);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};


export const donationCount = async (req, res) => {
  const count = await Donation.countDocuments({ donorId: req.user.id });
  res.json({ count });
};

export const donationByPeriod = async (req, res) => {
  try {
    const { from, to, page = 1, limit = 10 } = req.body;

    if (!from || !to) {
      return res.status(400).json({ error: "from and to are required" });
    }

    const startDate = new Date(from);
    const endDate = new Date(to);


    endDate.setUTCHours(23, 59, 59, 999);

    if (isNaN(startDate) || isNaN(endDate)) {
      return res.status(400).json({ error: "Invalid date format" });
    }

    // ✅ ensure numeric pagination
    const pageNum = Math.max(1, parseInt(page));
    const pageLimit = Math.max(1, parseInt(limit));
    const skip = (pageNum - 1) * pageLimit;

    // ✅ fetch donations with pagination
    const donations = await Donation.find({
      donorId: req.user.id,
      createdAt: {
        $gte: startDate,
        $lte: endDate
      }
    })
      .sort({ createdAt: -1 }) // most recent first
      .skip(skip)
      .limit(pageLimit);

    // ✅ total count for pagination info
    const total = await Donation.countDocuments({
      donorId: req.user.id,
      createdAt: {
        $gte: startDate,
        $lte: endDate
      }
    });

    res.json({
      page: pageNum,
      limit: pageLimit,
      total,
      totalPages: Math.ceil(total / pageLimit),
      data: donations
    });
  } catch (err) {
    console.error("Error in donationByPeriod:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};



export const singleDonation = async (req, res) => {
  res.json(await Donation.findById(req.params.id));
};

export const donationTransaction = async (req, res) => {
  const donation = await Donation.findById(req.params.id);
  res.json({ transactionId: donation.transactionId });
};
