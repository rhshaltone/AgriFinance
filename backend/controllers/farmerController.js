/**
 * Farmer Controller
 * Handles all farmer-related CRUD operations
 */

const { Farmer } = require('../models');
const { validationResult } = require('express-validator');

/**
 * Create a new farmer profile
 * @route POST /api/v1/farmers
 */
exports.createFarmer = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const farmer = new Farmer(req.body);
    farmer.calculateProfileCompleteness();
    await farmer.save();

    res.status(201).json({
      success: true,
      message: 'Farmer profile created successfully',
      data: farmer
    });
  } catch (error) {
    console.error('Error creating farmer:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating farmer profile',
      error: error.message
    });
  }
};

/**
 * Get all farmers (with pagination and filters)
 * @route GET /api/v1/farmers
 */
exports.getAllFarmers = async (req, res) => {
  try {
    const { page = 1, limit = 10, county, verificationStatus } = req.query;
    
    // Build filter object
    const filter = {};
    if (county) filter.county = county;
    if (verificationStatus) filter.verificationStatus = verificationStatus;

    const farmers = await Farmer.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })
      .populate('cooperativeId', 'name county');

    const count = await Farmer.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: farmers,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      totalFarmers: count
    });
  } catch (error) {
    console.error('Error fetching farmers:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching farmers',
      error: error.message
    });
  }
};

/**
 * Get farmer by ID
 * @route GET /api/v1/farmers/:id
 */
exports.getFarmerById = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id)
      .populate('cooperativeId', 'name county');

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found'
      });
    }

    res.status(200).json({
      success: true,
      data: farmer
    });
  } catch (error) {
    console.error('Error fetching farmer:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching farmer',
      error: error.message
    });
  }
};

/**
 * Get farmer by userId (Firebase UID)
 * @route GET /api/v1/farmers/user/:userId
 */
exports.getFarmerByUserId = async (req, res) => {
  try {
    const farmer = await Farmer.findOne({ userId: req.params.userId })
      .populate('cooperativeId', 'name county');

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found'
      });
    }

    res.status(200).json({
      success: true,
      data: farmer
    });
  } catch (error) {
    console.error('Error fetching farmer:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching farmer',
      error: error.message
    });
  }
};

/**
 * Update farmer profile
 * @route PUT /api/v1/farmers/:id
 */
exports.updateFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found'
      });
    }

    farmer.calculateProfileCompleteness();
    await farmer.save();

    res.status(200).json({
      success: true,
      message: 'Farmer profile updated successfully',
      data: farmer
    });
  } catch (error) {
    console.error('Error updating farmer:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating farmer profile',
      error: error.message
    });
  }
};

/**
 * Delete farmer profile
 * @route DELETE /api/v1/farmers/:id
 */
exports.deleteFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.findByIdAndDelete(req.params.id);

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Farmer profile deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting farmer:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting farmer profile',
      error: error.message
    });
  }
};

/**
 * Update farmer verification status
 * @route PATCH /api/v1/farmers/:id/verify
 */
exports.verifyFarmer = async (req, res) => {
  try {
    const { verificationStatus, verifiedBy, verificationDocuments } = req.body;

    const farmer = await Farmer.findByIdAndUpdate(
      req.params.id,
      {
        verificationStatus,
        verifiedBy,
        verificationDate: new Date(),
        verificationDocuments
      },
      { new: true }
    );

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Farmer verification status updated',
      data: farmer
    });
  } catch (error) {
    console.error('Error verifying farmer:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating verification status',
      error: error.message
    });
  }
};

/**
 * Get farmer statistics
 * @route GET /api/v1/farmers/stats
 */
exports.getFarmerStats = async (req, res) => {
  try {
    const totalFarmers = await Farmer.countDocuments();
    const verifiedFarmers = await Farmer.countDocuments({ verificationStatus: 'verified' });
    const pendingVerification = await Farmer.countDocuments({ verificationStatus: 'pending' });
    
    // Farmers by county
    const farmersByCounty = await Farmer.aggregate([
      { $group: { _id: '$county', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalFarmers,
        verifiedFarmers,
        pendingVerification,
        farmersByCounty
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching farmer statistics',
      error: error.message
    });
  }
};
