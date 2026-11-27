
import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  medicineName: { type: String, required: true },
  category: { type: String, required: true },
  manufacturer: String,
  batchNumber: String,
  quantity: { type: Number, default: 0, min: 0 },
  price: { type: Number, required: true, min: 0 },
  expiryDate: Date,
  supplier: String,
  status: {
    type: String,
    enum: ["Available", "Out of Stock"],
    default: "Available"
  }
}, { timestamps: true });

export default mongoose.model("Medicine", medicineSchema);
