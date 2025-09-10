import Cake from "../models/Cake.js";
import Order from "../models/Order.js";
import multer from "multer";
import path from "path";

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'cake-' + uniqueSuffix + path.extname(file.originalname));
  }
});

export const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Get all cakes (with optional filtering)
export const getCakes = async (req, res) => {
  try {
    const { flavor, minPrice, maxPrice, inStock, vendorId } = req.query;
    let filter = {};

    // Apply filters if provided - REMOVED 'category' since it's not in Cake model
    if (flavor) filter.flavor = flavor;
    if (inStock !== undefined) filter.inStock = inStock === 'true';
    if (vendorId) filter.vendorId = vendorId;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const cakes = await Cake.find(filter).populate('vendorId', 'name businessName');
    res.json(cakes);
  } catch (err) {
    console.error("Error in getCakes:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get single cake by ID
export const getCakeById = async (req, res) => {
  try {
    const cake = await Cake.findById(req.params.id).populate('vendorId', 'name businessName');
    if (!cake) {
      return res.status(404).json({ error: "Cake not found" });
    }
    res.json(cake);
  } catch (err) {
    console.error("Error in getCakeById:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get all cakes for the logged-in vendor - FIXED
export const getMyCakes = async (req, res) => {
  try {
    if (req.user.role !== 'vendor' && req.user.role !== 'admin') {
      return res.status(403).json({ error: "Only vendors can access this endpoint" });
    }

    const cakes = await Cake.find({ vendorId: req.user.id })
      .sort({ createdAt: -1 });

    res.json(cakes);
  } catch (err) {
    console.error("Error in getMyCakes:", err);
    res.status(500).json({ error: err.message });
  }
};

// Create new cake (vendor only) - UPDATED to match Cake model
export const createCake = async (req, res) => {
  try {
    if (req.user.role !== 'vendor' && req.user.role !== 'admin') {
      return res.status(403).json({ error: "Only vendors can create cakes" });
    }

    // Handle file upload
    let imagePath = '';
    if (req.file) {
      imagePath = req.file.filename;
    }

    // ONLY include fields that exist in the Cake model
    const cakeData = {
      name: req.body.name,
      description: req.body.description,
      price: Number(req.body.price),
      flavor: req.body.flavor || 'vanilla',
      size: req.body.size || 'medium',
      inStock: req.body.inStock !== 'false', // Default to true
      vendorId: req.user.id,
      image: imagePath
    };

    const cake = new Cake(cakeData);
    await cake.save();
    
    res.status(201).json(cake);
  } catch (err) {
    console.error("Error in createCake:", err);
    res.status(500).json({ error: err.message });
  }
};

// Update cake (vendor can update their own cakes only) - UPDATED to match Cake model
export const updateCake = async (req, res) => {
  try {
    const cake = await Cake.findById(req.params.id);
    
    if (!cake) {
      return res.status(404).json({ error: "Cake not found" });
    }

    // Check if user owns this cake or is admin
    if (cake.vendorId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: "Not authorized to update this cake" });
    }

    // Handle file upload
    let updateData = { ...req.body };
    if (req.file) {
      updateData.image = req.file.filename;
    }

    // Convert string data to proper types - ONLY for fields that exist in Cake model
    if (updateData.inStock !== undefined) {
      updateData.inStock = updateData.inStock !== 'false';
    }
    if (updateData.price) {
      updateData.price = Number(updateData.price);
    }

    const updatedCake = await Cake.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json(updatedCake);
  } catch (err) {
    console.error("Error in updateCake:", err);
    res.status(500).json({ error: err.message });
  }
};

// Delete cake (vendor can delete their own cakes only)
export const deleteCake = async (req, res) => {
  try {
    const cake = await Cake.findById(req.params.id);
    
    if (!cake) {
      return res.status(404).json({ error: "Cake not found" });
    }

    // Check if user owns this cake or is admin
    if (cake.vendorId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: "Not authorized to delete this cake" });
    }

    await Cake.findByIdAndDelete(req.params.id);
    res.json({ message: "Cake deleted successfully" });
  } catch (err) {
    console.error("Error in deleteCake:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get cakes by vendor ID
export const getVendorCakes = async (req, res) => {
  try {
    const cakes = await Cake.find({ vendorId: req.params.vendorId })
      .populate('vendorId', 'name businessName');
    res.json(cakes);
  } catch (err) {
    console.error("Error in getVendorCakes:", err);
    res.status(500).json({ error: err.message });
  }
};

// Create order
export const createOrder = async (req, res) => {
  try {
    const { orderItems, totalPrice, deliveryAddress, paymentMethod } = req.body;
    
    const order = new Order({
      user: req.user.id,
      orderItems,
      totalPrice,
      deliveryAddress,
      paymentMethod
    });

    await order.save();
    await order.populate('user', 'name email');
    await order.populate('orderItems.product');
    
    res.status(201).json(order);
  } catch (err) {
    console.error("Error in createOrder:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get user orders
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('user', 'name email')
      .populate('orderItems.product');
    res.json(orders);
  } catch (err) {
    console.error("Error in getUserOrders:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get vendor orders
export const getVendorOrders = async (req, res) => {
  try {
    if (req.user.role !== 'vendor' && req.user.role !== 'admin') {
      return res.status(403).json({ error: "Only vendors can access this endpoint" });
    }

    // Get all cakes by this vendor
    const vendorCakes = await Cake.find({ vendorId: req.user.id });
    const cakeIds = vendorCakes.map(cake => cake._id);

    // Find orders that contain vendor's cakes
    const orders = await Order.find({
      'orderItems.product': { $in: cakeIds }
    })
    .populate('user', 'name email')
    .populate('orderItems.product');

    res.json(orders);
  } catch (err) {
    console.error("Error in getVendorOrders:", err);
    res.status(500).json({ error: err.message });
  }
};