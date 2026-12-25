import mongoose from "mongoose";

let listenersRegistered = false;

const registerConnectionListeners = () => {
  if (listenersRegistered) return;
  listenersRegistered = true;

  mongoose.connection.on("error", (error) => {
    console.error("MongoDB connection error:", error.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected.");
  });

  mongoose.connection.on("reconnected", () => {
    console.info("MongoDB reconnected.");
  });
};

/**
 * Connect to MongoDB using process.env.MONGO_URI.
 * Throws a descriptive error if the URI is missing, malformed, or unreachable.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI?.trim();

  if (!mongoUri) {
    throw new Error(
      "MONGO_URI is not defined. Please set it in your backend/.env file."
    );
  }

  if (
    !mongoUri.startsWith("mongodb://") &&
    !mongoUri.startsWith("mongodb+srv://")
  ) {
    throw new Error(
      "Invalid MONGO_URI format. It must start with 'mongodb://' or 'mongodb+srv://'."
    );
  }

  registerConnectionListeners();

  const conn = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(
    `MongoDB connected successfully: ${conn.connection.host}/${conn.connection.name}`
  );

  return conn;
};

/**
 * Gracefully close the active MongoDB connection.
 */
export const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
};

export default connectDB;
