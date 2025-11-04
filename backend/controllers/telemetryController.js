// controllers/telemetryController.js
import { Telemetry } from "../models/Telemetry.js";

export const getHealth = (req, res) => {
  res.json({ status: "Backend Running ✅" });
};

export const getLiveData = async (req, res) => {
  try {
    const pipeline = [
      { $sort: { timestamp: -1 } },
      { $group: { _id: "$device_id", doc: { $first: "$$ROOT" } } },
      { $replaceRoot: { newRoot: "$doc" } },
    ];
    const data = await Telemetry.aggregate(pipeline);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getHistoryData = async (req, res) => {
  try {
    const { deviceId } = req.params;
    const { from, to, limit = 1000 } = req.query;

    const query = { device_id: deviceId };
    if (from || to) {
      query.timestamp = {};
      if (from) query.timestamp.$gte = new Date(from);
      if (to) query.timestamp.$lte = new Date(to);
    }

    const data = await Telemetry.find(query)
      .sort({ timestamp: 1 })
      .limit(Number(limit));
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
