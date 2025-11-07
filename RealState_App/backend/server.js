import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import developerRoutes from "./routes/developers.js";
import projectRoutes from "./routes/projects.js";
import propertyRoutes from "./routes/properties.js";
import unitRoutes from "./routes/units.js";
import userRoutes from "./routes/users.js";
import zoneRoutes from "./routes/zones.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/realstate";

// MongoDB Connection (optional - will use in-memory if not available)
if (MONGODB_URI && MONGODB_URI !== "mongodb://localhost:27017/realstate") {
  mongoose
    .connect(MONGODB_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.log("⚠️  MongoDB not connected, using in-memory storage:", err.message));
} else {
  console.log("ℹ️  Running with in-memory storage (data will be lost on restart)");
  console.log("💡 To persist data, set MONGODB_URI in .env file");
}

// Middleware
app.use(cors({
  origin: "*", // Allow all origins
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/users", userRoutes);
app.use("/api/developers", developerRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/units", unitRoutes);
app.use("/api/zones", zoneRoutes);

// Root route - Welcome page
app.get("/", (req, res) => {
  res.json({
    message: "🏠 Real Estate API Server",
    status: "✅ Running",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth (POST /signup, /signin, /google, GET /verify, /users)",
      properties: "/api/properties (GET /, /:id, POST /)",
      users: "/api/users (GET /:id, PUT /:id)",
      developers: "/api/developers (GET /, /:id, POST /, PUT /:id, DELETE /:id)",
      projects: "/api/projects (GET /, /:id, POST /, PUT /:id, DELETE /:id)",
      units: "/api/units (GET /, /:id, POST /, PUT /:id, DELETE /:id)",
      zones: "/api/zones (GET /, /:id, POST /, PUT /:id, DELETE /:id)",
      health: "/api/health",
    },
    timestamp: new Date().toISOString(),
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
});

