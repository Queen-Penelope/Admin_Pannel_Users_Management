import express from "express";
import { getReports, createReport, updateReport } from "../controller/reports.controller.js";

const router = express.Router();

router.get("/", getReports);
router.post("/", createReport);
router.put("/:id", updateReport);

export default router;
