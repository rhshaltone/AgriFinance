/**
 * Financial Partner Routes
 * API endpoints for banks and SACCOs to access credit scoring
 */

const express = require('express');
const router = express.Router();
const { Farmer, Loan } = require('../models');
const { 
  calculateCreditScore, 
  getEligibleFarmers,
  batchCalculateCreditScores 
} = require('../services/creditScoringService');
const { getMLCreditAssessment } = require('../services/mlPredictionService');

/**
 * @route   GET /api/v1/financial/applicants
 * @desc    Get pre-screened loan applicants
 * @access  Financial Partners
 * @query   minScore, maxScore, region, cropType, page, limit
 */
router.get('/applicants', async (req, res) => {
  try {
    const { 
      minScore = 50, 
      maxScore = 100, 
      region, 
      cropType,
      page = 1,
      limit = 50
    } = req.query;
    
    // Build filter
    const filter = {
      creditScore: { 
        $gte: parseInt(minScore), 
        $lte: parseInt(maxScore) 
      },
      verificationStatus: 'verified',
      accountStatus: 'active'
    };
    
    if (region) filter.county = region;
    if (cropType) filter['farmDetails.mainCrops'] = cropType;
    
    // Get eligible farmers with pagination
    const farmers = await Farmer.find(filter)
      .select('firstName lastName email phoneNumber county farmDetails creditScore riskCategory verificationStatus')
      .sort({ creditScore: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));
    
    const total = await Farmer.countDocuments(filter);
    
    res.json({
      success: true,
      data: farmers,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
    
  } catch (error) {
    console.error('Error fetching applicants:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching loan applicants',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/v1/financial/risk-assessment/:farmerId
 * @desc    Get detailed risk assessment for a specific farmer
 * @access  Financial Partners
 */
router.get('/risk-assessment/:farmerId', async (req, res) => {
  try {
    const assessment = await calculateCreditScore(req.params.farmerId);
    
    res.json({
      success: true,
      data: assessment
    });
    
  } catch (error) {
    console.error('Error generating risk assessment:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating risk assessment',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/v1/financial/ml-assessment/:farmerId
 * @desc    Get ML-based AgriFin AI Assister assessment (credit, yield, crop, anomaly)
 * @access  Financial Partners
 */
router.get('/ml-assessment/:farmerId', async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.farmerId);
    if (!farmer) {
      return res.status(404).json({ success: false, message: 'Farmer not found' });
    }
    const result = await getMLCreditAssessment(farmer);
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('Error generating ML assessment:', error);
    res.status(500).json({ success: false, message: 'Error generating ML assessment', error: error.message });
  }
});

/**
 * @route   GET /api/v1/financial/farmer-profile/:farmerId
 * @desc    Get complete farmer profile with credit history
 * @access  Financial Partners
 */
router.get('/farmer-profile/:farmerId', async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.farmerId)
      .populate('cooperativeId', 'name county')
      .select('-userId -nationalId'); // Exclude sensitive personal data
    
    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found'
      });
    }

    // Get loan history
    const loans = await Loan.find({ farmerId: req.params.farmerId })
      .select('loanAmount status applicationDate disbursementDate dueDate')
      .sort({ applicationDate: -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        profile: {
          name: `${farmer.firstName} ${farmer.lastName}`,
          email: farmer.email,
          phoneNumber: farmer.phoneNumber,
          county: farmer.county,
          farmSize: farmer.farmDetails?.farmSize || farmer.farmSize,
          crops: farmer.farmDetails?.mainCrops || farmer.cropTypes,
          verificationStatus: farmer.verificationStatus,
          cooperativeName: farmer.cooperativeId?.name
        },
        creditInfo: {
          currentScore: farmer.creditScore,
          riskCategory: farmer.riskCategory,
          scoreHistory: farmer.creditScoreHistory,
          lastUpdated: farmer.aiData?.lastCreditScoreUpdate
        },
        loanHistory: {
          total: farmer.totalLoansReceived,
          repaid: farmer.totalLoansRepaid,
          repaymentRate: farmer.repaymentRate,
          recentLoans: loans
        }
      }
    });
    
  } catch (error) {
    console.error('Error fetching farmer profile:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching farmer profile',
      error: error.message
    });
  }
});

