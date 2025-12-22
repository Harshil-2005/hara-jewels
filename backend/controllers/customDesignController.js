const CustomDesign = require('../models/CustomDesign');
const User = require('../models/User');
const asyncHandler = require('express-async-handler');
const { validationResult } = require('express-validator');
const sendEmail = require('../utils/emailService');

// @desc    Submit custom design request
// @route   POST /api/custom-designs
// @access  Private
const submitCustomDesign = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array()[0].msg);
  }

  const {
    jewelryType,
    metalType,
    karat,
    gemstones,
    designDescription,
    referenceImages,
    budgetRange,
    timeline,
    ringSize,
    engravings
  } = req.body;

  const design = await CustomDesign.create({
    user: req.user._id,
    jewelryType,
    metalType,
    karat,
    gemstones,
    designDescription,
    referenceImages,
    budgetRange,
    timeline,
    ringSize,
    engravings,
    status: 'submitted'
  });

  // Send confirmation email to user
  const user = await User.findById(req.user._id);
  const message = `
    Dear ${user.name},

    Thank you for submitting your custom jewelry design request to Hara Jewels!

    Design Request Details:
    - Design Number: ${design.designNumber}
    - Jewelry Type: ${jewelryType}
    - Metal Type: ${metalType}
    - Karat: ${karat}
    - Timeline: ${timeline}

    Our design team will review your request within 24-48 hours and contact you with initial ideas and a quote.

    You can track your design request status by logging into your account.

    Best regards,
    Hara Jewels Design Team
  `;

  await sendEmail({
    email: user.email,
    subject: 'Custom Design Request Received - Hara Jewels',
    message
  });

  res.status(201).json(design);
});

// @desc    Get user's custom designs
// @route   GET /api/custom-designs/my-designs
// @access  Private
const getMyDesigns = asyncHandler(async (req, res) => {
  const designs = await CustomDesign.find({ user: req.user._id })
    .sort({ createdAt: -1 });

  res.json(designs);
});

// @desc    Get design by ID
// @route   GET /api/custom-designs/:id
// @access  Private
const getDesignById = asyncHandler(async (req, res) => {
  const design = await CustomDesign.findById(req.params.id);

  if (!design) {
    res.status(404);
    throw new Error('Design not found');
  }

  // Check if user is authorized to view this design
  if (design.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('Not authorized to view this design');
  }

  res.json(design);
});

// @desc    Get all designs (admin)
// @route   GET /api/custom-designs
// @access  Private/Admin
const getAllDesigns = asyncHandler(async (req, res) => {
  const pageSize = 10;
  const page = Number(req.query.page) || 1;
  const status = req.query.status;

  let filter = {};
  if (status) {
    filter.status = status;
  }

  const count = await CustomDesign.countDocuments(filter);
  const designs = await CustomDesign.find(filter)
    .populate('user', 'name email phone')
    .sort({ createdAt: -1 })
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({
    designs,
    page,
    pages: Math.ceil(count / pageSize),
    total: count
  });
});

// @desc    Update design status
// @route   PUT /api/custom-designs/:id/status
// @access  Private/Admin
const updateDesignStatus = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;
  const design = await CustomDesign.findById(req.params.id);

  if (!design) {
    res.status(404);
    throw new Error('Design not found');
  }

  if (status) {
    design.status = status;
    design.updatedAt = Date.now();
  }

  if (notes) {
    design.notes = notes;
  }

  const updatedDesign = await design.save();

  // Notify user of status change
  const user = await User.findById(design.user);
  const message = `
    Dear ${user.name},

    Your custom design (${design.designNumber}) status has been updated to: ${status}.

    ${notes ? `Notes from our team: ${notes}` : ''}

    You can view the updated status by logging into your account.

    Best regards,
    Hara Jewels Design Team
  `;

  await sendEmail({
    email: user.email,
    subject: `Custom Design Status Update - ${design.designNumber}`,
    message
  });

  res.json(updatedDesign);
});

