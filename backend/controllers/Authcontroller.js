const StoreManager = require('../models/Storemanager');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

// @desc    Register a new store manager
// @route   POST /api/auth/signup
// @access  Public
exports.signup = async (req, res) => {
  try {
    const { 
      username, 
      email, 
      password, 
      fullName, 
      phoneNumber, 
      storeName, 
      storeAddress, 
      licenseNumber 
    } = req.body;

    // Validate required fields
    if (!username || !email || !password || !fullName || !phoneNumber || 
        !storeName || !storeAddress || !licenseNumber) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Check if user already exists
    const userExists = await StoreManager.findOne({ 
      $or: [{ email }, { username }, { licenseNumber }] 
    });

    if (userExists) {
      let field = 'User';
      if (userExists.email === email) field = 'Email';
      if (userExists.username === username) field = 'Username';
      if (userExists.licenseNumber === licenseNumber) field = 'License number';
      
      return res.status(400).json({
        success: false,
        message: `${field} already exists`
      });
    }

    // Create new store manager
    const storeManager = await StoreManager.create({
      username,
      email,
      password,
      fullName,
      phoneNumber,
      storeName,
      storeAddress,
      licenseNumber
    });

    // Generate token
    const token = generateToken(storeManager._id);

    res.status(201).json({
      success: true,
      message: 'Store manager registered successfully',
      data: {
        id: storeManager._id,
        username: storeManager.username,
        email: storeManager.email,
        fullName: storeManager.fullName,
        storeName: storeManager.storeName,
        token
      }
    });
  } catch (error) {
    console.error('Signup Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message
    });
  }
};

// @desc    Login store manager
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate fields
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide username and password'
      });
    }

    // Find user by username
    const storeManager = await StoreManager.findOne({ username });

    if (!storeManager) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check password using bcrypt compare method
    const isPasswordMatch = await storeManager.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate token
    const token = generateToken(storeManager._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        id: storeManager._id,
        username: storeManager.username,
        email: storeManager.email,
        fullName: storeManager.fullName,
        storeName: storeManager.storeName,
        token
      }
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message
    });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const storeManager = await StoreManager.findById(req.user.id).select('-password');
    
    res.status(200).json({
      success: true,
      data: storeManager
    });
  } catch (error) {
    console.error('Profile Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
exports.logout = async (req, res) => {
  try {
    // Since we're using JWT, logout is handled on client side by removing the token
    // But we can still send a success response
    res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    console.error('Logout Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during logout',
      error: error.message
    });
  }
};