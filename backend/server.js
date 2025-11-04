// server.js
import express from "express";
import http from "http";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { Server } from "socket.io";

import { connectDB } from "./config/db.js";
import telemetryRoutes from "./routes/telemetryRoutes.js";
import { initSocket } from "./socket/socketHandler.js";
import { initMQTT } from "./config/mqttClient.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(bodyParser.json());

//  Routes
app.use("/api", telemetryRoutes);

// Socket.io
const io = new Server(server, { cors: { origin: "*" } });
initSocket(io);

// MongoDB + MQTT
connectDB();
initMQTT(io);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
