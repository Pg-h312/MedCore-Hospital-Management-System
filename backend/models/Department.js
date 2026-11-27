
import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  departmentId: {
    type: String,
    unique: true
  },
  departmentName: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  headOfDepartment: String,
  location: String,
  contactNumber: String,
  status: {
    type: String,
    enum: ["Active", "Inactive"],
    default: "Active"
  }
}, { timestamps: true });

departmentSchema.pre("validate", function () {
  if (!this.departmentId) {
    this.departmentId = "DEPT-" + Date.now();
  }
});

export default mongoose.model("Department", departmentSchema);
