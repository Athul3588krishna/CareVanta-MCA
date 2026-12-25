import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB, { disconnectDB } from "./config/db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Health-check endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to CAREVANTA API",
  });
});

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`CAREVANTA Server running on port ${PORT}`);
    });

    server.on("error", async (error) => {
      console.error("HTTP server error:", error.message);
      await disconnectDB();
      process.exit(1);
    });

    let isShuttingDown = false;
    const shutdown = (signal) => {
      if (isShuttingDown) return;
      isShuttingDown = true;

      console.log(`\n${signal} received. Shutting down gracefully...`);
      server.close(async (closeError) => {
        if (closeError) {
          console.error("Error closing HTTP server:", closeError.message);
        }

        try {
          await disconnectDB();
        } catch (dbError) {
          console.error("Error closing MongoDB connection:", dbError.message);
        }

        process.exit(closeError ? 1 : 0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Failed to start CAREVANTA server:", error.message);

    try {
      await disconnectDB();
    } catch {
      // No active connection to close.
    }

    process.exit(1);
  }
};

startServer();
