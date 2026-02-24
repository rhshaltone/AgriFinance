/**
 * Credit Scoring Service
 * Calculates farmer creditworthiness using AI-driven algorithms
 */

const { Farmer, Loan, FarmData, Transaction } = require('../models');

/**
 * Calculate credit score for a farmer
 * Uses rule-based algorithm (will be replaced with ML model later)
 */
async function calculateCreditScore(farmerId) {
  try {
    // Fetch farmer data with related records
    const farmer = await Farmer.findById(farmerId)
      .populate('cooperativeId')
      .populate('activeLoans');
    
    if (!farmer) {
      throw new Error('Farmer not found');
    }

    // Fetch related data
    const loans = await Loan.find({ farmerId: farmer._id });
    const farmData = await FarmData.find({ farmerId: farmer._id });
    const transactions = await Transaction.find({ farmerId: farmer._id });

    // Calculate component scores
    const scores = {
      farmProductivity: calculateFarmProductivityScore(farmer, farmData),
      financialBehavior: calculateFinancialBehaviorScore(farmer, loans, transactions),
      engagement: calculateEngagementScore(farmer),
      riskFactors: calculateRiskScore(farmer, loans)
    };

    // Weighted average
    const weights = {
      farmProductivity: 0.35,
      financialBehavior: 0.35,
      engagement: 0.15,
      riskFactors: 0.15
    };

    const finalScore = Math.round(
      (scores.farmProductivity * weights.farmProductivity) +
      (scores.financialBehavior * weights.financialBehavior) +
      (scores.engagement * weights.engagement) +
      (scores.riskFactors * weights.riskFactors)
    );

    // Determine risk category
    const riskCategory = getRiskCategory(finalScore);
    const recommendation = getRecommendation(finalScore);

    // Update farmer record
    farmer.creditScore = finalScore;
    farmer.riskCategory = riskCategory;
    farmer.creditScoreHistory.push({
      score: finalScore,
      calculatedAt: new Date(),
      factors: {
        yieldScore: scores.farmProductivity,
        financialScore: scores.financialBehavior,
        engagementScore: scores.engagement,
        riskScore: scores.riskFactors
      }
    });
    farmer.aiData.lastCreditScoreUpdate = new Date();
    
    await farmer.save();

    return {
      farmerId: farmer._id,
      farmerName: `${farmer.firstName} ${farmer.lastName}`,
      creditScore: finalScore,
      riskCategory,
      recommendation,
      breakdown: scores,
      updatedAt: new Date()
    };

  } catch (error) {
    console.error('Credit scoring error:', error);
    throw error;
  }
}

/**
 * Farm Productivity Score (0-100)
 * Based on: farm size, yield history, crop diversity
 */
function calculateFarmProductivityScore(farmer, farmData) {
  let score = 50; // Base score

  // Farm size factor (0-20 points)
  const farmSize = farmer.farmDetails?.farmSize || farmer.farmSize || 0;
  if (farmSize > 0) {
    score += Math.min(farmSize * 2, 20); // Up to 20 points
  }

  // Yield history (0-30 points)
  if (farmer.aiData?.yieldHistory && farmer.aiData.yieldHistory.length > 0) {
    const avgYield = farmer.aiData.yieldHistory.reduce((sum, y) => sum + (y.yieldPerAcre || 0), 0) 
                     / farmer.aiData.yieldHistory.length;
    score += Math.min(avgYield * 5, 30);
  } else if (farmData && farmData.length > 0) {
    // Use FarmData records if available
    score += 15; // Bonus for having farm records
  }

  // Crop diversity (0-10 points)
  const crops = farmer.farmDetails?.mainCrops || farmer.cropTypes || [];
  if (crops.length > 0) {
    score += Math.min(crops.length * 3, 10);
  }

  return Math.min(Math.max(score, 0), 100);
}

/**
 * Financial Behavior Score (0-100)
 * Based on: loan repayment, transaction history, SACCO membership
 */
