// models/Telemetry.js
import mongoose from "mongoose";

const telemetrySchema = new mongoose.Schema({
  device_id: String,
  temperature: Number,
  humidity: Number,
  air_quality: Number,
  motion: Number,
  timestamp: { type: Date, default: Date.now },
});

export const Telemetry = mongoose.model("Telemetry", telemetrySchema);
