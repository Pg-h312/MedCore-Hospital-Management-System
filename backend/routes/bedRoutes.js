
import express from "express";
import { getBeds, addBed, updateBed, deleteBed } from "../controllers/bedController.js";

const router = express.Router();

router.get("/", getBeds);
router.post("/", addBed);
router.put("/:id", updateBed);
router.delete("/:id", deleteBed);

export default router;
