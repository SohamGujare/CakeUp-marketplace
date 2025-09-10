
// backend/routes/cakeRoutes.js
import express from "express";
import {
  getCakes,
  getCakeById,
  getMyCakes,
  createCake,
  updateCake,
  deleteCake,
  getVendorCakes,
  createOrder,
  getUserOrders,
  getVendorOrders,
  upload
} from "../controllers/cakeController.js";
import { protect, vendor, admin, vendorOrAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getCakes);

// ⚠️ CRITICAL: Specific routes must come before parameterized routes
// Protected routes - Use vendorOrAdmin to allow both approved vendors AND admins
router.get("/vendor/my-cakes", protect, vendorOrAdmin, getMyCakes);
router.get("/vendor/orders/my-orders", protect, vendorOrAdmin, getVendorOrders);

// Public vendor route - must come AFTER specific routes
router.get("/vendor/:vendorId", getVendorCakes);

// Other public routes
router.get("/:id", getCakeById); // Keep this last

// Protected cake management routes
router.post("/", protect, vendorOrAdmin, upload.single('image'), createCake);
router.put("/:id", protect, vendorOrAdmin, upload.single('image'), updateCake);
router.delete("/:id", protect, vendorOrAdmin, deleteCake);

// Order routes
router.post("/orders", protect, createOrder);
router.get("/orders/my-orders", protect, getUserOrders);

export default router;