function calculateFinancialBehaviorScore(farmer, loans, transactions) {
  let score = 50; // Base score

  // Repayment rate (0-40 points)
  if (farmer.totalLoansReceived > 0) {
    const repaymentRate = (farmer.totalLoansRepaid / farmer.totalLoansReceived) * 100;
    score += (repaymentRate / 100) * 40;
  } else {
    // No loan history = neutral (keep base score)
    score += 10; // Small bonus for clean record
  }

  // Transaction activity (0-25 points)
  const transactionCount = transactions?.length || farmer.aiData?.transactionCount || 0;
  if (transactionCount > 0) {
    score += Math.min(transactionCount / 5, 25);
  }

  // SACCO membership (0-15 points)
  if (farmer.cooperativeId) {
    score += 15;
  }

  // Active loans status (0-20 points)
  if (loans && loans.length > 0) {
    const activeLoans = loans.filter(l => l.status === 'active');
    const overdueLoans = loans.filter(l => l.status === 'defaulted' || l.status === 'overdue');
    
    if (overdueLoans.length === 0) {
      score += 20; // No overdue loans
    } else {
      score -= overdueLoans.length * 10; // Penalty for overdue
    }
  }

  return Math.min(Math.max(score, 0), 100);
}

/**
 * Engagement Score (0-100)
 * Based on: training attendance, advisory compliance
 */
function calculateEngagementScore(farmer) {
  let score = 50; // Base score

  // Training attendance (0-50 points)
  if (farmer.aiData?.trainingAttendance) {
    const { total, completed } = farmer.aiData.trainingAttendance;
    if (total > 0) {
      const attendanceRate = (completed / total) * 100;
      score += (attendanceRate / 100) * 50;
    }
  }

  // Advisory compliance (0-50 points)
  if (farmer.aiData?.advisoryCompliance) {
    score += (farmer.aiData.advisoryCompliance / 100) * 50;
  }

  return Math.min(Math.max(score, 0), 100);
}

/**
 * Risk Score (0-100) - Lower risk = higher score
 * Based on: verification status, account age, loan defaults
 */
function calculateRiskScore(farmer, loans) {
  let score = 50; // Base score

  // Verification status (0-30 points)
  if (farmer.verificationStatus === 'verified') {
    score += 30;
  } else if (farmer.verificationStatus === 'pending') {
    score += 10;
  }

  // Account age (0-20 points)
  const accountAge = Math.floor((Date.now() - new Date(farmer.registrationDate)) / (1000 * 60 * 60 * 24));
  if (accountAge > 0) {
    score += Math.min(accountAge / 18, 20); // Up to 20 points for accounts > 1 year
  }

  // Loan default history (0-30 points or penalty)
  if (loans && loans.length > 0) {
    const defaultedLoans = loans.filter(l => l.status === 'defaulted').length;
    if (defaultedLoans === 0) {
      score += 30; // No defaults
    } else {
      score -= defaultedLoans * 15; // Penalty for defaults
    }
  } else {
    score += 20; // Bonus for no loan history
  }

  return Math.min(Math.max(score, 0), 100);
}

/**
 * Get risk category from score
 */
function getRiskCategory(score) {
  if (score >= 75) return 'low';
  if (score >= 50) return 'medium';
  return 'high';
}

/**
 * Get lending recommendation
 */
function getRecommendation(score) {
  if (score >= 75) return 'Auto-approve - Low risk';
  if (score >= 60) return 'Approve with standard terms';
  if (score >= 50) return 'Manual review recommended';
  if (score >= 35) return 'Approve with higher interest rate';
  return 'Decline or require collateral';
}

/**
 * Batch calculate credit scores for multiple farmers
 */
async function batchCalculateCreditScores(farmerIds) {
  const results = [];
  
  for (const farmerId of farmerIds) {
    try {
      const result = await calculateCreditScore(farmerId);
      results.push(result);
    } catch (error) {
      results.push({
        farmerId,
        error: error.message
      });
    }
  }
  
  return results;
}

/**
 * Get farmers eligible for loans based on credit score
 */
async function getEligibleFarmers(minScore = 50, filters = {}) {
  try {
    const query = {
      creditScore: { $gte: minScore },
      verificationStatus: 'verified',
      accountStatus: 'active',
      ...filters
    };

    const farmers = await Farmer.find(query)
      .select('firstName lastName email phoneNumber county farmDetails creditScore riskCategory')
      .sort({ creditScore: -1 })
      .limit(100);

    return farmers;
  } catch (error) {
    console.error('Error fetching eligible farmers:', error);
    throw error;
  }
}

module.exports = {
  calculateCreditScore,
  batchCalculateCreditScores,
  getEligibleFarmers,
  getRiskCategory,
  getRecommendation
};
