const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const rateLimit = require("express-rate-limit");
const path = require("path");
const cookieParser = require("cookie-parser");

// Route imports
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const topicRoutes = require("./routes/topics");
const questionRoutes = require("./routes/questions");
const blogRoutes = require("./routes/blogs");
const articleRoute = require("./routes/article");
const adminRoutes = require("./routes/admin");
const progressRoutes = require("./routes/progress");
const interviewRoutes = require("./routes/interview");
const aiQuizRoutes = require("./routes/aiQuize");
const cheatsheetRoutes = require("./routes/cheetsheet");
const chatbotRoutes = require("./routes/chatbot");
const testRoutes = require("./routes/test");

require("dotenv").config();
const { connectDB } = require("./config/database");

const app = express();

// Security middleware
app.use(helmet());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:5174",
      process.env.FRONTEND_URL,
      process.env.ADMIN_URL,
    ],
    credentials: true,
  })
);

// const updateAllSubtopics = async () => {
//   try {
//     const result = await Subtopic.updateMany(
//       { magicNotes: { $exists: false } }, // Only update documents that don't have magicNotes field
//       { $set: { magicNotes: '' } }
//     );

//     console.log(`Updated ${result.modifiedCount} documents`);
//     return result;
//   } catch (error) {
//     console.error('Error updating documents:', error);
//     throw error;
//   }
// };
// updateAllSubtopics()

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());
// Compression middleware
app.use(compression());

// Logging middleware
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Make sure the database is connected before any route runs.
// On Vercel this file is the entry point, so src/server.js (which also
// connects) never runs there.
app.use(async (req, res, next) => {
  if (req.path === "/api/health") return next();
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("Database connection failed:", err.message);
    res.status(503).json({ success: false, message: "Database unavailable" });
  }
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/topics", topicRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/articles", articleRoute);
app.use("/api/admin", adminRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/cheatsheets", cheatsheetRoutes);
app.use("/api/ai-quiz", aiQuizRoutes);
app.use("/api/chatbot", chatbotRoutes); // General AI Assistant

app.use("/api/test", testRoutes);

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Handle 404 routes
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error("💥 Server Error:", err);

  // Handle specific Gemini quota error
  if (err?.status === 429 || err?.code === 429) {
    return res.status(429).json({
      success: false,
      message: "AI quota exceeded. Please wait or enable billing.",
      details: err.message || null,
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Something went wrong on the server.",
  });
});

module.exports = app;