// @desc    Submit quote for design
// @route   POST /api/custom-designs/:id/quote
// @access  Private/Admin
const submitQuote = asyncHandler(async (req, res) => {
  const { estimatedPrice, productionTime, notes } = req.body;
  const design = await CustomDesign.findById(req.params.id);

  if (!design) {
    res.status(404);
    throw new Error('Design not found');
  }

  if (!estimatedPrice || !productionTime) {
    res.status(400);
    throw new Error('Please provide estimated price and production time');
  }

  design.quotes.push({
    estimatedPrice,
    productionTime,
    notes
  });

  design.status = 'quoting';
  design.updatedAt = Date.now();

  const updatedDesign = await design.save();

  // Notify user
  const user = await User.findById(design.user);
  const message = `
    Dear ${user.name},

    We have prepared a quote for your custom design (${design.designNumber}):

    Estimated Price: ₹${estimatedPrice}
    Production Time: ${productionTime} days
    ${notes ? `Notes: ${notes}` : ''}

    Please log into your account to review and accept the quote.

    Best regards,
    Hara Jewels Design Team
  `;

  await sendEmail({
    email: user.email,
    subject: `Quote Ready for Design ${design.designNumber}`,
    message
  });

  res.json(updatedDesign);
});

// @desc    Accept quote
// @route   PUT /api/custom-designs/:id/accept-quote
// @access  Private
const acceptQuote = asyncHandler(async (req, res) => {
  const { quoteIndex } = req.body;
  const design = await CustomDesign.findById(req.params.id);

  if (!design) {
    res.status(404);
    throw new Error('Design not found');
  }

  // Check if user owns the design
  if (design.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to accept this quote');
  }

  if (!design.quotes[quoteIndex]) {
    res.status(400);
    throw new Error('Quote not found');
  }

  const quote = design.quotes[quoteIndex];
  design.finalQuote = {
    price: quote.estimatedPrice,
    productionTime: quote.productionTime,
    acceptedAt: Date.now()
  };

  design.status = 'accepted';
  design.updatedAt = Date.now();

  const updatedDesign = await design.save();

  // Notify admin
  const adminMessage = `
    Design ${design.designNumber} quote has been accepted by the customer.

    Accepted Price: ₹${quote.estimatedPrice}
    Production Time: ${quote.productionTime} days

    Please proceed with production.
  `;

  await sendEmail({
    email: process.env.SMTP_EMAIL,
    subject: `Quote Accepted - Design ${design.designNumber}`,
    message: adminMessage
  });

  res.json(updatedDesign);
});

// @desc    Add communication message
// @route   POST /api/custom-designs/:id/communicate
// @access  Private
const addCommunication = asyncHandler(async (req, res) => {
  const { message, attachments } = req.body;
  const design = await CustomDesign.findById(req.params.id);

  if (!design) {
    res.status(404);
    throw new Error('Design not found');
  }

  // Check if user is authorized
  if (design.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('Not authorized to communicate on this design');
  }

  if (!message) {
    res.status(400);
    throw new Error('Message is required');
  }

  design.communication.push({
    user: req.user._id,
    message,
    attachments
  });

  design.updatedAt = Date.now();
  const updatedDesign = await design.save();

  // Notify the other party
  const recipientId = req.user.role === 'admin' ? design.user : null; // In production, notify admin
  if (recipientId) {
    const recipient = await User.findById(recipientId);
    if (recipient) {
      const notificationMessage = `
        New message regarding your custom design ${design.designNumber}:

        ${message}

        Please log into your account to view and respond.
      `;

      await sendEmail({
        email: recipient.email,
        subject: `New Message - Design ${design.designNumber}`,
        message: notificationMessage
      });
    }
  }

  res.json(updatedDesign);
});

// @desc    Get design statistics
// @route   GET /api/custom-designs/stats
// @access  Private/Admin
const getDesignStats = asyncHandler(async (req, res) => {
  const stats = await CustomDesign.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);

  const total = await CustomDesign.countDocuments();
  const revenue = await CustomDesign.aggregate([
    {
      $match: { status: 'completed' }
    },
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: '$finalQuote.price' }
      }
    }
  ]);

  res.json({
    statusStats: stats,
    totalDesigns: total,
    totalRevenue: revenue[0]?.totalRevenue || 0
  });
});

module.exports = {
  submitCustomDesign,
  getMyDesigns,
  getDesignById,
  getAllDesigns,
  updateDesignStatus,
  submitQuote,
  acceptQuote,
  addCommunication,
  getDesignStats
};