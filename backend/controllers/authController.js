// // import User from "../models/User.js";
// // import bcrypt from "bcryptjs";
// // import jwt from "jsonwebtoken";

// // export const signup = async (req, res) => {
// //     try {
// //         const { name, email, password, role, phoneNumber, businessName, businessPhone, businessAddress } = req.body;
// //         console.log("📝 Signup request for:", email, "role:", role);

// //         // Check if user already exists
// //         const existingUser = await User.findOne({ email });
// //         if (existingUser) {
// //             return res.status(400).json({ error: "User already exists with this email" });
// //         }

// //         const hashedPassword = await bcrypt.hash(password, 10);

// //         // Prepare user data based on role
// //         const userData = { 
// //             name, 
// //             email, 
// //             password: hashedPassword, 
// //             role,
// //             // Set vendorStatus for vendors
// //             ...(role === "vendor" && { vendorStatus: "pending" })
// //         };
        
// //         // Add role-specific fields
// //         if (role === "user") {
// //             userData.phoneNumber = phoneNumber;
// //         } else if (role === "vendor") {
// //             userData.businessName = businessName;
// //             userData.businessPhone = businessPhone;
// //             userData.businessAddress = businessAddress;
// //         }
        
// //         const user = new User(userData);
// //         await user.save();
// //         console.log("✅ User saved successfully:", user._id);
        
// //         const message = role === "vendor" 
// //             ? "Vendor registration submitted for admin approval" 
// //             : "User registered successfully";
            
// //         res.status(201).json({ message, userId: user._id });
// //     } catch (err) {
// //         console.error("❌ Signup error:", err.message);
// //         res.status(500).json({ error: err.message });
// //     }
// // };

// // export const login = async (req, res) => {
// //     try {
// //         console.log("📍 Login request received for:", req.body.email);

// //         const { email, password } = req.body;

// //         const user = await User.findOne({ email });
// //         if (!user) {
// //             console.log("❌ User not found for email:", email);
// //             return res.status(400).json({ error: "Invalid credentials" });
// //         }

// //         console.log("📍 User found:", user._id, "Role:", user.role);
        
// //         const isMatch = await bcrypt.compare(password, user.password);
// //         console.log("📍 Password match:", isMatch);

// //         if (!isMatch) {
// //             console.log("❌ Password incorrect for email:", email);
// //             return res.status(400).json({ error: "Invalid credentials" });
// //         }

// //         // Check if vendor is approved
// //         if (user.role === "vendor" && user.vendorStatus !== "approved") {
// //             console.log("❌ Vendor not approved. Status:", user.vendorStatus);
// //             return res.status(403).json({ 
// //                 error: "Vendor account pending admin approval" 
// //             });
// //         }

// //         console.log("✅ Login successful for:", email);
        
// //         // Create token with user ID
// //         const token = jwt.sign({ 
// //             id: user._id.toString(), // Ensure it's a string
// //             role: user.role 
// //         }, process.env.JWT_SECRET, { 
// //             expiresIn: "7d" // Longer expiration for better UX
// //         });
        
// //         // Return user data without password
// //         const userWithoutPassword = user.toObject();
// //         delete userWithoutPassword.password;
        
// //         res.json({ 
// //             token, 
// //             user: userWithoutPassword,
// //             message: "Login successful" 
// //         });
// //     } catch (err) {
// //         console.error("🔥 Login error:", err.message);
// //         res.status(500).json({ error: "Server error during login" });
// //     }
// // };

// // export const getMe = async (req, res) => {
// //     try {
// //         const user = await User.findById(req.user.id).select('-password');
// //         if (!user) {
// //             return res.status(404).json({ error: 'User not found' });
// //         }
// //         res.json({ user });
// //     } catch (err) {
// //         console.error("❌ GetMe error:", err.message);
// //         res.status(500).json({ error: 'Server error fetching user data' });
// //     }
// // };

// // // Admin: Get all pending vendors
// // export const getPendingVendors = async (req, res) => {
// //   try {
// //     const pendingVendors = await User.find({ 
// //       role: 'vendor', 
// //       vendorStatus: 'pending' 
// //     }).select('-password');
    
