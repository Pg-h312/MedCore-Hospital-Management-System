
import express from "express";
import {
  getAdmissions, addAdmission, dischargePatient, deleteAdmission
} from "../controllers/admissionController.js";

const router = express.Router();
router.get("/", getAdmissions);
router.post("/", addAdmission);
router.put("/:id/discharge", dischargePatient);
router.delete("/:id", deleteAdmission);

export default router;
