// const mongoose = require('mongoose');

// const medicineSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: [true, 'Medicine name is required'],
//     trim: true
//   },
//   description: {
//     type: String,
//     trim: true
//   },
//   manufacturer: {
//     type: String,
//     required: [true, 'Manufacturer is required'],
//     trim: true
//   },
//   price: {
//     type: Number,
//     required: [true, 'Price is required'],
//     min: [0, 'Price cannot be negative']
//   },
//   stock: {
//     type: Number,
//     required: [true, 'Stock quantity is required'],
//     min: [0, 'Stock cannot be negative'],
//     default: 0
//   },
//   expiryDate: {
//     type: Date,
//     required: [true, 'Expiry date is required']
//   },
//   category: {
//     type: String,
//     enum: ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Ointment', 'Drops', 'Other'],
//     default: 'Other'
//   },
//   manager: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'StoreManager',
//     required: true
//   },
//   addedAt: {
//     type: Date,
//     default: Date.now
//   },
//   updatedAt: {
//     type: Date,
//     default: Date.now
//   }
// });

// // Update the updatedAt field before saving
// medicineSchema.pre('save', function(next) {
//   this.updatedAt = Date.now();
//   next();
// });

// module.exports = mongoose.model('Medicine', medicineSchema);
const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Medicine name is required"],
      trim: true,
    },
    stock: {
      type: Number,
      required: [true, "Stock is required"],
      min: [0, "Stock cannot be negative"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // ✅ each medicine belongs to a user
    },
  },
  { timestamps: true } // ✅ gives createdAt and updatedAt automatically
);

module.exports = mongoose.model("Medicine", medicineSchema);