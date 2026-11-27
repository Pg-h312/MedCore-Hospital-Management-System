
import mongoose from "mongoose";

const billSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },
  billNumber: { type: String, unique: true },
  billDate: { type: Date, default: Date.now },
  description: { type: String, required: true },
  amount: { type: Number, required: true, min: 0 },
  paidAmount: { type: Number, default: 0, min: 0 },
  paymentMethod: {
    type: String,
    enum: ["Cash", "UPI", "Card", "Bank Transfer"],
    default: "Cash"
  },
  status: {
    type: String,
    enum: ["Paid", "Partial", "Unpaid"],
    default: "Unpaid"
  }
}, { timestamps: true });

billSchema.pre("validate", function () {
  if (!this.billNumber) this.billNumber = "BILL-" + Date.now();
  if (this.paidAmount > this.amount) {
    this.invalidate("paidAmount", "Paid amount cannot exceed bill amount");
  }
  this.status = this.paidAmount === 0
    ? "Unpaid"
    : this.paidAmount === this.amount ? "Paid" : "Partial";
});

export default mongoose.model("Bill", billSchema);
