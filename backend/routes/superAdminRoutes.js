import express from "express";
import { superAdminLogin, createSuperAdmin } from "../controllers/superAdminController.js";

const router = express.Router();

router.post("/login", superAdminLogin);
router.post("/create", createSuperAdmin); // only for initial seeding, later disable

export default router;
