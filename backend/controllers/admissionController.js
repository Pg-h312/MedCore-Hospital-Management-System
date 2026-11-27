
import Admission from "../models/Admission.js";
import Bed from "../models/Bed.js";

export const getAdmissions = async (req, res) => {
  try {
    const data = await Admission.find()
      .populate("patient", "fullName patientId")
      .populate("bed", "bedNumber wardName")
      .sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const addAdmission = async (req, res) => {
  try {
    const bed = await Bed.findById(req.body.bed);
    if (!bed) return res.status(404).json({ message: "Bed not found" });
    if (bed.status !== "Available") {
      return res.status(400).json({ message: "Bed is not available" });
    }

    const admission = await Admission.create(req.body);
    bed.status = "Occupied";
    bed.patient = req.body.patient;
    await bed.save();

    const data = await admission.populate([
      { path: "patient", select: "fullName patientId" },
      { path: "bed", select: "bedNumber wardName" }
    ]);

    res.status(201).json({ success: true, data });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const dischargePatient = async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id);
    if (!admission) return res.status(404).json({ message: "Admission not found" });
    if (admission.status === "Discharged") {
      return res.status(400).json({ message: "Patient already discharged" });
    }

    admission.status = "Discharged";
    admission.dischargeDate = new Date();
    await admission.save();

    await Bed.findByIdAndUpdate(admission.bed, {
      status: "Available",
      patient: null
    });

    res.json({ success: true, message: "Patient discharged successfully" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const deleteAdmission = async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id);
    if (!admission) return res.status(404).json({ message: "Admission not found" });

    if (admission.status === "Admitted") {
      return res.status(400).json({
        message: "Discharge the patient before deleting this record"
      });
    }

    await admission.deleteOne();
    res.json({ success: true, message: "Admission deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
