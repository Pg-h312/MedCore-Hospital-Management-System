
import Bed from "../models/Bed.js";

export const getBeds = async (req, res) => {
  try {
    const beds = await Bed.find().populate("patient", "fullName patientId");
    res.json({ success: true, data: beds });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const addBed = async (req, res) => {
  try {
    const bed = await Bed.create(req.body);
    res.status(201).json({ success: true, data: bed });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const updateBed = async (req, res) => {
  try {
    const bed = await Bed.findByIdAndUpdate(
      req.params.id, req.body,
      { new: true, runValidators: true }
    );
    if (!bed) return res.status(404).json({ message: "Bed not found" });
    res.json({ success: true, data: bed });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const deleteBed = async (req, res) => {
  try {
    const bed = await Bed.findByIdAndDelete(req.params.id);
    if (!bed) return res.status(404).json({ message: "Bed not found" });
    res.json({ success: true, message: "Bed deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
