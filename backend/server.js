const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");
const connectDB = require("./config/db");
const complaintRoutes = require("./routes/complaint.routes");
const dashboardRoutes = require("./routes/dashboard.routes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_DIST = path.join(__dirname, "../frontend/dist");
const FRONTEND_INDEX = path.join(FRONTEND_DIST, "index.html");
const hasFrontendBuild = fs.existsSync(FRONTEND_INDEX);

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ message: "Campus Facility Complaint Management API is running" });
});

app.use("/api/complaints", complaintRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ message: "API endpoint not found" });
});

if (hasFrontendBuild) {
  app.use(express.static(FRONTEND_DIST));

  // SPA fallback for React Router routes (Express 5-safe)
  app.use((req, res, next) => {
    if (req.method === "GET" && req.accepts("html")) {
      return res.sendFile(FRONTEND_INDEX);
    }
    return next();
  });
} else {
  app.get("/", (req, res) => {
    res.json({ message: "Campus Facility Complaint Management API is running" });
  });
}

app.use((err, req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON payload" });
  }
  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
