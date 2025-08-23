// routes/superAdminRoutes.js
import express from "express";
import {
  superAdminLogin,
  createAdmin,
  getAdmins,
  updateAdmin,
  deleteAdmin,
} from "../controllers/superAdminController.js";
import { protectSuperAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// SuperAdmin login
router.post("/login", superAdminLogin);

// Manage Admins (protected routes)
router.post("/admins", protectSuperAdmin, createAdmin);
router.get("/admins", protectSuperAdmin, getAdmins);
router.put("/admins/:id", protectSuperAdmin, updateAdmin);
router.delete("/admins/:id", protectSuperAdmin, deleteAdmin);

export default router;
