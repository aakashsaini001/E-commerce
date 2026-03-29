import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

// Request interceptor to add auth token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const getUsers = () => API.get('/auth/users');

// Products
export const getProducts = (params) => API.get('/products', { params });
export const getProduct = (id) => API.get(`/products/${id}`);
export const createProduct = (data) => API.post('/products', data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const createReview = (id, data) => API.post(`/products/${id}/reviews`, data);

// Cart
export const getCart = () => API.get('/cart');
export const addToCart = (data) => API.post('/cart', data);
export const removeFromCart = (productId) => API.delete(`/cart/${productId}`);

// Orders
export const createOrder = (data) => API.post('/orders', data);
export const getMyOrders = () => API.get('/orders/myorders');
export const getOrderById = (id) => API.get(`/orders/${id}`);
export const getOrders = () => API.get('/orders');
export const updateOrderPay = (id, data) => API.put(`/orders/${id}/pay`, data);
export const updateOrderDeliver = (id) => API.put(`/orders/${id}/deliver`);
export const createRazorpayOrder = (data) => API.post('/orders/razorpay', data);

// Wishlist
export const addToWishlist = (productId) => API.post('/auth/wishlist/add', { productId });
export const removeFromWishlist = (productId) => API.post('/auth/wishlist/remove', { productId });

// Coupons
export const getCoupons = () => API.get('/coupons');
export const validateCoupon = (data) => API.post('/coupons/validate', data);
export const createCoupon = (data) => API.post('/coupons', data);
// Stats
export const getStats = () => API.get('/stats');

export default API;
