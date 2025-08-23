import SuperAdmin from "../models/SuperAdmin.js";
import generateToken from "../utils/generateToken.js";

// @desc Super Admin Login
// @route POST /api/superadmin/login
// @access Public
export const superAdminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const superAdmin = await SuperAdmin.findOne({ email });
    if (superAdmin && (await superAdmin.matchPassword(password))) {
      return res.json({
        _id: superAdmin._id,
        email: superAdmin.email,
        role: "superadmin",
        token: generateToken(superAdmin._id, "superadmin"),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// (Optional) Create initial Super Admin – only to seed once
export const createSuperAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const superAdminExists = await SuperAdmin.findOne({ email });
    if (superAdminExists) {
      return res.status(400).json({ message: "Super Admin already exists" });
    }

    const superAdmin = await SuperAdmin.create({ email, password });
    res.status(201).json({ message: "Super Admin created", superAdmin });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
