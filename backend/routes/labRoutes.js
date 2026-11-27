
import express from "express";
import {
  getLabTests, addLabTest, updateLabTest, deleteLabTest
} from "../controllers/labController.js";

const router = express.Router();

router.get("/", getLabTests);
router.post("/", addLabTest);
router.put("/:id", updateLabTest);
router.delete("/:id", deleteLabTest);

export default router;
