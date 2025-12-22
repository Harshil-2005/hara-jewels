const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();

// Sample jewelry products data
const products = [
  // Engagement Rings
  {
    name: "Eternal Diamond Engagement Ring",
    description: "A timeless solitaire engagement ring featuring a brilliant 1-carat diamond set in 18k white gold. Perfect for proposing to your loved one.",
    price: 125000,
    category: "rings",
    subCategory: "engagement",
    material: "white-gold",
    gemstone: "diamond",
    karat: 18,
    weight: 4.2,
    images: ["/uploads/engagement1-1.jpg", "/uploads/engagement1-2.jpg"],
    featuredImage: "/uploads/engagement1-1.jpg",
    stock: 15,
    rating: 4.8,
    numberOfReviews: 42,
    featured: true,
    bestSeller: true,
    discount: 0,
    tags: ["engagement", "diamond", "wedding", "solitaire"],
    customizationAvailable: true,
    dimensions: { length: 2, width: 1.5, height: 0.8 }
  },
  {
    name: "Platinum Halo Engagement Ring",
    description: "Elegant halo-style engagement ring with a central diamond surrounded by smaller diamonds, crafted in premium platinum.",
    price: 185000,
    category: "rings",
    subCategory: "engagement",
    material: "platinum",
    gemstone: "diamond",
    karat: null,
    weight: 5.8,
    images: ["/uploads/engagement2-1.jpg", "/uploads/engagement2-2.jpg"],
    featuredImage: "/uploads/engagement2-1.jpg",
    stock: 8,
    rating: 4.9,
    numberOfReviews: 28,
    featured: true,
    bestSeller: true,
    discount: 10,
    tags: ["halo", "platinum", "luxury", "bridal"],
    customizationAvailable: true,
    dimensions: { length: 2.2, width: 1.8, height: 1 }
  },

  // Wedding Rings
  {
    name: "Classic Gold Wedding Band",
    description: "Simple yet elegant 22k gold wedding band for him or her. A symbol of eternal love and commitment.",
    price: 45000,
    category: "rings",
    subCategory: "wedding",
    material: "gold",
    gemstone: "none",
    karat: 22,
    weight: 3.5,
    images: ["/uploads/wedding1-1.jpg", "/uploads/wedding1-2.jpg"],
    featuredImage: "/uploads/wedding1-1.jpg",
    stock: 25,
    rating: 4.6,
    numberOfReviews: 56,
    featured: false,
    bestSeller: true,
    discount: 5,
    tags: ["wedding", "band", "gold", "simple"],
    customizationAvailable: true,
    dimensions: { length: 2, width: 0.5, height: 0.5 }
  },

  // Necklaces
  {
    name: "Sapphire Pendant Necklace",
    description: "Exquisite blue sapphire pendant set in rose gold with diamond accents, hanging from a delicate chain.",
    price: 75000,
    category: "necklaces",
    subCategory: "fashion",
    material: "rose-gold",
    gemstone: "sapphire",
    karat: 18,
    weight: 8.2,
    images: ["/uploads/necklace1-1.jpg", "/uploads/necklace1-2.jpg"],
    featuredImage: "/uploads/necklace1-1.jpg",
    stock: 12,
    rating: 4.7,
    numberOfReviews: 34,
    featured: true,
    bestSeller: false,
    newArrival: true,
    discount: 0,
    tags: ["pendant", "sapphire", "rose-gold", "statement"],
    customizationAvailable: false,
    dimensions: { length: 4, width: 2, height: 0.5 }
  },
  {
    name: "Diamond Tennis Necklace",
    description: "Luxurious tennis necklace with continuous line of brilliant diamonds, perfect for special occasions.",
    price: 250000,
    category: "necklaces",
    subCategory: "diamond",
    material: "white-gold",
    gemstone: "diamond",
    karat: 18,
    weight: 15.5,
    images: ["/uploads/necklace2-1.jpg", "/uploads/necklace2-2.jpg"],
    featuredImage: "/uploads/necklace2-1.jpg",
    stock: 5,
    rating: 5.0,
    numberOfReviews: 18,
    featured: true,
    bestSeller: false,
    discount: 15,
    tags: ["diamond", "tennis", "luxury", "evening"],
    customizationAvailable: false,
    dimensions: { length: 16, width: 0.3, height: 0.2 }
  },

  // Earrings
  {
    name: "Pearl Drop Earrings",
    description: "Elegant freshwater pearl drop earrings with diamond accents, set in 18k yellow gold.",
    price: 68000,
    category: "earrings",
    subCategory: "fashion",
    material: "gold",
    gemstone: "pearl",
    karat: 18,
    weight: 6.4,
    images: ["/uploads/earrings1-1.jpg", "/uploads/earrings1-2.jpg"],
    featuredImage: "/uploads/earrings1-1.jpg",
    stock: 20,
    rating: 4.5,
    numberOfReviews: 41,
    featured: false,
    bestSeller: true,
    newArrival: true,
    discount: 0,
    tags: ["pearl", "drop", "classic", "elegant"],
    customizationAvailable: false,
    dimensions: { length: 3, width: 1, height: 0.5 }
  },
  {
    name: "Diamond Stud Earrings",
    description: "Timeless diamond stud earrings featuring 0.5-carat diamonds each, perfect for everyday wear.",
    price: 95000,
    category: "earrings",
    subCategory: "diamond",
    material: "platinum",
    gemstone: "diamond",
    karat: null,
    weight: 4.8,
    images: ["/uploads/earrings2-1.jpg", "/uploads/earrings2-2.jpg"],
    featuredImage: "/uploads/earrings2-1.jpg",
    stock: 18,
    rating: 4.8,
    numberOfReviews: 63,
    featured: true,
    bestSeller: true,
    discount: 8,
    tags: ["stud", "diamond", "everyday", "simple"],
    customizationAvailable: true,
    dimensions: { length: 0.8, width: 0.8, height: 0.5 }
  },

  // Bracelets
  {
    name: "Gold Charm Bracelet",
    description: "Delicate gold bracelet with custom charm options, perfect for personalization and gifting.",
    price: 55000,
    category: "bracelets",
    subCategory: "fashion",
    material: "gold",
    gemstone: "none",
    karat: 18,
    weight: 7.2,
    images: ["/uploads/bracelet1-1.jpg", "/uploads/bracelet1-2.jpg"],
    featuredImage: "/uploads/bracelet1-1.jpg",
    stock: 22,
    rating: 4.4,
    numberOfReviews: 29,
    featured: false,
    bestSeller: false,
    newArrival: true,
    discount: 12,
    tags: ["charm", "personalized", "gift", "delicate"],
    customizationAvailable: true,
    dimensions: { length: 7, width: 0.3, height: 0.3 }
  },
  {
    name: "Diamond Bangle Bracelet",
    description: "Stunning diamond-encrusted bangle bracelet in white gold, a statement piece for any occasion.",
    price: 185000,
    category: "bracelets",
    subCategory: "diamond",
    material: "white-gold",
    gemstone: "diamond",
    karat: 18,
    weight: 12.5,
    images: ["/uploads/bracelet2-1.jpg", "/uploads/bracelet2-2.jpg"],
    featuredImage: "/uploads/bracelet2-1.jpg",
    stock: 7,
    rating: 4.9,
    numberOfReviews: 15,
    featured: true,
    bestSeller: false,
    discount: 0,
    tags: ["bangle", "diamond", "statement", "luxury"],
    customizationAvailable: false,
    dimensions: { length: 6.5, width: 1, height: 1 }
  },

  // Silver Collection
  {
    name: "Silver Filigree Ring",
    description: "Intricate silver filigree work ring with floral patterns, showcasing traditional craftsmanship.",
    price: 12000,
    category: "rings",
    subCategory: "fashion",
    material: "silver",
    gemstone: "none",
    karat: null,
    weight: 6.8,
    images: ["/uploads/silver1-1.jpg", "/uploads/silver1-2.jpg"],
    featuredImage: "/uploads/silver1-1.jpg",
    stock: 35,
    rating: 4.3,
    numberOfReviews: 48,
    featured: false,
    bestSeller: true,
    discount: 0,
    tags: ["silver", "filigree", "traditional", "handmade"],
    customizationAvailable: false,
    dimensions: { length: 2, width: 1.2, height: 0.8 }
  },

  // New Arrivals
  {
    name: "Emerald and Diamond Cocktail Ring",
    description: "Bold cocktail ring featuring a large emerald surrounded by diamonds, set in yellow gold.",
    price: 145000,
    category: "rings",
    subCategory: "fashion",
    material: "gold",
    gemstone: "emerald",
    karat: 18,
    weight: 9.5,
    images: ["/uploads/cocktail1-1.jpg", "/uploads/cocktail1-2.jpg"],
    featuredImage: "/uploads/cocktail1-1.jpg",
    stock: 6,
    rating: 4.7,
    numberOfReviews: 12,
    featured: false,
    bestSeller: false,
    newArrival: true,
    discount: 0,
    tags: ["cocktail", "emerald", "statement", "party"],
    customizationAvailable: false,
    dimensions: { length: 2.5, width: 2, height: 1.2 }
  },
  {
    name: "Rose Gold Diamond Necklace Set",
    description: "Complete necklace set with matching earrings, featuring delicate diamonds set in rose gold.",
    price: 225000,
    category: "necklaces",
    subCategory: "diamond",
    material: "rose-gold",
    gemstone: "diamond",
    karat: 18,
    weight: 18.2,
    images: ["/uploads/set1-1.jpg", "/uploads/set1-2.jpg"],
    featuredImage: "/uploads/set1-1.jpg",
    stock: 4,
    rating: 5.0,
    numberOfReviews: 8,
    featured: true,
    bestSeller: false,
    newArrival: true,
    discount: 0,
    tags: ["set", "rose-gold", "matching", "luxury"],
    customizationAvailable: true,
    dimensions: { length: 16, width: 2, height: 1 }
  }
];

const seedProducts = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log('Existing products removed');

    // Insert sample products
    await Product.insertMany(products);
    console.log(`${products.length} products added successfully`);

    process.exit();
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();