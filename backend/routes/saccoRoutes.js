// SACCO Routes
// Purpose: Handle SACCO access to verified farmer data and loan management

import express from 'express';
import Farmer from '../models/Farmer.js';
import Loan from '../models/Loan.js';
import FarmData from '../models/FarmData.js';

const router = express.Router();

// GET /api/sacco/farmers - Get list of all verified farmers
router.get('/farmers', async (req, res) => {
  try {
    const { county, verified, minCreditScore } = req.query;
    
    let query = {};
    if (county) query.county = county;
    if (verified === 'true') query.verified = true;
    if (minCreditScore) query.creditScore = { $gte: parseInt(minCreditScore) };
    
    const farmers = await Farmer.find(query)
      .select('-__v')
      .sort({ creditScore: -1 });
    
    res.json({
      count: farmers.length,
      farmers
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch farmers', details: error.message });
  }
});

// GET /api/sacco/farmers/:id - Get detailed farmer profile
router.get('/farmers/:id', async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id);
    if (!farmer) {
      return res.status(404).json({ error: 'Farmer not found' });
    }
    
    // Get farmer's farm data and loan history
    const farmData = await FarmData.find({ farmerId: req.params.id })
      .sort({ plantingDate: -1 })
      .limit(10);
    
    const loans = await Loan.find({ farmerId: req.params.id })
      .sort({ applicationDate: -1 });
    
    res.json({
      farmer,
      farmData,
      loans,
      metrics: {
        totalLoans: loans.length,
        activeLoans: loans.filter(l => ['active', 'disbursed'].includes(l.status)).length,
        completedLoans: loans.filter(l => l.status === 'completed').length,
        defaultedLoans: loans.filter(l => l.status === 'defaulted').length,
        totalBorrowed: loans.reduce((sum, l) => sum + l.loanAmount, 0),
        totalRepaid: loans.reduce((sum, l) => sum + l.totalRepaid, 0)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch farmer details', details: error.message });
  }
});

// GET /api/sacco/dashboard - Get SACCO dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const { saccoId } = req.query;
    
    const totalFarmers = await Farmer.countDocuments();
    const verifiedFarmers = await Farmer.countDocuments({ verified: true });
    
    let loanQuery = saccoId ? { saccoId } : {};
    const loans = await Loan.find(loanQuery);
    
    const stats = {
      farmers: {
        total: totalFarmers,
        verified: verifiedFarmers,
        pending: totalFarmers - verifiedFarmers
      },
      loans: {
        total: loans.length,
        pending: loans.filter(l => l.status === 'pending').length,
        approved: loans.filter(l => l.status === 'approved').length,
        active: loans.filter(l => l.status === 'active').length,
        completed: loans.filter(l => l.status === 'completed').length,
        defaulted: loans.filter(l => l.status === 'defaulted').length
      },
      portfolio: {
        totalDisbursed: loans.reduce((sum, l) => sum + (l.status !== 'pending' && l.status !== 'rejected' ? l.loanAmount : 0), 0),
        totalRepaid: loans.reduce((sum, l) => sum + l.totalRepaid, 0),
        outstanding: loans.reduce((sum, l) => sum + (l.outstandingBalance || 0), 0)
      },
      creditScores: {
        average: Math.round((await Farmer.aggregate([
          { $group: { _id: null, avg: { $avg: '$creditScore' } } }
        ]))[0]?.avg || 0)
      }
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load dashboard', details: error.message });
  }
});

// POST /api/sacco/loans/:loanId/decision - Approve or reject loan
router.post('/loans/:loanId/decision', async (req, res) => {
  try {
    const { decision, notes, officerId, officerName } = req.body;
    
    const loan = await Loan.findById(req.params.loanId);
    if (!loan) {
      return res.status(404).json({ error: 'Loan not found' });
    }
    
    if (decision === 'approve') {
      loan.status = 'approved';
      loan.approvalDate = new Date();
      loan.approvalNotes = notes;
      loan.loanOfficer = { id: officerId, name: officerName };
    } else if (decision === 'reject') {
      loan.status = 'rejected';
      loan.rejectionReason = notes;
    }
    
    await loan.save();
    
    res.json({
      message: `Loan ${decision}d successfully`,
      loan
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process decision', details: error.message });
  }
});

// GET /api/sacco/loans - Get all loans for SACCO
router.get('/loans', async (req, res) => {
  try {
    const { saccoId, status } = req.query;
    
    let query = {};
    if (saccoId) query.saccoId = saccoId;
    if (status) query.status = status;
    
    const loans = await Loan.find(query)
      .populate('farmerId', 'name email county creditScore verified')
      .sort({ applicationDate: -1 });
    
    res.json(loans);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch loans', details: error.message });
  }
});

export default router;
