// // const mongoose = require('mongoose');
// // const bcrypt = require('bcrypt');

// // const storeManagerSchema = new mongoose.Schema({
// //   username: {
// //     type: String,
// //     required: [true, 'Username is required'],
// //     unique: true,
// //     trim: true,
// //     minlength: [3, 'Username must be at least 3 characters long'],
// //     maxlength: [50, 'Username cannot exceed 50 characters']
// //   },
// //   email: {
// //     type: String,
// //     required: [true, 'Email is required'],
// //     unique: true,
// //     trim: true,
// //     lowercase: true,
// //     match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
// //   },
// //   password: {
// //     type: String,
// //     required: [true, 'Password is required'],
// //     minlength: [6, 'Password must be at least 6 characters long']
// //   },
// //   fullName: {
// //     type: String,
// //     required: [true, 'Full name is required'],
// //     trim: true
// //   },
// //   phoneNumber: {
// //     type: String,
// //     required: [true, 'Phone number is required'],
// //     match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number']
// //   },
// //   storeName: {
// //     type: String,
// //     required: [true, 'Store name is required'],
// //     trim: true
// //   },
// //   storeAddress: {
// //     type: String,
// //     required: [true, 'Store address is required'],
// //     trim: true
// //   },
// //   licenseNumber: {
// //     type: String,
// //     required: [true, 'License number is required'],
// //     unique: true,
// //     trim: true
// //   },
// //   createdAt: {
// //     type: Date,
// //     default: Date.now
// //   }
// // });

// // // Hash password before saving
// // storeManagerSchema.pre('save', async function(next) {
// //   if (!this.isModified('password')) {
// //     return next();
// //   }
  
// //   try {
// //     const salt = await bcrypt.genSalt(10);
// //     this.password = await bcrypt.hash(this.password, salt);
// //     next();
// //   } catch (error) {
// //     next(error);
// //   }
// // });

// // // Method to compare password
// // storeManagerSchema.methods.comparePassword = async function(candidatePassword) {
// //   try{
// //   return await bcrypt.compare(candidatePassword, this.password);
// //   }catch(error)
// //   {
// //     throw error;
// //   }
// // };

// // module.exports = mongoose.model('StoreManager', storeManagerSchema);
// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: [true, "Name is required"],
//       trim: true,
//     },
//     email: {
//       type: String,
//       required: [true, "Email is required"],
//       unique: true,
//       lowercase: true,
//       trim: true,
//     },
//     password: {
//       type: String,
//       required: [true, "Password is required"],
//       minlength: 6,
//     },
//   },
//   { timestamps: true }
// );

// // ✅ Hash password before saving
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// // ✅ Compare password
// userSchema.methods.comparePassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// module.exports = mongoose.model("User", userSchema);
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
  },
  { timestamps: true }
);

// ✅ No next() — mongoose handles async pre hooks automatically
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);