
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const express = require('express');
const authRoutes = require('../routes/authRoutes');
const User = require('../models/User');

// Create an express app for testing
const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

// Mock the middleware
jest.mock('../middleware/authMiddleware', () => ({
  protect: (req, res, next) => {
    req.user = { _id: '507f1f77bcf86cd799439011', isAdmin: false };
    next();
  },
  admin: (req, res, next) => {
    if (req.user && req.user.isAdmin) {
      next();
    } else {
      res.status(401);
      throw new Error('Not authorized as an admin');
    }
  },
}));

describe('Auth Controller', () => {
  let mongoServer;
  
  // Connect to the in-memory database before all tests
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });
  
  // Clear the database between tests
  afterEach(async () => {
    await User.deleteMany({});
  });
  
  // Disconnect from the database after all tests
  afterAll(async () => {
    await mongoose.connection.close();
    await mongoServer.stop();
  });
  
  // Test the user registration
  test('should register a new user', async () => {
    const userData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    };
    
    const response = await request(app)
      .post('/api/auth/register')
      .send(userData);
      
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('token');
    expect(response.body.name).toBe(userData.name);
    expect(response.body.email).toBe(userData.email);
  });
  
  // Test user login
  test('should login a user', async () => {
    // First register a user
    const userData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    };
    
    await request(app)
      .post('/api/auth/register')
      .send(userData);
      
    // Then try to login
    const loginData = {
      email: 'test@example.com',
      password: 'password123'
    };
    
    const response = await request(app)
      .post('/api/auth/login')
      .send(loginData);
      
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('token');
    expect(response.body.email).toBe(userData.email);
  });
  
  // Test getting user profile
  test('should get user profile', async () => {
    const response = await request(app)
      .get('/api/auth/me');
      
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('_id');
  });
});