// //     res.json(pendingVendors);
// //   } catch (err) {
// //     console.error("❌ GetPendingVendors error:", err.message);
// //     res.status(500).json({ error: 'Server error fetching pending vendors' });
// //   }
// // };

// // // Admin: Approve vendor
// // export const approveVendor = async (req, res) => {
// //   try {
// //     const vendor = await User.findById(req.params.id);
    
// //     if (!vendor || vendor.role !== 'vendor') {
// //       return res.status(404).json({ error: 'Vendor not found' });
// //     }

// //     vendor.vendorStatus = 'approved';
// //     await vendor.save();
    
// //     res.json({ message: 'Vendor approved successfully', vendor });
// //   } catch (err) {
// //     console.error("❌ ApproveVendor error:", err.message);
// //     res.status(500).json({ error: 'Server error approving vendor' });
// //   }
// // };

// // // Admin: Reject vendor
// // export const rejectVendor = async (req, res) => {
// //   try {
// //     const vendor = await User.findById(req.params.id);
    
// //     if (!vendor || vendor.role !== 'vendor') {
// //       return res.status(404).json({ error: 'Vendor not found' });
// //     }

// //     vendor.vendorStatus = 'rejected';
// //     await vendor.save();
    
// //     res.json({ message: 'Vendor rejected', vendor });
// //   } catch (err) {
// //     console.error("❌ RejectVendor error:", err.message);
// //     res.status(500).json({ error: 'Server error rejecting vendor' });
// //   }
// // };

// // // Admin: Get all users
// // export const getAllUsers = async (req, res) => {
// //   try {
// //     const users = await User.find().select('-password');
// //     res.json(users);
// //   } catch (err) {
// //     console.error("❌ GetAllUsers error:", err.message);
// //     res.status(500).json({ error: 'Server error fetching users' });
// //   }
// // };

// import User from "../models/User.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import crypto from 'crypto';
// import sendEmail from '../utils/sendEmail.js';

// export const signup = async (req, res) => {
//     try {
//         const { name, email, password, role, phoneNumber, businessName, businessPhone, businessAddress } = req.body;
//         console.log("📝 Signup request for:", email, "role:", role);

//         // Check if user already exists
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ error: "User already exists with this email" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);

//         // Prepare user data based on role
//         const userData = { 
//             name, 
//             email, 
//             password: hashedPassword, 
//             role,
//             // Set vendorStatus for vendors
//             ...(role === "vendor" && { vendorStatus: "pending" })
//         };
        
//         // Add role-specific fields
//         if (role === "user") {
//             userData.phoneNumber = phoneNumber;
//         } else if (role === "vendor") {
//             userData.businessName = businessName;
//             userData.businessPhone = businessPhone;
//             userData.businessAddress = businessAddress;
//         }
        
//         const user = new User(userData);
//         await user.save();
//         console.log("✅ User saved successfully:", user._id);
        
//         const message = role === "vendor" 
//             ? "Vendor registration submitted for admin approval" 
//             : "User registered successfully";
            
//         res.status(201).json({ message, userId: user._id });
//     } catch (err) {
//         console.error("❌ Signup error:", err.message);
//         res.status(500).json({ error: err.message });
//     }
// };

// export const login = async (req, res) => {
//     try {
//         console.log("📍 Login request received for:", req.body.email);

//         const { email, password } = req.body;

//         const user = await User.findOne({ email });
//         if (!user) {
//             console.log("❌ User not found for email:", email);
//             return res.status(400).json({ error: "Invalid credentials" });
//         }

//         console.log("📍 User found:", user._id, "Role:", user.role);
        
//         const isMatch = await bcrypt.compare(password, user.password);
//         console.log("📍 Password match:", isMatch);

//         if (!isMatch) {
//             console.log("❌ Password incorrect for email:", email);
//             return res.status(400).json({ error: "Invalid credentials" });
//         }

//         // Check if vendor is approved
//         if (user.role === "vendor" && user.vendorStatus !== "approved") {
//             console.log("❌ Vendor not approved. Status:", user.vendorStatus);
//             return res.status(403).json({ 
//                 error: "Vendor account pending admin approval" 
//             });
//         }

