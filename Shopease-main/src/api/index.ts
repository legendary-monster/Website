
import axios from 'axios';

// Create an instance of axios with a base URL
const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to add the auth token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData: { name: string; email: string; password: string }) => 
    api.post('/auth/register', userData),
  
  login: (userData: { email: string; password: string }) => 
    api.post('/auth/login', userData),
  
  getUserProfile: () => 
    api.get('/auth/me'),
  
  updateUserProfile: (userData: { name?: string; email?: string; password?: string }) => 
    api.put('/auth/me', userData),
};

// Products API
export const productsAPI = {
  getProducts: (keyword = '', pageNumber = '') => 
    api.get(`/products?keyword=${keyword}&page=${pageNumber}`),
  
  getProductDetails: (id: string) => 
    api.get(`/products/${id}`),
  
  createProduct: (productData: any) => 
    api.post('/products', productData),
  
  updateProduct: (id: string, productData: any) => 
    api.put(`/products/${id}`, productData),
  
  deleteProduct: (id: string) => 
    api.delete(`/products/${id}`),
  
  createProductReview: (productId: string, reviewData: { rating: number; comment: string }) => 
    api.post(`/products/${productId}/reviews`, reviewData),
};

// Orders API
export const ordersAPI = {
  createOrder: (orderData: any) => 
    api.post('/orders', orderData),
  
  getOrderDetails: (id: string) => 
    api.get(`/orders/${id}`),
  
  payOrder: (orderId: string, paymentResult: any) => 
    api.put(`/orders/${orderId}/pay`, paymentResult),
  
  listMyOrders: () => 
    api.get('/orders/myorders'),
  
  listOrders: () => 
    api.get('/orders'),
  
  deliverOrder: (orderId: string) => 
    api.put(`/orders/${orderId}/deliver`, {}),
};

export default {
  auth: authAPI,
  products: productsAPI,
  orders: ordersAPI,
};
