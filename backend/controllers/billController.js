
import Bill from "../models/Bill.js";

export const getBills = async (req, res) => {
  try {
    const data = await Bill.find()
      .populate("patient", "fullName patientId")
      .sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const addBill = async (req, res) => {
  try {
    const data = await Bill.create(req.body);
    await data.populate("patient", "fullName patientId");
    res.status(201).json({ success: true, data });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const updateBill = async (req, res) => {
  try {
    const data = await Bill.findByIdAndUpdate(
      req.params.id, req.body,
      { new: true, runValidators: true }
    ).populate("patient", "fullName patientId");

    if (!data) return res.status(404).json({ message: "Bill not found" });
    res.json({ success: true, data });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const deleteBill = async (req, res) => {
  try {
    const data = await Bill.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ message: "Bill not found" });
    res.json({ success: true, message: "Bill deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
