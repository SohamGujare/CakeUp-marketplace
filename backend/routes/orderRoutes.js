// backend/routes/orderRoutes.js
import express from 'express';
import {
  createOrder,
  getUserOrders,
  getVendorOrders,
  updateOrderStatus,
  getOrderById
} from '../controllers/orderController.js';
import { protect, vendor } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createOrder);

router.route('/my-orders')
  .get(protect, getUserOrders);

router.route('/vendor-orders')
  .get(protect, vendor, getVendorOrders);

router.route('/:id')
  .get(protect, getOrderById);

router.route('/:id/status')
  .put(protect, vendor, updateOrderStatus);

export default router;