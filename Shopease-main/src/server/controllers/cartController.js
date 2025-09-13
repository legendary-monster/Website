
const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Create/Update user cart
// @route   POST /api/cart
// @access  Private
const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  // Validate product
  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Check if sufficient stock
  if (product.stock < quantity) {
    res.status(400);
    throw new Error('Not enough stock available');
  }

  // Find user's cart or create a new one
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    // Create new cart if none exists
    cart = new Cart({
      user: req.user._id,
      cartItems: [],
      totalPrice: 0,
    });
  }

  // Check if the product already exists in cart
  const existItem = cart.cartItems.find(
    (item) => item.product.toString() === productId
  );

  if (existItem) {
    // Update quantity if item exists
    cart.cartItems = cart.cartItems.map(item => 
      item.product.toString() === productId
        ? { ...item, quantity: quantity }
        : item
    );
  } else {
    // Add new item to cart
    cart.cartItems.push({
      product: productId,
      name: product.name,
      imageUrl: product.imageUrl,
      price: product.price,
      quantity,
    });
  }

  // Save cart and return
  await cart.save();
  res.status(201).json(cart);
});

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    res.json(cart);
  } else {
    // Return empty cart if none exists
    res.json({
      user: req.user._id,
      cartItems: [],
      totalPrice: 0,
    });
  }
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
const removeFromCart = asyncHandler(async (req, res) => {
  const productId = req.params.productId;
  
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  // Remove the item from cart
  cart.cartItems = cart.cartItems.filter(
    item => item.product.toString() !== productId
  );

  // Save updated cart
  await cart.save();
  res.json(cart);
});

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  // Clear all items
  cart.cartItems = [];
  
  // Save empty cart
  await cart.save();
  res.json({ message: 'Cart cleared' });
});

module.exports = {
  addToCart,
  getCart,
  removeFromCart,
  clearCart,
};
