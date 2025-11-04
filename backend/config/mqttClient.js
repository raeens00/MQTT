// config/mqttClient.js
import mqtt from "mqtt";
import { Telemetry } from "../models/Telemetry.js";

export const initMQTT = (io) => {
  const mqttClient = mqtt.connect(`${process.env.MQTT_BROKER}:${process.env.MQTT_PORT}`);

  mqttClient.on("connect", () => {
    console.log("✅ Connected to MQTT Broker");
    mqttClient.subscribe("sensors/+/telemetry", (err) => {
      if (!err) console.log("📡 Subscribed to sensors/+/telemetry");
    });
  });

  mqttClient.on("message", async (topic, message) => {
    try {
      const data = JSON.parse(message.toString());
      const telemetry = new Telemetry(data);
      await telemetry.save();

      console.log("💾 Saved Data:", data);
      io.emit("telemetry", data);

      if (data.temperature > 40) {
        const alert = {
          device_id: data.device_id,
          type: "HighTemperature",
          message: `🔥 Temp ${data.temperature}°C exceeded on ${data.device_id}`,
          timestamp: new Date(),
        };
        io.emit("alert", alert);
        console.log(" Alert Triggered:", alert);
      }
    } catch (err) {
      console.error("MQTT Error:", err.message);
    }
  });
};
