const { PythonShell } = require('python-shell');
const path = require('path');

/**
 * ML Prediction Service
 * Calls Python ML model for credit score predictions
 */

const ML_DIR = path.resolve(__dirname, '../ml');
const PYTHON_SCRIPT = 'predict.py';

/**
 * Predict credit score using ML model
 * @param {Object} farmerData - Farmer features
 * @returns {Promise<Object>} Prediction result
 */
async function predictCreditScore(farmerData) {
  return new Promise((resolve, reject) => {
    const options = {
      mode: 'json',
      pythonPath: 'python',
      pythonOptions: ['-u'], // unbuffered output
      scriptPath: ML_DIR,
      args: [JSON.stringify(farmerData)]
    };

    const pyshell = new PythonShell(PYTHON_SCRIPT, options);

    let result = null;

    // Receive output
    pyshell.on('message', (message) => {
      result = message;
    });

    // Handle errors
    pyshell.on('error', (err) => {
      console.error('PythonShell error:', err);
    });

    pyshell.on('stderr', (stderr) => {
      console.error('Python stderr:', stderr);
    });

    // Handle completion
    pyshell.end((err) => {
      if (err) {
        console.error('PythonShell end error:', err);
        reject(err);
      } else if (result && result.success) {
        resolve(result);
      } else if (result && result.error) {
        reject(new Error(result.error));
      } else {
        reject(new Error('No response from ML model'));
      }
    });
  });
}

/**
 * Prepare farmer data for ML prediction
 * @param {Object} farmer - Farmer document from MongoDB
 * @returns {Object} Formatted data for ML model
 */
function prepareFarmerData(farmer) {
  // Calculate repayment rate
  const totalLoans = farmer.loanHistory?.length || 0;
  const repaidLoans = farmer.loanHistory?.filter(l => l.status === 'Repaid').length || 0;
  const repayment_rate = totalLoans > 0 ? repaidLoans / totalLoans : 1.0;

  // Calculate average yield
  const yieldHistory = farmer.yieldHistory || [];
  const average_yield = yieldHistory.length > 0
    ? yieldHistory.reduce((sum, y) => sum + y, 0) / yieldHistory.length
    : 0;

  return {
    // Numeric features
    farm_size: farmer.farmSize || 0,
    crop_diversity: farmer.cropTypes?.length || 0,
    average_yield: average_yield,
    total_loans: totalLoans,
    repaid_loans: repaidLoans,
    repayment_rate: repayment_rate,
    transaction_count: farmer.transactionCount || 0,
    training_count: farmer.trainingAttendance || 0,
    advisory_compliance: farmer.advisoryCompliance || 0.5,
    account_age_months: calculateAccountAge(farmer.createdAt),
    loan_defaults: farmer.loanDefaults || 0,
    ndvi: farmer.ndvi || 0.5,
    market_price_index: 1.0,
    demand_score: 0.75,

    // Binary features
    sacco_member: farmer.saccoMembership ? 1 : 0,
    is_verified: farmer.verificationStatus === 'Verified' ? 1 : 0,

    // Categorical features
    region: farmer.region || 'Nairobi',
    crop_type: (farmer.cropTypes && farmer.cropTypes[0]) || 'maize'
  };
}

/**
 * Calculate account age in months
 * @param {Date} createdAt - Account creation date
 * @returns {number} Age in months
 */
function calculateAccountAge(createdAt) {
  if (!createdAt) return 0;
  const now = new Date();
  const created = new Date(createdAt);
  const diffMonths = (now.getFullYear() - created.getFullYear()) * 12
    + (now.getMonth() - created.getMonth());
  return Math.max(0, diffMonths);
}

/**
 * Get ML-based credit assessment for a farmer
 * @param {Object} farmer - Farmer document
 * @returns {Promise<Object>} Credit assessment
 */
async function getMLCreditAssessment(farmer) {
  try {
    // Prepare data
    const farmerData = prepareFarmerData(farmer);

    // Get prediction
    const prediction = await predictCreditScore(farmerData);

    return {
      success: true,
      method: 'ml_model',
      farmerId: farmer._id,
      farmerName: `${farmer.firstName} ${farmer.lastName}`,
      creditScore: prediction.prediction.creditScore,
      riskCategory: prediction.prediction.riskCategory,
      recommendation: prediction.prediction.recommendation,
      confidence: prediction.prediction.confidence,
      modelVersion: prediction.prediction.modelVersion,
      topFactors: prediction.topFactors,
      calculatedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('ML Prediction Error:', error.message);
    throw error;
  }
}

/**
 * Check if ML model is available
 * @returns {Promise<boolean>} True if model is available
 */
async function isMLModelAvailable() {
  try {
    const testData = {
      farm_size: 5,
      crop_diversity: 2,
      average_yield: 1.5,
      total_loans: 1,
      repaid_loans: 1,
      repayment_rate: 1.0,
      transaction_count: 10,
      training_count: 3,
      advisory_compliance: 0.7,
      account_age_months: 12,
      loan_defaults: 0,
      ndvi: 0.6,
      market_price_index: 1.0,
      demand_score: 0.75,
      sacco_member: 1,
      is_verified: 1,
      region: 'Nakuru',
      crop_type: 'maize'
    };

    await predictCreditScore(testData);
    return true;
  } catch (error) {
    console.error('ML Model not available:', error.message);
    return false;
  }
}

module.exports = {
  predictCreditScore,
  prepareFarmerData,
  getMLCreditAssessment,
  isMLModelAvailable
};
