
import express from "express";
import { getBills, addBill, updateBill, deleteBill } from "../controllers/billController.js";

const router = express.Router();
router.get("/", getBills);
router.post("/", addBill);
router.put("/:id", updateBill);
router.delete("/:id", deleteBill);

export default router;
