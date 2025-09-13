
const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// @desc    Search products with advanced filtering
// @route   GET /api/search
// @access  Public
const searchProducts = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.pageSize) || 10;
  const page = Number(req.query.page) || 1;
  
  // Build the search query
  const query = {};
  
  // Keyword search in name or description
  if (req.query.keyword) {
    query.$or = [
      { 
        name: { 
          $regex: req.query.keyword, 
          $options: 'i' 
        } 
      },
      { 
        description: { 
          $regex: req.query.keyword, 
          $options: 'i' 
        } 
      }
    ];
  }
  
  // Filter by category
  if (req.query.category) {
    query.category = req.query.category;
  }
  
  // Filter by price range
  if (req.query.minPrice || req.query.maxPrice) {
    query.price = {};
    if (req.query.minPrice) {
      query.price.$gte = Number(req.query.minPrice);
    }
    if (req.query.maxPrice) {
      query.price.$lte = Number(req.query.maxPrice);
    }
  }
  
  // Filter by minimum rating
  if (req.query.rating) {
    query.rating = { $gte: Number(req.query.rating) };
  }
  
  // Filter by stock availability
  if (req.query.inStock === 'true') {
    query.stock = { $gt: 0 };
  }
  
  // Execute query with pagination
  const count = await Product.countDocuments(query);
  const products = await Product.find(query)
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort(req.query.sortBy ? { [req.query.sortBy]: req.query.order === 'desc' ? -1 : 1 } : { createdAt: -1 });
  
  res.json({
    products,
    page,
    pages: Math.ceil(count / pageSize),
    totalProducts: count
  });
});

module.exports = {
  searchProducts
};
