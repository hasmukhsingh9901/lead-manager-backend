import { Router } from "express";
import leadRoutes from "./lead.routes.js";

const router = Router();

router.use("/leads", leadRoutes);

export default router;