//         console.log("✅ Login successful for:", email);
        
//         // Create token with user ID
//         const token = jwt.sign({ 
//             id: user._id.toString(), // Ensure it's a string
//             role: user.role 
//         }, process.env.JWT_SECRET, { 
//             expiresIn: "7d" // Longer expiration for better UX
//         });
        
//         // Return user data without password
//         const userWithoutPassword = user.toObject();
//         delete userWithoutPassword.password;
        
//         res.json({ 
//             token, 
//             user: userWithoutPassword,
//             message: "Login successful" 
//         });
//     } catch (err) {
//         console.error("🔥 Login error:", err.message);
//         res.status(500).json({ error: "Server error during login" });
//     }
// };

// export const getMe = async (req, res) => {
//     try {
//         const user = await User.findById(req.user.id).select('-password');
//         if (!user) {
//             return res.status(404).json({ error: 'User not found' });
//         }
//         res.json({ user });
//     } catch (err) {
//         console.error("❌ GetMe error:", err.message);
//         res.status(500).json({ error: 'Server error fetching user data' });
//     }
// };

// // Admin: Get all pending vendors
// export const getPendingVendors = async (req, res) => {
//   try {
//     const pendingVendors = await User.find({ 
//       role: 'vendor', 
//       vendorStatus: 'pending' 
//     }).select('-password');
    
//     res.json(pendingVendors);
//   } catch (err) {
//     console.error("❌ GetPendingVendors error:", err.message);
//     res.status(500).json({ error: 'Server error fetching pending vendors' });
//   }
// };

// // Admin: Approve vendor
// export const approveVendor = async (req, res) => {
//   try {
//     const vendor = await User.findById(req.params.id);
    
//     if (!vendor || vendor.role !== 'vendor') {
//       return res.status(404).json({ error: 'Vendor not found' });
//     }

//     vendor.vendorStatus = 'approved';
//     await vendor.save();
    
//     res.json({ message: 'Vendor approved successfully', vendor });
//   } catch (err) {
//     console.error("❌ ApproveVendor error:", err.message);
//     res.status(500).json({ error: 'Server error approving vendor' });
//   }
// };

// // Admin: Reject vendor
// export const rejectVendor = async (req, res) => {
//   try {
//     const vendor = await User.findById(req.params.id);
    
//     if (!vendor || vendor.role !== 'vendor') {
//       return res.status(404).json({ error: 'Vendor not found' });
//     }

//     vendor.vendorStatus = 'rejected';
//     await vendor.save();
    
//     res.json({ message: 'Vendor rejected', vendor });
//   } catch (err) {
//     console.error("❌ RejectVendor error:", err.message);
//     res.status(500).json({ error: 'Server error rejecting vendor' });
//   }
// };

// // Admin: Get all users
// export const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find().select('-password');
//     res.json(users);
//   } catch (err) {
//     console.error("❌ GetAllUsers error:", err.message);
//     res.status(500).json({ error: 'Server error fetching users' });
//   }
// };

// // @desc    Forgot Password - Initiate reset
// // @route   POST /api/auth/forgotpassword
// // @access  Public
// export const forgotPassword = async (req, res) => {
//   try {
//     console.log('🔔 Forgot password request received');
//     const { email } = req.body;

//     if (!email) {
//       return res.status(400).json({ error: 'Email is required' });
//     }

//     // 1) Get user based on POSTed email
//     const user = await User.findOne({ email });
//     if (!user) {
//       console.log('📧 Email not found in database (security response sent)');
//       // For security, don't tell the requester that the email doesn't exist.
//       return res.status(200).json({ 
//         message: 'If that email is registered, a password reset link has been sent.' 
//       });
//     }

//     console.log('👤 User found for password reset:', user._id);

//     // 2) Generate the random reset token
//     const resetToken = crypto.randomBytes(32).toString('hex');
//     console.log('🔐 Generated reset token');

//     // 3) Hash the token and save it to the user document in the DB
//     user.resetPasswordToken = crypto
//       .createHash('sha256')
//       .update(resetToken)
//       .digest('hex');

