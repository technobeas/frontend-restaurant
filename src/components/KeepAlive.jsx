import { useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const KeepAlive = () => {
  useEffect(() => {
    const pingServer = async () => {
      try {
        await fetch(`${API_URL}/api/health`);
        console.log("Server pinged");
      } catch (error) {
        console.log("Ping failed", error);
      }
    };

    // Ping immediately on load
    pingServer();

    // Ping every 5 minutes
    const interval = setInterval(pingServer, 5 * 60 * 1000);
    console.log("Started keep-alive interval");

    return () => clearInterval(interval);
  }, []);

  return null;
};

export default KeepAlive;
