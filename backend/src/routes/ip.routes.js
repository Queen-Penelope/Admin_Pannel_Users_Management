import express from "express";
import { addIpAdress, exportIPs, getIPsTable, importIPs, searchIP } from "../controller/ip.controller.js";
import multer from "multer";
const upload = multer({ dest: "tmp/" });
const router = express.Router();
router.get("/ipsTable", getIPsTable);
router.get("/export", exportIPs);
router.post("/import", upload.single("file"), importIPs);
router.post("/addIP", addIpAdress)
router.get("/searchIP", searchIP);

export default router;

