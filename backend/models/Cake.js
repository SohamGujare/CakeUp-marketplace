// import mongoose from "mongoose";

// const cakeSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: [true, "Cake name is required"],
//       trim: true,
//     },
//     description: {
//       type: String,
//       required: [true, "Cake description is required"],
//     },
//     price: {
//       type: Number,
//       required: [true, "Cake price is required"],
//       min: 0,
//     },
//     image: {
//       type: String,
//       default: "https://via.placeholder.com/150", // fallback image
//     },
//     flavor: {
//       type: String,
//       default: "vanilla",
//     },
//     size: {
//       type: String,
//       enum: ["small", "medium", "large", "custom"],
//       default: "medium",
//     },
//     inStock: {
//       type: Boolean,
//       default: true,
//     },
//     vendorId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true, // makes sure every cake is tied to a vendor
//     },
//   },
//   { timestamps: true } // adds createdAt & updatedAt
// );

// export default mongoose.model("Cake", cakeSchema);


import mongoose from "mongoose";

const cakeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Cake name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Cake description is required"],
    },
    price: {
      type: Number,
      required: [true, "Cake price is required"],
      min: 0,
    },
    quantity: {
      type: Number,
      default: 10, // Default quantity to prevent breaking existing functionality
      min: 0,
    },
    image: {
      type: String,
      default: "https://via.placeholder.com/150", // fallback image
    },
    flavor: {
      type: String,
      default: "vanilla",
    },
    size: {
      type: String,
      enum: ["small", "medium", "large", "custom"],
      default: "medium",
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // makes sure every cake is tied to a vendor
    },
  },
  { timestamps: true } // adds createdAt & updatedAt
);

export default mongoose.model("Cake", cakeSchema);