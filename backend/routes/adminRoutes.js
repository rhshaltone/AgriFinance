/**
 * Admin Routes
 * API endpoints for admin panel operations
 */

const express = require('express');
const router = express.Router();
const { Farmer } = require('../models');

/**
 * Get platform statistics
 * @route GET /api/admin/stats
 */
router.get('/stats', async (req, res) => {
  try {
    const farmers = await Farmer.find();
    const totalFarmers = farmers.length;
    const verifiedFarmers = farmers.filter(f => f.verificationStatus === 'verified' || f.verified === true).length;
    const pendingVerification = totalFarmers - verifiedFarmers;
    
    // Calculate average credit score
    const avgCreditScore = farmers.length > 0 
      ? farmers.reduce((sum, f) => sum + (f.creditScore || 0), 0) / farmers.length 
      : 0;
    
    // Count total loans
    const totalLoans = farmers.reduce((sum, f) => sum + (f.totalLoansReceived || 0), 0);
    
    res.json({
      totalFarmers,
      verifiedFarmers,
      pendingVerification,
      avgCreditScore: Math.round(avgCreditScore * 10) / 10,
      totalLoans,
      activeFarmers: verifiedFarmers
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get all farmers
 * @route GET /api/admin/farmers
 */
router.get('/farmers', async (req, res) => {
  try {
    const farmers = await Farmer.find().sort({ createdAt: -1 });
    
    // Format farmer data for admin panel
    const formattedFarmers = farmers.map(farmer => ({
      _id: farmer._id,
      firstName: farmer.firstName || farmer.name?.split(' ')[0] || 'N/A',
      lastName: farmer.lastName || farmer.name?.split(' ')[1] || '',
      phoneNumber: farmer.phoneNumber || farmer.phone || 'N/A',
      region: farmer.county || 'N/A',
      farmSize: farmer.farmSize || farmer.farmDetails?.farmSize || 0,
      verificationStatus: farmer.verificationStatus || (farmer.verified ? 'verified' : 'pending'),
      creditScore: farmer.creditScore || 50,
      loanHistory: farmer.activeLoans || [],
      email: farmer.email
    }));
    
    res.json(formattedFarmers);
  } catch (error) {
    console.error('Error fetching farmers:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Verify a farmer
 * @route POST /api/admin/farmers/:id/verify
 */
router.post('/farmers/:id/verify', async (req, res) => {
  try {
    const farmer = await Farmer.findByIdAndUpdate(
      req.params.id,
      {
        verificationStatus: 'verified',
        verified: true,
        'verifiedBy.verificationDate': new Date()
      },
      { new: true }
    );
    
    if (!farmer) {
      return res.status(404).json({ error: 'Farmer not found' });
    }
    
    res.json({
      success: true,
      message: 'Farmer verified successfully',
      data: farmer
    });
  } catch (error) {
    console.error('Error verifying farmer:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Delete a farmer
 * @route DELETE /api/admin/farmers/:id
 */
router.delete('/farmers/:id', async (req, res) => {
  try {
    const farmer = await Farmer.findByIdAndDelete(req.params.id);
    
    if (!farmer) {
      return res.status(404).json({ error: 'Farmer not found' });
    }
    
    res.json({
      success: true,
      message: 'Farmer deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting farmer:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
