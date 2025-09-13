
# ShopEase Backend API

This is the backend API for ShopEase e-commerce platform. It provides endpoints for product management, authentication, and order processing.

## Setup Instructions

1. Clone the repository
2. Navigate to the server directory: `cd src/server`
3. Install dependencies: `npm install`
4. Create a `.env` file based on `.env.example` and fill in your MongoDB URI and JWT secret
5. Run the development server: `npm run dev`

## API Endpoints

### Auth Routes
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login and get token
- GET /api/auth/me - Get user profile (protected)
- PUT /api/auth/me - Update user profile (protected)

### Product Routes
- GET /api/products - Get all products
- GET /api/products/:id - Get single product
- POST /api/products - Create a product (admin only)
- PUT /api/products/:id - Update a product (admin only)
- DELETE /api/products/:id - Delete a product (admin only)
- POST /api/products/:id/reviews - Create a product review (protected)

### Order Routes
- POST /api/orders - Create a new order (protected)
- GET /api/orders - Get all orders (admin only)
- GET /api/orders/myorders - Get logged in user's orders (protected)
- GET /api/orders/:id - Get order by ID (protected)
- PUT /api/orders/:id/pay - Update order to paid (protected)
- PUT /api/orders/:id/deliver - Update order to delivered (admin only)

## Technologies Used
- Node.js & Express - Server framework
- MongoDB & Mongoose - Database
- JWT - Authentication
- bcryptjs - Password hashing
