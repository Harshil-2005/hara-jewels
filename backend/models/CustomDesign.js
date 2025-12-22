const mongoose = require('mongoose');

const customDesignSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  designNumber: {
    type: String,
    required: true,
    unique: true
  },
  jewelryType: {
    type: String,
    required: true,
    enum: ['ring', 'necklace', 'earrings', 'bracelet', 'pendant']
  },
  metalType: {
    type: String,
    required: true,
    enum: ['gold', 'silver', 'platinum', 'rose-gold', 'white-gold']
  },
  karat: {
    type: Number,
    required: true,
    enum: [10, 14, 18, 22, 24]
  },
  gemstones: [{
    type: {
      type: String,
      enum: ['diamond', 'ruby', 'sapphire', 'emerald', 'pearl', 'other']
    },
    size: Number, // in carats
    color: String,
    clarity: String,
    quantity: Number
  }],
  designDescription: {
    type: String,
    required: true,
    maxlength: 1000
  },
  referenceImages: [{
    type: String
  }],
  budgetRange: {
    min: {
      type: Number,
      required: true
    },
    max: {
      type: Number,
      required: true
    }
  },
  timeline: {
    type: String,
    enum: ['urgent', '2-weeks', '1-month', 'flexible']
  },
  ringSize: {
    type: Number, // in US size
    min: 3,
    max: 13
  },
  engravings: {
    text: String,
    fontStyle: String,
    location: String
  },
  status: {
    type: String,
    enum: ['submitted', 'reviewing', 'quoting', 'accepted', 'in-production', 'completed', 'cancelled'],
    default: 'submitted'
  },
  quotes: [{
    estimatedPrice: Number,
    productionTime: Number, // in days
    notes: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  finalQuote: {
    price: Number,
    productionTime: Number,
    acceptedAt: Date
  },
  communication: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    message: String,
    attachments: [String],
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Generate design number before saving
customDesignSchema.pre('save', function(next) {
  if (this.isNew) {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(1000 + Math.random() * 9000);
    this.designNumber = `CST${year}${month}${day}${random}`;
  }
  next();
});

module.exports = mongoose.model('CustomDesign', customDesignSchema);    