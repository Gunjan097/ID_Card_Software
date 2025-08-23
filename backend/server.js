import dotenv from "dotenv";
import connectDB from "./config/db.js";
import app from "./app.js";
import superAdminRoutes from "./routes/superAdminRoutes.js";

// Inside app.use section

dotenv.config();

// Connect Database
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

app.use("/api/superadmin", superAdminRoutes);