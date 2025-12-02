import express from "express";
import { recordLoginAttempt, setBlockingRule } from "../controller/security.controller.js";

const router = express.Router();

router.post("/rules/blocking", setBlockingRule);
router.post("/login/attempt", recordLoginAttempt);
router.post("/rules", setBlockingRule);
export default router;
