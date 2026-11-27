
import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  doctorId: { type: String, unique: true },
  fullName: { type: String, required: true, trim: true },
  specialization: { type: String, required: true },
  department: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, lowercase: true, trim: true },
  experience: { type: Number, default: 0 },
  consultationFee: { type: Number, default: 0 },
  availability: {
    type: String,
    enum: ["Available", "Unavailable"],
    default: "Available"
  }
}, { timestamps: true });

doctorSchema.pre("validate", function () {
  if (!this.doctorId) {
    this.doctorId = "DOC-" + Date.now();
  }
});

export default mongoose.model("Doctor", doctorSchema);
