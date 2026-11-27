
import mongoose from "mongoose";

const labTestSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },
  testName: { type: String, required: true },
  testCategory: String,
  testDate: { type: Date, required: true },
  result: String,
  normalRange: String,
  technician: String,
  price: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed"],
    default: "Pending"
  }
}, { timestamps: true });

export default mongoose.model("LabTest", labTestSchema);
