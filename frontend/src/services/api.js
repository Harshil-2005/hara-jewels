import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('haraJewelsToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle specific error status codes
      switch (error.response.status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('haraJewelsToken');
          localStorage.removeItem('haraJewelsUser');
          window.location.href = '/login';
          break;
        case 403:
          console.error('Forbidden: You do not have permission');
          break;
        case 404:
          console.error('Resource not found');
          break;
        case 500:
          console.error('Server error');
          break;
        default:
          console.error('Request failed:', error.response.status);
      }
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Request setup error:', error.message);
    }
    return Promise.reject(error);
  }
);

// API endpoints
const API = {
  // Auth endpoints
  auth: {
    login: (credentials) => api.post('/users/login', credentials),
    register: (userData) => api.post('/users/register', userData),
    getProfile: () => api.get('/users/profile'),
    updateProfile: (userData) => api.put('/users/profile', userData),
    forgotPassword: (email) => api.post('/users/forgot-password', { email }),
    resetPassword: (token, password) => api.put(`/users/reset-password/${token}`, { password }),
  },

  // Product endpoints
  products: {
    getAll: (params) => api.get('/products', { params }),
    getById: (id) => api.get(`/products/${id}`),
    getFeatured: () => api.get('/products/featured'),
    getBestSellers: () => api.get('/products/bestsellers'),
    getNewArrivals: () => api.get('/products/new-arrivals'),
    getByCategory: (category) => api.get(`/products/category/${category}`),
    search: (keyword) => api.get(`/products/search/${keyword}`),
    create: (productData) => api.post('/products', productData),
    update: (id, productData) => api.put(`/products/${id}`, productData),
    delete: (id) => api.delete(`/products/${id}`),
  },

  // Cart endpoints (for syncing with backend)
  cart: {
    syncCart: (cartItems) => api.post('/cart/sync', { cartItems }),
    getCart: () => api.get('/cart'),
    updateCart: (cartData) => api.put('/cart', cartData),
    clearCart: () => api.delete('/cart'),
  },

  // Order endpoints
  orders: {
    create: (orderData) => api.post('/orders', orderData),
    getAll: (params) => api.get('/orders', { params }),
    getById: (id) => api.get(`/orders/${id}`),
    getMyOrders: () => api.get('/orders/myorders'),
    updateToPaid: (id, paymentData) => api.put(`/orders/${id}/pay`, paymentData),
    updateToDelivered: (id) => api.put(`/orders/${id}/deliver`),
    cancelOrder: (id) => api.put(`/orders/${id}/cancel`),
    createPaymentIntent: (amount) => api.post('/orders/create-payment-intent', { amount }),
  },

  // Review endpoints
  reviews: {
    create: (reviewData) => api.post('/reviews', reviewData),
    getByProduct: (productId, params) => api.get(`/reviews/product/${productId}`, { params }),
    getMyReviews: () => api.get('/reviews/my-reviews'),
    update: (id, reviewData) => api.put(`/reviews/${id}`, reviewData),
    delete: (id) => api.delete(`/reviews/${id}`),
    markHelpful: (id) => api.put(`/reviews/${id}/helpful`),
    getRecent: () => api.get('/reviews/recent'),
  },

  // Custom Design endpoints
  customDesigns: {
    create: (designData) => api.post('/custom-designs', designData),
    getMyDesigns: () => api.get('/custom-designs/my-designs'),
    getById: (id) => api.get(`/custom-designs/${id}`),
    getAll: (params) => api.get('/custom-designs', { params }),
    updateStatus: (id, statusData) => api.put(`/custom-designs/${id}/status`, statusData),
    submitQuote: (id, quoteData) => api.post(`/custom-designs/${id}/quote`, quoteData),
    acceptQuote: (id, quoteIndex) => api.put(`/custom-designs/${id}/accept-quote`, { quoteIndex }),
    addCommunication: (id, messageData) => api.post(`/custom-designs/${id}/communicate`, messageData),
  },

  // Wishlist endpoints
  wishlist: {
    add: (productId) => api.post('/users/wishlist', { productId }),
    remove: (productId) => api.delete(`/users/wishlist/${productId}`),
  },

  // Utility endpoints
  utils: {
    healthCheck: () => api.get('/health'),
    uploadImage: (formData) => {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };
      return api.post('/upload', formData, config);
    },
  },

  // Admin endpoints
  admin: {
    // Product management
    createProduct: (productData) => api.post('/admin/products', productData),
    updateProduct: (id, productData) => api.put(`/admin/products/${id}`, productData),
    deleteProduct: (id) => api.delete(`/admin/products/${id}`),
    
    // Order management
    getAllOrders: (params) => api.get('/admin/orders', { params }),
    updateOrderStatus: (id, statusData) => api.put(`/admin/orders/${id}/status`, statusData),
    
    // User management
    getAllUsers: (params) => api.get('/admin/users', { params }),
    updateUserRole: (id, roleData) => api.put(`/admin/users/${id}/role`, roleData),
    
    // Custom designs management
    getAllDesigns: (params) => api.get('/admin/custom-designs', { params }),
    
    // Statistics
    getDashboardStats: () => api.get('/admin/stats'),
    getSalesReport: (params) => api.get('/admin/reports/sales', { params }),
  },
};

// Helper function to handle API errors
const handleApiError = (error) => {
  if (error.response) {
    return {
      success: false,
      error: error.response.data.error || 'Something went wrong',
      status: error.response.status,
    };
  }
  return {
    success: false,
    error: 'Network error. Please check your connection.',
    status: 0,
  };
};

// Helper function for file uploads
const uploadFile = async (file, type = 'image') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);

  try {
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return { success: true, data: response.data };
  } catch (error) {
    return handleApiError(error);
  }
};

export { API, uploadFile, handleApiError };
export default api;