//     // Set expiry to 10 minutes from now
//     user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; 

//     await user.save({ validateBeforeSave: false });
//     console.log('💾 Reset token saved to database');

//     // 4) Send it to user's email
//     const resetURL = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
//     const message = `You requested a password reset for your CakeUp account. Click the link to reset your password: ${resetURL}\n\nThis link expires in 10 minutes.\n\nIf you didn't request this, please ignore this email.`;

//     try {
//       console.log('📤 Attempting to send email to:', user.email);
//       await sendEmail({
//         email: user.email,
//         subject: 'CakeUp - Password Reset Request',
//         message,
//       });

//       console.log('✅ Password reset email sent successfully');
//       res.status(200).json({ 
//         status: 'success', 
//         message: 'Password reset link sent to email!' 
//       });
//     } catch (err) {
//       // If sending email fails, remove the token and expiry from the DB
//       user.resetPasswordToken = undefined;
//       user.resetPasswordExpires = undefined;
//       await user.save({ validateBeforeSave: false });

//       console.error('❌ Error sending email:', err.message);
//       console.error('Full error:', err);
//       return res.status(500).json({ 
//         error: 'Email could not be sent. Please try again later.' 
//       });
//     }
//   } catch (err) {
//     console.error('🔥 Forgot Password controller error:', err.message);
//     console.error('Stack trace:', err.stack);
//     res.status(500).json({ error: 'Server error during forgot password process' });
//   }
// };

// // @desc    Reset Password
// // @route   PUT /api/auth/resetpassword/:resettoken
// // @access  Public
// export const resetPassword = async (req, res) => {
//   try {
//     console.log('🔄 Reset password request received');
//     const { password, confirmPassword } = req.body;
    
//     // Validate passwords match
//     if (password !== confirmPassword) {
//       return res.status(400).json({ 
//         error: 'Passwords do not match' 
//       });
//     }
    
//     // Validate password length
//     if (password.length < 6) {
//       return res.status(400).json({ 
//         error: 'Password must be at least 6 characters' 
//       });
//     }

//     // 1) Get user based on the token
//     const hashedToken = crypto
//       .createHash('sha256')
//       .update(req.params.resettoken)
//       .digest('hex');

//     const user = await User.findOne({
//       resetPasswordToken: hashedToken,
//       resetPasswordExpires: { $gt: Date.now() }, // Check if token is still valid
//     });

//     // 2) If token is invalid or expired
//     if (!user) {
//       console.log('❌ Invalid or expired reset token');
//       return res.status(400).json({ 
//         error: 'Password reset token is invalid or has expired. Please request a new one.' 
//       });
//     }

//     console.log('✅ Valid reset token for user:', user._id);

//     // 3) Update user's password and clear the reset token fields
//     const hashedPassword = await bcrypt.hash(password, 10);
    
//     user.password = hashedPassword;
//     user.resetPasswordToken = undefined;
//     user.resetPasswordExpires = undefined;
    
//     await user.save(); // Save with validators
//     console.log('✅ Password updated successfully');

//     // 4) Log the user in automatically by sending a new JWT
//     const token = jwt.sign(
//       { id: user._id.toString(), role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: '7d' }
//     );

//     // Return user data without password
//     const userWithoutPassword = user.toObject();
//     delete userWithoutPassword.password;

//     res.status(200).json({
//       status: 'success',
//       message: 'Password reset successfully!',
//       token,
//       user: userWithoutPassword,
//     });

//   } catch (err) {
//     console.error('🔥 Reset Password error:', err.message);
//     console.error('Stack trace:', err.stack);
//     res.status(500).json({ error: 'Server error during password reset' });
//   }
// };



// backend/controllers/authController.js
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from 'crypto';
import sendEmail from '../utils/sendEmail.js';

