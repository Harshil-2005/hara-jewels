import { API } from './api';

// Product Service - Handles all product-related operations
export const productService = {
  // Get all products with filters
  getProducts: async (filters = {}) => {
    try {
      const response = await API.products.getAll(filters);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch products',
      };
    }
  },

  // Get single product by ID
  getProductById: async (id) => {
    try {
      const response = await API.products.getById(id);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Product not found',
      };
    }
  },

  // Get featured products
  getFeaturedProducts: async () => {
    try {
      const response = await API.products.getFeatured();
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch featured products',
      };
    }
  },

  // Get best sellers
  getBestSellers: async () => {
    try {
      const response = await API.products.getBestSellers();
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch best sellers',
      };
    }
  },

  // Get new arrivals
  getNewArrivals: async () => {
    try {
      const response = await API.products.getNewArrivals();
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch new arrivals',
      };
    }
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    try {
      const response = await API.products.getByCategory(category);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch category products',
      };
    }
  },

  // Search products
  searchProducts: async (keyword) => {
    try {
      const response = await API.products.search(keyword);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Search failed',
      };
    }
  },

  // Get related products (based on category, material, etc.)
  getRelatedProducts: async (product, limit = 4) => {
    try {
      const filters = {
        category: product.category,
        material: product.material,
        limit: limit,
        exclude: product._id,
      };
      const response = await API.products.getAll(filters);
      return {
        success: true,
        data: response.data.products,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch related products',
      };
    }
  },

  // Filter products with advanced options
  filterProducts: async (filters) => {
    const {
      category,
      material,
      gemstone,
      minPrice,
      maxPrice,
      sortBy,
      page,
      limit = 12,
    } = filters;

    const params = {
      category,
      material,
      gemstone,
      minPrice,
      maxPrice,
      sort: sortBy,
      page: page || 1,
      limit,
    };

    // Remove undefined/null parameters
    Object.keys(params).forEach(key => {
      if (params[key] === undefined || params[key] === null) {
        delete params[key];
      }
    });

    return await productService.getProducts(params);
  },

  // Get product categories with counts
  getCategories: async () => {
    try {
      // This would typically come from a dedicated endpoint
      // For now, we'll fetch all products and count categories
      const response = await API.products.getAll({ limit: 1000 });
      const products = response.data.products;
      
      const categories = {
        rings: products.filter(p => p.category === 'rings').length,
        necklaces: products.filter(p => p.category === 'necklaces').length,
        earrings: products.filter(p => p.category === 'earrings').length,
        bracelets: products.filter(p => p.category === 'bracelets').length,
        custom: products.filter(p => p.category === 'custom').length,
      };

      return {
        success: true,
        data: categories,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch categories',
      };
    }
  },

  // Get product materials with counts
  getMaterials: async () => {
    try {
      const response = await API.products.getAll({ limit: 1000 });
      const products = response.data.products;
      
      const materials = {
        gold: products.filter(p => p.material === 'gold').length,
        silver: products.filter(p => p.material === 'silver').length,
        platinum: products.filter(p => p.material === 'platinum').length,
        'rose-gold': products.filter(p => p.material === 'rose-gold').length,
        'white-gold': products.filter(p => p.material === 'white-gold').length,
      };

      return {
        success: true,
        data: materials,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch materials',
      };
    }
  },

  // Get price ranges
  getPriceRanges: async () => {
    try {
      const response = await API.products.getAll({ limit: 1000 });
      const products = response.data.products;
      
      const prices = products.map(p => p.price);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);

      // Define price ranges
      const ranges = [
        { label: 'Under ₹10,000', min: 0, max: 10000 },
        { label: '₹10,000 - ₹50,000', min: 10000, max: 50000 },
        { label: '₹50,000 - ₹1,00,000', min: 50000, max: 100000 },
        { label: '₹1,00,000 - ₹5,00,000', min: 100000, max: 500000 },
        { label: 'Above ₹5,00,000', min: 500000, max: Infinity },
      ];

      return {
        success: true,
        data: {
          minPrice,
          maxPrice,
          ranges,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch price ranges',
      };
    }
  },

  // Calculate sale price
  calculateSalePrice: (price, discount) => {
    if (!discount || discount <= 0) return price;
    return price * (1 - discount / 100);
  },

  // Format price with Indian Rupee symbol
  formatPrice: (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  },

  // Get product rating stats
  getProductRatingStats: async (productId) => {
    try {
      const response = await API.reviews.getByProduct(productId);
      const reviews = response.data.reviews;
      
      if (!reviews || reviews.length === 0) {
        return {
          success: true,
          data: {
            average: 0,
            count: 0,
            distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
          },
        };
      }

      const total = reviews.reduce((sum, review) => sum + review.rating, 0);
      const average = total / reviews.length;
      
      const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
      reviews.forEach(review => {
        distribution[review.rating]++;
      });

      return {
        success: true,
        data: {
          average: Math.round(average * 10) / 10,
          count: reviews.length,
          distribution,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch rating stats',
      };
    }
  },
};

// Product categories with icons and descriptions
export const productCategories = [
  {
    id: 'rings',
    name: 'Rings',
    description: 'Engagement, wedding, and fashion rings',
    icon: '💍',
    subcategories: ['engagement', 'wedding', 'fashion', 'cocktail'],
  },
  {
    id: 'necklaces',
    name: 'Necklaces',
    description: 'Pendants, chains, and statement necklaces',
    icon: '📿',
    subcategories: ['pendant', 'chain', 'choker', 'statement'],
  },
  {
    id: 'earrings',
    name: 'Earrings',
    description: 'Studs, hoops, drops, and climbers',
    icon: '👂',
    subcategories: ['stud', 'hoop', 'drop', 'climber'],
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    description: 'Bangles, cuffs, and charm bracelets',
    icon: '💫',
    subcategories: ['bangle', 'cuff', 'charm', 'tennis'],
  },
  {
    id: 'custom',
    name: 'Custom Designs',
    description: 'Personalized jewelry creations',
    icon: '🎨',
    subcategories: ['bespoke', 'personalized', 'heirloom'],
  },
];

// Product materials
export const productMaterials = [
  { id: 'gold', name: 'Gold', color: '#FFD700' },
  { id: 'silver', name: 'Silver', color: '#C0C0C0' },
  { id: 'platinum', name: 'Platinum', color: '#E5E4E2' },
  { id: 'rose-gold', name: 'Rose Gold', color: '#B76E79' },
  { id: 'white-gold', name: 'White Gold', color: '#F5F5F5' },
];

// Gemstone options
export const gemstones = [
  { id: 'diamond', name: 'Diamond', color: 'Colorless' },
  { id: 'ruby', name: 'Ruby', color: 'Red' },
  { id: 'sapphire', name: 'Sapphire', color: 'Blue' },
  { id: 'emerald', name: 'Emerald', color: 'Green' },
  { id: 'pearl', name: 'Pearl', color: 'White/Cream' },
  { id: 'none', name: 'No Gemstone', color: 'N/A' },
];

// Sort options
export const sortOptions = [
  { id: 'newest', label: 'Newest First' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'name-asc', label: 'Name: A to Z' },
  { id: 'name-desc', label: 'Name: Z to A' },
];