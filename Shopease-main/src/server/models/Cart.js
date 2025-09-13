
const mongoose = require('mongoose');

const cartItemSchema = mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Product',
  },
  name: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    default: 1,
  },
}, {
  timestamps: true,
});

const cartSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  cartItems: [cartItemSchema],
  totalPrice: {
    type: Number,
    required: true,
    default: 0.0,
  },
}, {
  timestamps: true,
});

// Pre-save middleware to calculate total price
cartSchema.pre('save', async function(next) {
  const cart = this;
  let total = 0;
  
  if (cart.cartItems && cart.cartItems.length > 0) {
    cart.cartItems.forEach(item => {
      total += item.price * item.quantity;
    });
  }
  
  cart.totalPrice = total;
  next();
});

const Cart = mongoose.model('Cart', cartSchema);

module.exports = Cart;