/**
 * @route   POST /api/v1/financial/batch-assessment
 * @desc    Calculate credit scores for multiple farmers
 * @access  Financial Partners
 * @body    { farmerIds: [array of farmer IDs] }
 */
router.post('/batch-assessment', async (req, res) => {
  try {
    const { farmerIds } = req.body;
    
    if (!Array.isArray(farmerIds) || farmerIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'farmerIds array is required'
      });
    }

    if (farmerIds.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Maximum 100 farmers per batch request'
      });
    }

    const results = await batchCalculateCreditScores(farmerIds);
    
    res.json({
      success: true,
      data: results,
      count: results.length
    });
    
  } catch (error) {
    console.error('Error in batch assessment:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing batch assessment',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/v1/financial/statistics
 * @desc    Get portfolio statistics and risk distribution
 * @access  Financial Partners
 */
router.get('/statistics', async (req, res) => {
  try {
    const { region } = req.query;
    
    const filter = { verificationStatus: 'verified' };
    if (region) filter.county = region;

    // Overall stats
    const totalFarmers = await Farmer.countDocuments(filter);
    const avgScore = await Farmer.aggregate([
      { $match: filter },
      { $group: { _id: null, avgScore: { $avg: '$creditScore' } } }
    ]);

    // Risk distribution
    const lowRisk = await Farmer.countDocuments({ ...filter, riskCategory: 'low' });
    const mediumRisk = await Farmer.countDocuments({ ...filter, riskCategory: 'medium' });
    const highRisk = await Farmer.countDocuments({ ...filter, riskCategory: 'high' });

    // Regional breakdown
    const regionalStats = await Farmer.aggregate([
      { $match: filter },
      { 
        $group: { 
          _id: '$county', 
          count: { $sum: 1 },
          avgScore: { $avg: '$creditScore' },
          lowRisk: { 
            $sum: { $cond: [{ $eq: ['$riskCategory', 'low'] }, 1, 0] } 
          },
          mediumRisk: { 
            $sum: { $cond: [{ $eq: ['$riskCategory', 'medium'] }, 1, 0] } 
          },
          highRisk: { 
            $sum: { $cond: [{ $eq: ['$riskCategory', 'high'] }, 1, 0] } 
          }
        } 
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Score distribution
    const scoreRanges = await Farmer.aggregate([
      { $match: filter },
      {
        $bucket: {
          groupBy: '$creditScore',
          boundaries: [0, 25, 50, 75, 100],
          default: 'Other',
          output: {
            count: { $sum: 1 },
            farmers: { $push: { name: { $concat: ['$firstName', ' ', '$lastName'] }, score: '$creditScore' } }
          }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalFarmers,
          averageScore: avgScore[0]?.avgScore || 0,
          riskDistribution: {
            low: lowRisk,
            medium: mediumRisk,
            high: highRisk
          }
        },
        regional: regionalStats,
        scoreDistribution: scoreRanges
      }
    });
    
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/v1/financial/eligible
 * @desc    Get farmers eligible for lending based on criteria
 * @access  Financial Partners
 * @query   minScore, region, cropType, minFarmSize
 */
router.get('/eligible', async (req, res) => {
  try {
    const { 
      minScore = 50, 
      region, 
      cropType,
      minFarmSize 
    } = req.query;
    
    const filters = {};
    if (region) filters.county = region;
    if (cropType) filters['farmDetails.mainCrops'] = cropType;
    if (minFarmSize) filters['farmDetails.farmSize'] = { $gte: parseFloat(minFarmSize) };

    const eligibleFarmers = await getEligibleFarmers(parseInt(minScore), filters);
    
    res.json({
      success: true,
      data: eligibleFarmers,
      count: eligibleFarmers.length,
      criteria: {
        minScore: parseInt(minScore),
        region: region || 'All',
        cropType: cropType || 'All',
        minFarmSize: minFarmSize || 'N/A'
      }
    });
    
  } catch (error) {
    console.error('Error fetching eligible farmers:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching eligible farmers',
      error: error.message
    });
  }
});

module.exports = router;
