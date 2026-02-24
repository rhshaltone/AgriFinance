// Report Routes
import express from 'express';
import Farmer from '../models/Farmer.js';
import Loan from '../models/Loan.js';

const router = express.Router();

router.get('/portfolio', async (req, res) => {
  try {
    const farmers = await Farmer.countDocuments();
    const loans = await Loan.find();
    res.json({
      totalFarmers: farmers,
      totalLoans: loans.length,
      portfolioValue: loans.reduce((sum, l) => sum + l.loanAmount, 0)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
