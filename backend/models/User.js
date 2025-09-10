// backend/models/User.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
    role: {
      type: String,
      enum: ["user", "vendor", "admin"],
      default: "user",
    },
    // Vendor-specific fields (only required for vendors)
    businessName: {
      type: String,
      required: function() { return this.role === "vendor"; }
    },
    businessPhone: {
      type: String,
      required: function() { return this.role === "vendor"; }
    },
    businessAddress: {
      type: String,
      required: function() { return this.role === "vendor"; }
    },
    // Vendor approval status
    vendorStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: function() {
        return this.role === "vendor" ? "pending" : undefined;
      }
    },
    // Regular user field (phone number)
    phoneNumber: {
      type: String,
      required: function() { return this.role === "user"; }
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
  },
  { timestamps: true }
);

// REMOVED the pre-save hook to prevent double hashing
// Password is already hashed in the authController

// method to compare password on login
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;