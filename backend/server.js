// import multer from "multer";
// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cors from "cors";
// import path from "path";
// import { fileURLToPath } from "url";
// import authRoutes from "./routes/authRoutes.js";
// import cakeRoutes from "./routes/cakeRoutes.js";
// import adminRoutes from "./routes/adminRoutes.js";
// import connectDB from "./config/db.js";

// dotenv.config();

// // Connect to database
// connectDB();

// const app = express();

// // Get directory name for ES modules
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // CORS configuration
// app.use(cors({
//   origin: "http://localhost:5173", 
//   credentials: true
// }));


// // // CORS configuration
// // app.use(cors({
// //   origin: process.env.FRONTEND_URL || "http://localhost:5173", 
// //   credentials: true
// // }));

// app.use(express.json({ limit: "10mb" })); // Increase limit for image uploads
// app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// // Serve uploaded files statically
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/cakes", cakeRoutes);
// app.use("/api/admin", adminRoutes); // Added admin routes

// // Health check endpoint
// app.get("/api/health", (req, res) => {
//   res.json({ message: "Server is running successfully!" });
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error(err.stack);
  
//   // Handle multer file size errors
//   if (err instanceof multer.MulterError) {
//     if (err.code === 'LIMIT_FILE_SIZE') {
//       return res.status(400).json({ error: "File too large. Maximum size is 5MB." });
//     }
//   }
  
//   res.status(500).json({ error: "Something went wrong!" });
// });

// // 404 handler
// app.use("*", (req, res) => {
//   res.status(404).json({ error: "API endpoint not found" });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


import multer from "multer";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import cakeRoutes from "./routes/cakeRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import connectDB from "./config/db.js";

dotenv.config();

// Connect to database
connectDB();

const app = express();

// Get directory name for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CORS configuration - more flexible for development
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173", 
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"]
}));

// Handle preflight requests
app.options("*", cors());

// Middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/cakes", cakeRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/orders", orderRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ 
    message: "Server is running successfully!",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({ 
    message: "CakeUp API Server",
    version: "1.0.0",
    documentation: `${process.env.FRONTEND_URL || "http://localhost:5173"}/api-docs`
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error Stack:", err.stack);
  
  // Handle multer errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ 
        error: "File too large. Maximum size is 5MB." 
      });
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({ 
        error: "Unexpected file field." 
      });
    }
  }
  
  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ 
      error: "Invalid token",
      code: "INVALID_TOKEN"
    });
  }
  
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ 
      error: "Token expired",
      code: "TOKEN_EXPIRED"
    });
  }
  
  // Handle mongoose validation errors
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ 
      error: "Validation Error",
      details: errors 
    });
  }
  
  // Handle mongoose duplicate key errors
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({ 
      error: `Duplicate field value: ${field}`,
      code: "DUPLICATE_ENTRY"
    });
  }
  
  // Default error
  res.status(err.status || 500).json({ 
    error: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 handler for API routes
app.use("/api/*", (req, res) => {
  res.status(404).json({ 
    error: "API endpoint not found",
    path: req.originalUrl 
  });
});

// 404 handler for all other routes
app.use("*", (req, res) => {
  res.status(404).json({ 
    error: "Route not found",
    path: req.originalUrl 
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API Health: http://localhost:${PORT}/api/health`);
  console.log(`📁 Uploads directory: ${path.join(__dirname, 'uploads')}`);
});