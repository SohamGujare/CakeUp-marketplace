// // // import express from "express";
// // // import { signup, login, getMe } from "../controllers/authController.js";
// // // import { protect } from "../middleware/authMiddleware.js";
// // // import bcrypt from "bcryptjs";
// // // import User from "../models/User.js";

// // // const router = express.Router();

// // // // POST /api/auth/signup - User registration
// // // router.post("/signup", signup);

// // // // POST /api/auth/login - User login
// // // router.post("/login", login);

// // // // GET /api/auth/me - Get current user
// // // router.get("/me", protect, getMe);

// // // // TEMPORARY: Create admin user (REMOVE AFTER USE)
// // // router.post("/create-admin", async (req, res) => {
// // //   try {
// // //     const hashedPassword = await bcrypt.hash("admin123", 10);
    
// // //     const adminUser = new User({
// // //       name: "System Administrator",
// // //       email: "admin@cakebot.com",
// // //       password: hashedPassword,
// // //       role: "admin",
// // //       phoneNumber: "1000000000"
// // //     });
    
// // //     await adminUser.save();
    
// // //     res.json({ 
// // //       message: "Admin user created successfully!",
// // //       credentials: {
// // //         email: "admin@cakebot.com",
// // //         password: "admin123"
// // //       }
// // //     });
// // //   } catch (err) {
// // //     // If admin already exists, you might get a duplicate error
// // //     if (err.code === 11000) {
// // //       return res.status(400).json({ 
// // //         error: "Admin user already exists. Please delete the existing one first." 
// // //       });
// // //     }
// // //     res.status(500).json({ error: err.message });
// // //   }
// // // });

// // // export default router;

// // // backend/routes/authRoutes.js
// // import express from "express";
// // import { 
// //   signup, 
// //   login, 
// //   getMe, 
// //   forgotPassword, // Import the new function
// //   resetPassword   // Import the new function
// // } from "../controllers/authController.js";
// // import { protect } from "../middleware/authMiddleware.js";
// // import bcrypt from "bcryptjs";
// // import User from "../models/User.js";

// // const router = express.Router();

// // // POST /api/auth/signup - User registration
// // router.post("/signup", signup);

// // // POST /api/auth/login - User login
// // router.post("/login", login);

// // // GET /api/auth/me - Get current user
// // router.get("/me", protect, getMe);

// // // POST /api/auth/forgotpassword - Forgot password request
// // router.post("/forgotpassword", forgotPassword);

// // // PUT /api/auth/resetpassword/:resettoken - Reset password with token
// // router.put("/resetpassword/:resettoken", resetPassword);

// // // TEMPORARY: Create admin user (REMOVE AFTER USE)
// // router.post("/create-admin", async (req, res) => {
// //   try {
// //     const hashedPassword = await bcrypt.hash("admin123", 10);
    
// //     const adminUser = new User({
// //       name: "System Administrator",
// //       email: "admin@cakebot.com",
// //       password: hashedPassword,
// //       role: "admin",
// //       phoneNumber: "1000000000"
// //     });
    
// //     await adminUser.save();
    
// //     res.json({ 
// //       message: "Admin user created successfully!",
// //       credentials: {
// //         email: "admin@cakebot.com",
// //         password: "admin123"
// //       }
// //     });
// //   } catch (err) {
// //     // If admin already exists, you might get a duplicate error
// //     if (err.code === 11000) {
// //       return res.status(400).json({ 
// //         error: "Admin user already exists. Please delete the existing one first." 
// //       });
// //     }
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // export default router;

// import express from "express";
// import { 
//   signup, 
//   login, 
//   getMe, 
//   forgotPassword,
//   resetPassword
// } from "../controllers/authController.js";
// import { protect } from "../middleware/authMiddleware.js";
// import bcrypt from "bcryptjs";
// import User from "../models/User.js";

// const router = express.Router();

// // POST /api/auth/signup - User registration
// router.post("/signup", signup);

// // POST /api/auth/login - User login
// router.post("/login", login);

// // GET /api/auth/me - Get current user
// router.get("/me", protect, getMe);

// // POST /api/auth/forgotpassword - Forgot password request
// router.post("/forgotpassword", forgotPassword);

