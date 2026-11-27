
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import patientRoutes from "./routes/patientRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import bedRoutes from "./routes/bedRoutes.js";
import medicineRoutes from "./routes/medicineRoutes.js";
import labRoutes from "./routes/labRoutes.js";
import billRoutes from "./routes/billRoutes.js";
import admissionRoutes from "./routes/admissionRoutes.js";
import staffRoutes from "./routes/staffRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174"
  ]
}));

app.use(express.json());
app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/beds", bedRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/lab-tests", labRoutes);
app.use("/api/bills", billRoutes);
app.use("/api/admissions", admissionRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/ai", aiRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("MedCore Hospital Backend Running");
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MedCore API is working"
  });
});

// Start server after database connection
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
