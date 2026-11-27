
import mongoose from "mongoose";

const admissionSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },
  bed: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bed",
    required: true
  },
  admissionDate: { type: Date, required: true },
  dischargeDate: Date,
  reason: { type: String, required: true },
  status: {
    type: String,
    enum: ["Admitted", "Discharged"],
    default: "Admitted"
  }
}, { timestamps: true });

export default mongoose.model("Admission", admissionSchema);