// // PUT /api/auth/resetpassword/:resettoken - Reset password with token
// router.put("/resetpassword/:resettoken", resetPassword);

// // TEMPORARY: Create admin user (REMOVE AFTER USE)
// router.post("/create-admin", async (req, res) => {
//   try {
//     // Check if admin already exists
//     const existingAdmin = await User.findOne({ 
//       email: "admin@cakebot.com",
//       role: "admin"
//     });
    
//     if (existingAdmin) {
//       return res.status(400).json({ 
//         error: "Admin user already exists. Please delete the existing one first." 
//       });
//     }

//     const hashedPassword = await bcrypt.hash("admin123", 10);
    
//     const adminUser = new User({
//       name: "System Administrator",
//       email: "admin@cakebot.com",
//       password: hashedPassword,
//       role: "admin",
//       phoneNumber: "1000000000"
//     });
    
//     await adminUser.save();
    
//     res.json({ 
//       message: "Admin user created successfully!",
//       credentials: {
//         email: "admin@cakebot.com",
//         password: "admin123"
//       }
//     });
//   } catch (err) {
//     // Handle duplicate key errors specifically :cite[4]:cite[9]
//     if (err.code === 11000) {
//       return res.status(400).json({ 
//         error: "Admin user already exists. Please delete the existing one first." 
//       });
//     }
    
//     console.error("❌ Admin creation error:", err.message);
//     res.status(500).json({ error: "Server error during admin creation" });
//   }
// });

// export default router;


import express from "express";
import { 
  signup, 
  login, 
  getMe, 
  forgotPassword,
  resetPassword,
  verifyToken,
  getPendingVendors,
  approveVendor,
  rejectVendor,
  getAllUsers
} from "../controllers/authController.js";
import { protect, admin, vendor } from "../middleware/authMiddleware.js";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const router = express.Router();

// POST /api/auth/signup - User registration
router.post("/signup", signup);

// POST /api/auth/login - User login
router.post("/login", login);

// GET /api/auth/me - Get current user
router.get("/me", protect, getMe);

// POST /api/auth/forgotpassword - Forgot password request
router.post("/forgotpassword", forgotPassword);

// PUT /api/auth/resetpassword/:resettoken - Reset password with token
router.put("/resetpassword/:resettoken", resetPassword);

// GET /api/auth/verify - Verify token validity
router.get("/verify", protect, verifyToken);

// ADMIN ROUTES
// GET /api/auth/admin/pending-vendors - Get all pending vendors (Admin only)
router.get("/admin/pending-vendors", protect, admin, getPendingVendors);

// PUT /api/auth/admin/approve-vendor/:id - Approve a vendor (Admin only)
router.put("/admin/approve-vendor/:id", protect, admin, approveVendor);

// PUT /api/auth/admin/reject-vendor/:id - Reject a vendor (Admin only)
router.put("/admin/reject-vendor/:id", protect, admin, rejectVendor);

// GET /api/auth/admin/users - Get all users (Admin only)
router.get("/admin/users", protect, admin, getAllUsers);

// TEMPORARY: Create admin user (REMOVE AFTER USE IN PRODUCTION)
router.post("/create-admin", async (req, res) => {
  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ 
      email: "admin@cakebot.com",
      role: "admin"
    });
    
    if (existingAdmin) {
      return res.status(400).json({ 
        error: "Admin user already exists. Please delete the existing one first." 
      });
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);
    
    const adminUser = new User({
      name: "System Administrator",
      email: "admin@cakebot.com",
      password: hashedPassword,
      role: "admin",
      phoneNumber: "1000000000"
    });
    
    await adminUser.save();
    
    res.json({ 
      message: "Admin user created successfully!",
      credentials: {
        email: "admin@cakebot.com",
        password: "admin123"
      },
      warning: "REMOVE THIS ROUTE IN PRODUCTION"
    });
  } catch (err) {
    // Handle duplicate key errors
    if (err.code === 11000) {
      return res.status(400).json({ 
        error: "Admin user already exists. Please delete the existing one first." 
      });
    }
    
    console.error("❌ Admin creation error:", err.message);
    res.status(500).json({ error: "Server error during admin creation" });
  }
});

export default router;