
const asyncHandler = require('express-async-handler');
const Coupon = require('../models/Coupon');
const Cart = require('../models/Cart');

// @desc    Create a new coupon
// @route   POST /api/coupons
// @access  Private/Admin
const createCoupon = asyncHandler(async (req, res) => {
  const {
    code,
    description,
    discountType,
    discountAmount,
    minPurchase,
    maxDiscount,
    startDate,
    endDate,
    usageLimit,
    applicableProducts,
    applicableCategories
  } = req.body;

  const couponExists = await Coupon.findOne({ code: code.toUpperCase() });

  if (couponExists) {
    res.status(400);
    throw new Error('Coupon code already exists');
  }

  const coupon = await Coupon.create({
    code: code.toUpperCase(),
    description,
    discountType,
    discountAmount,
    minPurchase: minPurchase || 0,
    maxDiscount,
    startDate,
    endDate,
    usageLimit,
    applicableProducts,
    applicableCategories,
  });

  if (coupon) {
    res.status(201).json(coupon);
  } else {
    res.status(400);
    throw new Error('Invalid coupon data');
  }
});

// @desc    Get all coupons
// @route   GET /api/coupons
// @access  Private/Admin
const getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find({});
  res.json(coupons);
});

// @desc    Get coupon by ID
// @route   GET /api/coupons/:id
// @access  Private/Admin
const getCouponById = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);
  
  if (coupon) {
    res.json(coupon);
  } else {
    res.status(404);
    throw new Error('Coupon not found');
  }
});

// @desc    Update coupon
// @route   PUT /api/coupons/:id
// @access  Private/Admin
const updateCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);
  
  if (coupon) {
    coupon.code = req.body.code ? req.body.code.toUpperCase() : coupon.code;
    coupon.description = req.body.description || coupon.description;
    coupon.discountType = req.body.discountType || coupon.discountType;
    coupon.discountAmount = req.body.discountAmount ?? coupon.discountAmount;
    coupon.minPurchase = req.body.minPurchase ?? coupon.minPurchase;
    coupon.maxDiscount = req.body.maxDiscount ?? coupon.maxDiscount;
    coupon.startDate = req.body.startDate || coupon.startDate;
    coupon.endDate = req.body.endDate || coupon.endDate;
    coupon.isActive = req.body.isActive ?? coupon.isActive;
    coupon.usageLimit = req.body.usageLimit ?? coupon.usageLimit;
    coupon.applicableProducts = req.body.applicableProducts || coupon.applicableProducts;
    coupon.applicableCategories = req.body.applicableCategories || coupon.applicableCategories;

    const updatedCoupon = await coupon.save();
    res.json(updatedCoupon);
  } else {
    res.status(404);
    throw new Error('Coupon not found');
  }
});

// @desc    Delete coupon
// @route   DELETE /api/coupons/:id
// @access  Private/Admin
const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);
  
  if (coupon) {
    await coupon.deleteOne();
    res.json({ message: 'Coupon removed' });
  } else {
    res.status(404);
    throw new Error('Coupon not found');
  }
});

// @desc    Apply coupon to cart
// @route   POST /api/coupons/apply
// @access  Private
const applyCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;
  
  if (!code) {
    res.status(400);
    throw new Error('Please provide a coupon code');
  }
  
  // Find the coupon
  const coupon = await Coupon.findOne({ code: code.toUpperCase() });
  
  if (!coupon) {
    res.status(404);
    throw new Error('Coupon not found');
  }
  
  if (!coupon.isValid()) {
    res.status(400);
    
    if (!coupon.isActive) {
      throw new Error('Coupon is inactive');
    } else if (new Date() < coupon.startDate) {
      throw new Error('Coupon is not yet valid');
    } else if (new Date() > coupon.endDate) {
      throw new Error('Coupon has expired');
    } else if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
      throw new Error('Coupon usage limit reached');
    } else {
      throw new Error('Coupon is invalid');
    }
  }
  
  // Get user's cart
  const cart = await Cart.findOne({ user: req.user._id });
  
  if (!cart || cart.cartItems.length === 0) {
    res.status(400);
    throw new Error('Your cart is empty');
  }
  
  // Check if cart meets minimum purchase requirement
  if (cart.totalPrice < coupon.minPurchase) {
    res.status(400);
    throw new Error(`Minimum purchase of $${coupon.minPurchase} required`);
  }
  
  // Calculate discount
  const discountAmount = coupon.calculateDiscount(cart.totalPrice);
  
  res.json({
    message: 'Coupon applied successfully',
    discount: discountAmount,
    code: coupon.code,
    finalPrice: cart.totalPrice - discountAmount
  });
});

module.exports = {
  createCoupon,
  getCoupons,
  getCouponById,
  updateCoupon,
  deleteCoupon,
  applyCoupon
};
