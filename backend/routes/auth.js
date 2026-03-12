// const express = require('express');
// const router = express.Router();
// const User = require('../models/Storemanager');

// // Signup route
// router.post('/signup', async (req, res) => {
//   try {
//     console.log('=== SIGNUP REQUEST RECEIVED ===');
//     console.log('Request body:', req.body);
    
//     const { 
//       fullName, 
//       username, 
//       email, 
//       phoneNumber, 
//       storeName, 
//       storeAddress, 
//       licenseNumber, 
//       password, 
//       confirmPassword 
//     } = req.body;
    
//     // Validation
//     if (!fullName || !username || !email || !phoneNumber || !storeName || !storeAddress || !licenseNumber || !password || !confirmPassword) {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Please provide all required fields' 
//       });
//     }

//     if (password !== confirmPassword) {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Passwords do not match' 
//       });
//     }

//     if (password.length < 6) {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Password must be at least 6 characters long' 
//       });
//     }

//     console.log('Checking for existing user...');
//     // Check if user already exists
//     const existingUser = await User.findOne({ 
//       $or: [{ email }, { username }, { licenseNumber }] 
//     });

//     if (existingUser) {
//       console.log('User already exists');
//       if (existingUser.email === email) {
//         return res.status(400).json({ 
//           success: false, 
//           message: 'Email already registered' 
//         });
//       }
//       if (existingUser.username === username) {
//         return res.status(400).json({ 
//           success: false, 
//           message: 'Username already taken' 
//         });
//       }
//       if (existingUser.licenseNumber === licenseNumber) {
//         return res.status(400).json({ 
//           success: false, 
//           message: 'License number already registered' 
//         });
//       }
//     }

//     console.log('Creating new store manager...');
//     // Create new user with all fields
//     const newUser = new User({
//       fullName,
//       username,
//       email,
//       phoneNumber,
//       storeName,
//       storeAddress,
//       licenseNumber,
//       password
//     });

//     console.log('Saving to database...');
//     await newUser.save();
//     console.log('Store manager saved successfully!');

//     res.status(201).json({
//       success: true,
//       message: 'Store manager registered successfully! Please login.',
//       user: { 
//         id: newUser._id,
//         fullName: newUser.fullName,
//         username: newUser.username, 
//         email: newUser.email,
//         storeName: newUser.storeName
//       }
//     });

//   } catch (error) {
//     console.error('=== SIGNUP ERROR ===');
//     console.error('Error details:', error);
    
//     if (error.code === 11000) {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'User already exists with this email, username, or license number' 
//       });
//     }
    
//     res.status(500).json({ 
//       success: false, 
//       message: 'Server error: ' + error.message 
//     });
//   }
// });

// // Login route (keep as is)
// router.post('/login', async (req, res) => {
//   try {
//     console.log('=== LOGIN REQUEST RECEIVED ===');
//     console.log('Request body:', req.body);
    
//     const { email, password } = req.body;
    
//     if (!email || !password) {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Please provide email and password' 
//       });
//     }

//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(401).json({ 
//         success: false, 
//         message: 'Invalid email or password' 
//       });
//     }

//     const isPasswordValid = await user.comparePassword(password);

//     if (!isPasswordValid) {
//       return res.status(401).json({ 
//         success: false, 
//         message: 'Invalid email or password' 
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'Login successful!',
//       user: {
//         id: user._id,
//         fullName: user.fullName,
//         username: user.username,
//         email: user.email,
//         storeName: user.storeName
//       }
//     });

//   } catch (error) {
//     console.error('=== LOGIN ERROR ===');
//     console.error('Error details:', error);
//     res.status(500).json({ 
//       success: false, 
//       message: 'Server error: ' + error.message 
//     });
//   }
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

// ✅ Helper to generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// ─────────────────────────────────────────
// @route   POST /api/auth/register
// @desc    Register new user
// @access  Public
// ─────────────────────────────────────────
// router.post("/register", async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     // Validate fields
//     if (!name || !email || !password) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     // Check if user already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "Email already registered" });
//     }

//     // Create user (password hashed in model pre-save hook)
//     const user = await User.create({ name, email, password });

//     const token = generateToken(user._id);

//     res.status(201).json({
//       message: "Registration successful",
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// });

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("REGISTER ERROR >>>", error); // ✅ moved here
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// ─────────────────────────────────────────
// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
// ─────────────────────────────────────────
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user._id);

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } 
  // catch (error) {
  //   res.status(500).json({ message: "Server error", error: error.message });
  // }
  catch (err) {
    console.error("REGISTER ERROR >>>", err.message); // ✅ add this
    res.status(500).json({ message: err.message });
}
});

// ─────────────────────────────────────────
// @route   POST /api/auth/logout
// @desc    Logout (client just removes token)
// @access  Private
// ─────────────────────────────────────────
router.post("/logout", protect, (req, res) => {
  // JWT is stateless — logout is handled on frontend by removing token
  res.json({ message: "Logged out successfully" });
});

// ─────────────────────────────────────────
// @route   GET /api/auth/me
// @desc    Get logged in user info
// @access  Private
// ─────────────────────────────────────────
router.get("/me", protect, async (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
    },
  });
});

module.exports = router;