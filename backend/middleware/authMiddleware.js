// const jwt = require('jsonwebtoken');
// const StoreManager = require('../models/Storemanager');

// const authMiddleware = async (req, res, next) => {
//   try {
//     // Get token from header
//     const token = req.header('Authorization')?.replace('Bearer ', '');

//     if (!token) {
//       return res.status(401).json({ 
//         success: false, 
//         message: 'No token provided. Authorization denied.' 
//       });
//     }

//     // Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
//     // Find user
//     const user = await StoreManager.findById(decoded.id).select('-password');
    
//     if (!user) {
//       return res.status(401).json({ 
//         success: false, 
//         message: 'Token is not valid.' 
//       });
//     }

//     // Add user to request object
//     req.user = user;
//     next();
//   } catch (error) {
//     console.error('Auth Middleware Error:', error.message);
//     res.status(401).json({ 
//       success: false, 
//       message: 'Token is not valid or has expired.' 
//     });
//   }
// };

// module.exports = authMiddleware;
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    // ✅ Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    const token = authHeader.split(" ")[1];

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Attach user to request (excluding password)
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalid or expired" });
  }
};

module.exports = protect;