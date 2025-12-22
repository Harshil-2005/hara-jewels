const Product = require('../models/Product');
const asyncHandler = require('express-async-handler');
const { validationResult } = require('express-validator');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  // Filtering, sorting, pagination
  const pageSize = 12;
  const page = Number(req.query.page) || 1;
  const keyword = req.query.keyword ? {
    name: {
      $regex: req.query.keyword,
      $options: 'i'
    }
  } : {};

  // Build filter object
  let filter = { ...keyword };

  // Category filter
  if (req.query.category) {
    filter.category = req.query.category;
  }

  // Material filter
  if (req.query.material) {
    filter.material = req.query.material;
  }

  // Price range filter
  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) {
      filter.price.$gte = Number(req.query.minPrice);
    }
    if (req.query.maxPrice) {
      filter.price.$lte = Number(req.query.maxPrice);
    }
  }

  // Sort
  let sort = {};
  if (req.query.sort) {
    switch (req.query.sort) {
      case 'price-low':
        sort.price = 1;
        break;
      case 'price-high':
        sort.price = -1;
        break;
      case 'newest':
        sort.createdAt = -1;
        break;
      case 'rating':
        sort.rating = -1;
        break;
      default:
        sort.createdAt = -1;
    }
  } else {
    sort.createdAt = -1;
  }

  const count = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .sort(sort)
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .populate('reviews');

  res.json({
    products,
    page,
    pages: Math.ceil(count / pageSize),
    total: count
  });
});

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate({
    path: 'reviews',
    populate: {
      path: 'user',
      select: 'name'
    }
  });

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ featured: true })
    .limit(8)
    .sort({ createdAt: -1 });

  res.json(products);
});

// @desc    Get best sellers
// @route   GET /api/products/bestsellers
// @access  Public
const getBestSellers = asyncHandler(async (req, res) => {
  const products = await Product.find({ bestSeller: true })
    .limit(8)
    .sort({ rating: -1 });

  res.json(products);
});

// @desc    Get new arrivals
// @route   GET /api/products/new-arrivals
// @access  Public
const getNewArrivals = asyncHandler(async (req, res) => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const products = await Product.find({
    $or: [
      { newArrival: true },
      { createdAt: { $gte: thirtyDaysAgo } }
    ]
  })
    .limit(8)
    .sort({ createdAt: -1 });

  res.json(products);
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array()[0].msg);
  }

  const product = new Product({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    material: req.body.material,
    images: req.body.images || [],
    featuredImage: req.body.featuredImage,
    stock: req.body.stock,
    featured: req.body.featured || false,
    bestSeller: req.body.bestSeller || false,
    newArrival: req.body.newArrival || false,
    discount: req.body.discount || 0,
    gemstone: req.body.gemstone,
    karat: req.body.karat,
    weight: req.body.weight,
    customizationAvailable: req.body.customizationAvailable || false,
    tags: req.body.tags || []
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = req.body.name || product.name;
    product.description = req.body.description || product.description;
    product.price = req.body.price || product.price;
    product.category = req.body.category || product.category;
    product.material = req.body.material || product.material;
    product.images = req.body.images || product.images;
    product.featuredImage = req.body.featuredImage || product.featuredImage;
    product.stock = req.body.stock || product.stock;
    product.featured = req.body.featured !== undefined ? req.body.featured : product.featured;
    product.bestSeller = req.body.bestSeller !== undefined ? req.body.bestSeller : product.bestSeller;
    product.newArrival = req.body.newArrival !== undefined ? req.body.newArrival : product.newArrival;
    product.discount = req.body.discount !== undefined ? req.body.discount : product.discount;
    product.gemstone = req.body.gemstone || product.gemstone;
    product.karat = req.body.karat || product.karat;
    product.weight = req.body.weight || product.weight;
    product.customizationAvailable = req.body.customizationAvailable !== undefined ? req.body.customizationAvailable : product.customizationAvailable;
    product.tags = req.body.tags || product.tags;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.remove();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Get products by category
// @route   GET /api/products/category/:category
// @access  Public
const getProductsByCategory = asyncHandler(async (req, res) => {
  const products = await Product.find({ category: req.params.category })
    .sort({ createdAt: -1 })
    .limit(20);

  res.json(products);
});

// @desc    Search products
// @route   GET /api/products/search/:keyword
// @access  Public
const searchProducts = asyncHandler(async (req, res) => {
  const keyword = req.params.keyword ? {
    $or: [
      { name: { $regex: req.params.keyword, $options: 'i' } },
      { description: { $regex: req.params.keyword, $options: 'i' } },
      { tags: { $regex: req.params.keyword, $options: 'i' } }
    ]
  } : {};

  const products = await Product.find(keyword).limit(20);
  res.json(products);
});

module.exports = {
  getProducts,
  getProductById,
  getFeaturedProducts,
  getBestSellers,
  getNewArrivals,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  searchProducts
};