export const signup = async (req, res) => {
    try {
        const { name, email, password, role, phoneNumber, businessName, businessPhone, businessAddress } = req.body;
        console.log("📝 Signup request for:", email, "role:", role);

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "User already exists with this email" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Prepare user data based on role
        const userData = { 
            name, 
            email, 
            password: hashedPassword, 
            role,
            // Set vendorStatus for vendors
            ...(role === "vendor" && { vendorStatus: "pending" })
        };
        
        // Add role-specific fields
        if (role === "user") {
            userData.phoneNumber = phoneNumber;
        } else if (role === "vendor") {
            userData.businessName = businessName;
            userData.businessPhone = businessPhone;
            userData.businessAddress = businessAddress;
        }
        
        const user = new User(userData);
        await user.save();
        console.log("✅ User saved successfully:", user._id);
        
        const message = role === "vendor" 
            ? "Vendor registration submitted for admin approval" 
            : "User registered successfully";
            
        res.status(201).json({ message, userId: user._id });
    } catch (err) {
        console.error("❌ Signup error:", err.message);
        res.status(500).json({ error: err.message });
    }
};

export const login = async (req, res) => {
    try {
        console.log("📍 Login request received for:", req.body.email);

        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            console.log("❌ User not found for email:", email);
            return res.status(400).json({ error: "Invalid credentials" });
        }

        console.log("📍 User found:", user._id, "Role:", user.role);
        
        const isMatch = await bcrypt.compare(password, user.password);
        console.log("📍 Password match:", isMatch);

        if (!isMatch) {
            console.log("❌ Password incorrect for email:", email);
            return res.status(400).json({ error: "Invalid credentials" });
        }

        // Check if vendor is approved
        if (user.role === "vendor" && user.vendorStatus !== "approved") {
            console.log("❌ Vendor not approved. Status:", user.vendorStatus);
            return res.status(403).json({ 
                error: "Vendor account pending admin approval" 
            });
        }

        console.log("✅ Login successful for:", email);
        
        // Create token with user ID
        const token = jwt.sign({ 
            id: user._id.toString(), // Ensure it's a string
            role: user.role 
        }, process.env.JWT_SECRET, { 
            expiresIn: "7d" // Longer expiration for better UX
        });
        
        // Return user data without password
        const userWithoutPassword = user.toObject();
        delete userWithoutPassword.password;
        
        res.json({ 
            token, 
            user: userWithoutPassword,
            message: "Login successful" 
        });
    } catch (err) {
        console.error("🔥 Login error:", err.message);
        res.status(500).json({ error: "Server error during login" });
    }
};

export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ user });
    } catch (err) {
        console.error("❌ GetMe error:", err.message);
        res.status(500).json({ error: 'Server error fetching user data' });
    }
};

// Admin: Get all pending vendors
export const getPendingVendors = async (req, res) => {
  try {
    const pendingVendors = await User.find({ 
      role: 'vendor', 
      vendorStatus: 'pending' 
    }).select('-password');
    
    res.json(pendingVendors);
  } catch (err) {
    console.error("❌ GetPendingVendors error:", err.message);
    res.status(500).json({ error: 'Server error fetching pending vendors' });
  }
};

// Admin: Approve vendor
export const approveVendor = async (req, res) => {
  try {
    const vendor = await User.findById(req.params.id);
    
    if (!vendor || vendor.role !== 'vendor') {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    vendor.vendorStatus = 'approved';
    await vendor.save();
    
    res.json({ message: 'Vendor approved successfully', vendor });
  } catch (err) {
    console.error("❌ ApproveVendor error:", err.message);
    res.status(500).json({ error: 'Server error approving vendor' });
  }
};

// Admin: Reject vendor
export const rejectVendor = async (req, res) => {
  try {
    const vendor = await User.findById(req.params.id);
    
    if (!vendor || vendor.role !== 'vendor') {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    vendor.vendorStatus = 'rejected';
    await vendor.save();
    
    res.json({ message: 'Vendor rejected', vendor });
  } catch (err) {
    console.error("❌ RejectVendor error:", err.message);
    res.status(500).json({ error: 'Server error rejecting vendor' });
  }
};

// Admin: Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error("❌ GetAllUsers error:", err.message);
    res.status(500).json({ error: 'Server error fetching users' });
  }
};

