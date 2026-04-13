const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'A product must have a name'],
      trim: true,
      maxlength: [100, 'A product name must have less or equal then 100 characters'],
      minlength: [5, 'A product name must have more or equal then 5 characters']
    },
    description: {
      type: String,
      required: [true, 'A product must have a description'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'A product must have a price']
    },
    priceDiscount: {
      type: Number,
      validate: {
        validator: function(val) {
          // this only points to current doc on NEW document creation (not on update)
          return val < this.price;
        },
        message: 'Discount price ({VALUE}) should be below regular price'
      }
    },
    category: {
      type: String,
      required: [true, 'A product must have a category'],
      enum: ['Mobiles', 'Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Food', 'Other'],
      default: 'Other'
    },
    brand: {
      type: String,
      required: [true, 'A product must have a brand']
    },
    stock: {
      type: Number,
      required: [true, 'A product must have a stock quantity'],
      min: [0, 'Stock cannot be negative'],
      default: 0
    },
    ratingsAverage: {
      type: Number,
      default: 4.5,
      min: [1, 'Rating must be above 1.0'],
      max: [5, 'Rating must be below 5.0'],
      set: val => Math.round(val * 10) / 10 // 4.666666, 46.6666, 47, 4.7
    },
    ratingsQuantity: {
      type: Number,
      default: 0
    },
    images: [String],
    coverImage: {
      type: String,
      required: [true, 'A product must have a cover image']
    },
    createdAt: {
      type: Date,
      default: Date.now(),
      select: false // Hide from output
    }
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes to improve query performance
productSchema.index({ price: 1, ratingsAverage: -1 });
productSchema.index({ category: 1 });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
