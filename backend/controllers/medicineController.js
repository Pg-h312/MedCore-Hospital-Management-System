
import Medicine from "../models/Medicine.js";

export const getMedicines = async (req, res) => {
  try {
    const data = await Medicine.find().sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const addMedicine = async (req, res) => {
  try {
    const data = await Medicine.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const updateMedicine = async (req, res) => {
  try {
    const data = await Medicine.findByIdAndUpdate(
      req.params.id, req.body,
      { new: true, runValidators: true }
    );
    if (!data) return res.status(404).json({ message: "Medicine not found" });
    res.json({ success: true, data });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const deleteMedicine = async (req, res) => {
  try {
    const data = await Medicine.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ message: "Medicine not found" });
    res.json({ success: true, message: "Medicine deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
