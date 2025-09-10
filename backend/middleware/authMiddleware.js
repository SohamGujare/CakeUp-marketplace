// // backend/middleware/authMiddleware.js
// import jwt from "jsonwebtoken";
// import User from "../models/User.js";

// // ✅ Protect middleware (checks token + sets req.user)
// export const protect = async (req, res, next) => {
//   try {
//     let token;

//     if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
//       token = req.headers.authorization.split(" ")[1];
//     }

//     if (!token) {
//       return res.status(401).json({ error: "Not authorized, no token" });
//     }

//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = await User.findById(decoded.id).select("-password");

//       if (!req.user) {
//         return res.status(401).json({ error: "User not found" });
//       }

//       next();
//     } catch (error) {
//       console.error("Token verification error:", error);
//       return res.status(401).json({ error: "Not authorized, token failed" });
//     }
//   } catch (err) {
//     console.error("Protect middleware error:", err);
//     res.status(500).json({ error: "Server error in authentication" });
//   }
// };

// // ✅ Admin middleware
// export const admin = (req, res, next) => {
//   if (req.user && req.user.role === "admin") {
//     next();
//   } else {
//     res.status(403).json({ error: "Not authorized as admin" });
//   }
// };

// // ✅ Vendor middleware (requires approval) OR Admin middleware
// export const vendor = (req, res, next) => {
//   if (req.user) {
//     if (req.user.role === "admin" || 
//         (req.user.role === "vendor" && req.user.vendorStatus === "approved")) {
//       next();
//       return;
//     }
//   }
//   res.status(403).json({ error: "Not authorized as vendor. Account pending approval." });
// };

// // ✅ Vendor (approved) OR Admin middleware
// export const vendorOrAdmin = (req, res, next) => {
//   if (req.user) {
//     if (req.user.role === "admin" || 
//         (req.user.role === "vendor" && req.user.vendorStatus === "approved")) {
//       next();
//       return;
//     }
//   }
//   res.status(403).json({ error: "Not authorized" });
// };


// backend/middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ✅ Protect middleware (checks token + sets req.user)
export const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }
    
    // Check for token in cookies (if you're using cookies)
    else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({ 
        error: "Not authorized, no token",
        code: "NO_TOKEN"
      });
    }

    // Check if token is malformed or empty
    if (typeof token !== "string" || token.trim().length === 0) {
      return res.status(401).json({ 
        error: "Invalid token format",
        code: "MALFORMED_TOKEN"
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Check if token has required fields
      if (!decoded.id) {
        return res.status(401).json({ 
          error: "Invalid token payload",
          code: "INVALID_TOKEN_PAYLOAD"
        });
      }
      
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ 
          error: "User not found",
          code: "USER_NOT_FOUND"
        });
      }

      next();
    } catch (error) {
      console.error("Token verification error:", error);
      
      // Handle specific JWT errors with appropriate messages
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ 
          error: "Token expired", 
          expiredAt: error.expiredAt,
          code: "TOKEN_EXPIRED"
        });
      } else if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({ 
          error: "Invalid token",
          code: "INVALID_TOKEN",
          details: error.message
        });
      } else {
        return res.status(401).json({ 
          error: "Not authorized, token failed",
          code: "TOKEN_VERIFICATION_FAILED",
          details: error.message
        });
      }
    }
  } catch (err) {
    console.error("Protect middleware error:", err);
    res.status(500).json({ 
      error: "Server error in authentication",
      code: "AUTH_SERVER_ERROR"
    });
  }
};

// ✅ Admin middleware
export const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ 
      error: "Not authorized as admin",
      code: "NOT_ADMIN"
    });
  }
};

// ✅ Vendor middleware (requires approval) OR Admin middleware
export const vendor = (req, res, next) => {
  if (req.user) {
    if (req.user.role === "admin" || 
        (req.user.role === "vendor" && req.user.vendorStatus === "approved")) {
      next();
      return;
    }
  }
  res.status(403).json({ 
    error: "Not authorized as vendor. Account pending approval.",
    code: "NOT_APPROVED_VENDOR"
  });
};

// ✅ Vendor (approved) OR Admin middleware
export const vendorOrAdmin = (req, res, next) => {
  if (req.user) {
    if (req.user.role === "admin" || 
        (req.user.role === "vendor" && req.user.vendorStatus === "approved")) {
      next();
      return;
    }
  }
  res.status(403).json({ 
    error: "Not authorized",
    code: "NOT_AUTHORIZED"
  });
};