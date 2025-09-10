// backend/routes/adminRoutes.js
import express from "express";
import { 
  getPendingVendors, 
  approveVendor, 
  rejectVendor, 
  getAllUsers 
} from "../controllers/authController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes protected and admin-only
router.get("/vendors/pending", protect, admin, getPendingVendors);
router.put("/vendors/approve/:id", protect, admin, approveVendor);
router.put("/vendors/reject/:id", protect, admin, rejectVendor);
router.get("/users", protect, admin, getAllUsers);

export default router;