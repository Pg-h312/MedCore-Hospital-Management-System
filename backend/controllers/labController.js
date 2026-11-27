
import LabTest from "../models/LabTest.js";

export const getLabTests = async (req, res) => {
  try {
    const data = await LabTest.find()
      .populate("patient", "fullName patientId")
      .sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const addLabTest = async (req, res) => {
  try {
    const data = await LabTest.create(req.body);
    const result = await data.populate("patient", "fullName patientId");
    res.status(201).json({ success: true, data: result });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const updateLabTest = async (req, res) => {
  try {
    const data = await LabTest.findByIdAndUpdate(
      req.params.id, req.body,
      { new: true, runValidators: true }
    ).populate("patient", "fullName patientId");
    if (!data) return res.status(404).json({ message: "Lab test not found" });
    res.json({ success: true, data });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const deleteLabTest = async (req, res) => {
  try {
    const data = await LabTest.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ message: "Lab test not found" });
    res.json({ success: true, message: "Lab test deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
