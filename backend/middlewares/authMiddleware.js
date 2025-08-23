import jwt from "jsonwebtoken";
import SuperAdmin from "../models/SuperAdmin.js";

export const protectSuperAdmin = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Extract token
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find super admin in DB (excluding password)
      req.superAdmin = await SuperAdmin.findById(decoded.id).select("-password");

      if (!req.superAdmin) {
        return res.status(401).json({ message: "SuperAdmin not found" });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: "Not authorized, invalid token" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};
