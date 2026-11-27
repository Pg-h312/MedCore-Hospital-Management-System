
import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  employeeId: { type: String, unique: true },
  fullName: { type: String, required: true },
  role: { type: String, required: true },
  department: String,
  phone: { type: String, required: true },
  email: { type: String, lowercase: true },
  salary: { type: Number, default: 0 },
  joiningDate: Date,
  status: {
    type: String,
    enum: ["Active", "Inactive"],
    default: "Active"
  }
}, { timestamps: true });

staffSchema.pre("validate", function () {
  if (!this.employeeId) this.employeeId = "EMP-" + Date.now();
});

export default mongoose.model("Staff", staffSchema);
