import { Router } from "express";
import { createLeadController, getDashboardController, getLeadByIdController, getLeadsController } from "../controllers/lead.controller.js";

const router = Router();

router.post("/create-lead", createLeadController);
router.get("/", getLeadsController);
router.get("/dashboard", getDashboardController);
router.get("/:id", getLeadByIdController);

export default router;