// Forgot Password - Initiate reset
export const forgotPassword = async (req, res) => {
  try {
    console.log('🔔 Forgot password request received');
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    // 1) Get user based on POSTed email
    const user = await User.findOne({ email });
    if (!user) {
      console.log('📧 Email not found in database (security response sent)');
      // For security, don't tell the requester that the email doesn't exist.
      return res.status(200).json({ 
        message: 'If that email is registered, a password reset link has been sent.' 
      });
    }

    console.log('👤 User found for password reset:', user._id);

    // 2) Generate the random reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    console.log('🔐 Generated reset token');

    // 3) Hash the token and save it to the user document in the DB
    user.resetPasswordToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');

    // Set expiry to 10 minutes from now
    user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; 

    await user.save({ validateBeforeSave: false });
    console.log('💾 Reset token saved to database');

    // 4) Send it to user's email
    const resetURL = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    const message = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #e91e63;">CakeUp Password Reset</h2>
        <p>You requested a password reset for your CakeUp account.</p>
        <p>Click the button below to reset your password:</p>
        <div style="text-align: center; margin: 25px 0;">
          <a href="${resetURL}" style="background-color: #e91e63; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">
            Reset Password
          </a>
        </div>
        <p>This link expires in 10 minutes.</p>
        <p>If you didn't request this, please ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="color: #888; font-size: 12px;">
          If the button doesn't work, copy and paste this URL into your browser:<br>
          ${resetURL}
        </p>
      </div>
    `;

    try {
      console.log('📤 Attempting to send email to:', user.email);
      await sendEmail({
        email: user.email,
        subject: 'CakeUp - Password Reset Request',
        html: message,
      });

      console.log('✅ Password reset email sent successfully');
      res.status(200).json({ 
        status: 'success', 
        message: 'Password reset link sent to email!' 
      });
    } catch (err) {
      // If sending email fails, remove the token and expiry from the DB
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save({ validateBeforeSave: false });

      console.error('❌ Error sending email:', err.message);
      console.error('Full error:', err);
      return res.status(500).json({ 
        error: 'Email could not be sent. Please try again later.' 
      });
    }
  } catch (err) {
    console.error('🔥 Forgot Password controller error:', err.message);
    console.error('Stack trace:', err.stack);
    res.status(500).json({ error: 'Server error during forgot password process' });
  }
};

// Reset Password
export const resetPassword = async (req, res) => {
  try {
    console.log('🔄 Reset password request received');
    const { password, confirmPassword } = req.body;
    
    // Validate passwords match
    if (password !== confirmPassword) {
      return res.status(400).json({ 
        error: 'Passwords do not match' 
      });
    }
    
    // Validate password length
    if (password.length < 6) {
      return res.status(400).json({ 
        error: 'Password must be at least 6 characters' 
      });
    }

    // 1) Get user based on the token
    const hashedToken = crypto
      .createHash('sha256')
      .update(req.params.resettoken)
      .digest('hex');

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }, // Check if token is still valid
    });

    // 2) If token is invalid or expired
    if (!user) {
      console.log('❌ Invalid or expired reset token');
      return res.status(400).json({ 
        error: 'Password reset token is invalid or has expired. Please request a new one.' 
      });
    }

    console.log('✅ Valid reset token for user:', user._id);

    // 3) Update user's password and clear the reset token fields
    const hashedPassword = await bcrypt.hash(password, 10);
    
    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    
    await user.save(); // Save with validators
    console.log('✅ Password updated successfully');

    // 4) Log the user in automatically by sending a new JWT
    const token = jwt.sign(
      { id: user._id.toString(), role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return user data without password
    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;

    res.status(200).json({
      status: 'success',
      message: 'Password reset successfully!',
      token,
      user: userWithoutPassword,
    });

  } catch (err) {
    console.error('🔥 Reset Password error:', err.message);
    console.error('Stack trace:', err.stack);
    res.status(500).json({ error: 'Server error during password reset' });
  }
};

// Verify token endpoint
export const verifyToken = async (req, res) => {
  try {
    // If we reach here, the token is valid (protected route already verified it)
    const user = await User.findById(req.user.id).select('-password');
    
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        vendorStatus: user.vendorStatus
      }
    });
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(500).json({ 
      error: 'Server error during token verification',
      code: 'VERIFICATION_SERVER_ERROR'
    });
  }
};