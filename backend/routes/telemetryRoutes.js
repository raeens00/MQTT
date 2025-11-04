// routes/telemetryRoutes.js
import express from "express";
import {
  getHealth,
  getLiveData,
  getHistoryData,
} from "../controllers/telemetryController.js";

const router = express.Router();

router.get("/health", getHealth);
router.get("/live", getLiveData);
router.get("/history/:deviceId", getHistoryData);

export default router;
