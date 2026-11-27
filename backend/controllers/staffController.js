
import Staff from "../models/Staff.js";

export const getStaff = async (req, res) => {
  try {
    const data = await Staff.find().sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const addStaff = async (req, res) => {
  try {
    const data = await Staff.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const updateStaff = async (req, res) => {
  try {
    const data = await Staff.findByIdAndUpdate(
      req.params.id, req.body,
      { new: true, runValidators: true }
    );
    if (!data) return res.status(404).json({ message: "Staff not found" });
    res.json({ success: true, data });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const deleteStaff = async (req, res) => {
  try {
    const data = await Staff.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ message: "Staff not found" });
    res.json({ success: true, message: "Staff deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
