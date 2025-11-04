import { useEffect } from "react";
import { io } from "socket.io-client";

export default function useSocket(onData) {
  useEffect(() => {
    const socket = io("http://localhost:4000");

    socket.on("sensor-data", (data) => {
      onData(data);
    });

    return () => socket.disconnect();
  }, [onData]);
}
