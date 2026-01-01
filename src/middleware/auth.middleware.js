// src/middleware/auth.middleware.js
import jwt from "jsonwebtoken";

export default (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  req.user = jwt.verify(token, process.env.JWT_SECRET);
  next();
};


export const auditLog = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} by user ${req.user?.id}`);
  next();
};

