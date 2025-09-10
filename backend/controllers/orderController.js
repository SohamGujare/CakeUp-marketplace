// backend/controllers/orderController.js
import Order from '../models/Order.js';
import Cake from '../models/Cake.js'; // Changed from Product to Cake

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req, res) => {
  try {
    console.log('Received order creation request');
    console.log('User ID:', req.user.id);
    
    const { orderItems, shippingInfo, paymentMethod, itemsPrice, shippingPrice, totalPrice } = req.body;
    
    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ error: 'No order items' });
    }
    
    // Validate required fields
    if (!shippingInfo || !shippingInfo.fullName || !shippingInfo.address) {
      return res.status(400).json({ error: 'Missing required shipping information' });
    }
    
    // Get vendor ID from the first cake
    const firstCake = await Cake.findById(orderItems[0].cake);
    if (!firstCake) {
      return res.status(404).json({ error: 'Cake not found' });
    }
    
    // Add name and image to each order item
    const itemsWithDetails = await Promise.all(
      orderItems.map(async (item) => {
        const cake = await Cake.findById(item.cake);
        if (!cake) {
          throw new Error(`Cake ${item.cake} not found`);
        }
        return {
          cake: item.cake,
          name: cake.name,
          image: cake.image,
          quantity: item.quantity,
          price: cake.price, // Using regular price since there's no discountedPrice in Cake model
        };
      })
    );
    
    const order = new Order({
      user: req.user.id,
      vendor: firstCake.vendorId, // Using vendorId from Cake model
      orderItems: itemsWithDetails,
      shippingInfo,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      totalPrice,
    });
    
    // Update cake quantities if you have a quantity field
    // If not, you might want to add it to your Cake model
    for (const item of orderItems) {
      // This assumes your Cake model has a quantity field
      // If not, you can remove this section
      await Cake.findByIdAndUpdate(
        item.cake,
        { $inc: { quantity: -item.quantity } }
      );
    }
    
    const savedOrder = await order.save();
    console.log('Order created successfully:', savedOrder._id);
    
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
};

// @desc    Get user orders
// @route   GET /api/orders/my-orders
// @access  Private
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('vendor', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    console.error('Error fetching user orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// @desc    Get vendor orders
// @route   GET /api/orders/vendor-orders
// @access  Private (Vendor only)
export const getVendorOrders = async (req, res) => {
  try {
    const orders = await Order.find({ vendor: req.user.id })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    console.error('Error fetching vendor orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private (Vendor only)
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    order.status = status;
    
    if (status === 'delivered') {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
    }
    
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('vendor', 'name email');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    // Check if the user is authorized to view this order
    if (order.user._id.toString() !== req.user.id && order.vendor._id.toString() !== req.user.id) {
      return res.status(401).json({ error: 'Not authorized to view this order' });
    }
    
    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};