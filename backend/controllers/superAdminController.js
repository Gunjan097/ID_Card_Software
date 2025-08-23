import SuperAdmin from "../models/SuperAdmin.js";
import generateToken from "../utils/generateToken.js";
import Admin from "../models/Admin.js";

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



// =================== CREATE ADMIN ===================
export const createAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check if admin already exists
    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const admin = await Admin.create({ name, email, password });

    res.status(201).json({
      message: "Admin created successfully",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================== GET ALL ADMINS ===================
export const getAdmins = async (req, res) => {
  try {
    const admins = await Admin.find().select("-password");
    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================== UPDATE ADMIN PASSWORD ===================
export const updateAdminPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body;

    const admin = await Admin.findById(id);
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    admin.password = newPassword; // will be hashed in pre-save
    await admin.save();

    res.json({ message: "Admin password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================== DELETE ADMIN ===================
export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await Admin.findByIdAndDelete(id);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json({ message: "Admin deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
