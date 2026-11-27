
import mongoose from "mongoose";

const bedSchema = new mongoose.Schema({
  bedNumber: { type: String, required: true, unique: true },
  wardName: { type: String, required: true },
  bedType: {
    type: String,
    enum: ["General", "Private", "ICU", "Emergency"],
    required: true
  },
  floor: { type: String, required: true },
  dailyCharge: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["Available", "Occupied", "Maintenance"],
    default: "Available"
  },
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    default: null
  }
}, { timestamps: true });

export default mongoose.model("Bed", bedSchema);
