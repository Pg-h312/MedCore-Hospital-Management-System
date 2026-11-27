
import Patient from "../models/Patient.js";
import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Bed from "../models/Bed.js";
import Medicine from "../models/Medicine.js";
import Bill from "../models/Bill.js";
import Admission from "../models/Admission.js";
import Staff from "../models/Staff.js";
import LabTest from "../models/LabTest.js";

export const getReportSummary = async (req, res) => {
  try {
    const [
      totalPatients,
      totalAppointments,
      totalDoctors,
      totalBeds,
      availableBeds,
      occupiedBeds,
      totalMedicines,
      totalStaff,
      totalLabTests,
      totalAdmissions,
      totalBills,
      revenueData
    ] = await Promise.all([
      Patient.countDocuments(),
      Appointment.countDocuments(),
      Doctor.countDocuments(),
      Bed.countDocuments(),
      Bed.countDocuments({ status: "Available" }),
      Bed.countDocuments({ status: "Occupied" }),
      Medicine.countDocuments(),
      Staff.countDocuments(),
      LabTest.countDocuments(),
      Admission.countDocuments({ status: "Admitted" }),
      Bill.countDocuments(),
      Bill.aggregate([
        {
          $group: {
            _id: null,
            totalAmount: { $sum: "$amount" },
            collectedAmount: { $sum: "$paidAmount" }
          }
        }
      ])
    ]);

    const revenue = revenueData[0] || {
      totalAmount: 0,
      collectedAmount: 0
    };

    res.status(200).json({
      success: true,
      summary: {
        totalPatients,
        totalAppointments,
        totalDoctors,
        totalBeds,
        availableBeds,
        occupiedBeds,
        totalMedicines,
        totalStaff,
        totalLabTests,
        totalAdmissions,
        totalBills,
        totalRevenue: revenue.totalAmount,
        collectedAmount: revenue.collectedAmount,
        outstandingAmount:
          revenue.totalAmount - revenue.collectedAmount
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
