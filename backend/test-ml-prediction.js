/**
 * Test ML Prediction Service
 */

const mlService = require('./services/mlPredictionService');

console.log('🤖 Testing ML Prediction Service\n');

async function testMLPrediction() {
  // Test 1: Check if model is available
  console.log('Test 1: Checking if ML model is available...');
  const isAvailable = await mlService.isMLModelAvailable();
  console.log(`✓ ML Model available: ${isAvailable ? 'YES ✅' : 'NO ❌'}\n`);
  
  if (!isAvailable) {
    console.log('❌ ML Model not available. Make sure you have:');
    console.log('   1. Trained the model (run: cd ml && python train_model.py)');
    console.log('   2. Python installed with required packages');
    return;
  }
  
  // Test 2: Predict with good farmer profile
  console.log('Test 2: Predicting credit score for GOOD farmer...');
  const goodFarmer = {
    farm_size: 10,
    crop_diversity: 3,
    average_yield: 2.5,
    total_loans: 3,
    repaid_loans: 3,
    repayment_rate: 1.0,
    transaction_count: 30,
    training_count: 10,
    advisory_compliance: 0.9,
    account_age_months: 24,
    loan_defaults: 0,
    ndvi: 0.75,
    market_price_index: 1.1,
    demand_score: 1.0,
    sacco_member: 1,
    is_verified: 1,
    region: 'Nakuru',
    crop_type: 'maize'
  };
  
  const goodResult = await mlService.predictCreditScore(goodFarmer);
  console.log('✓ Prediction Results:');
  console.log(`  Credit Score: ${goodResult.prediction.creditScore}`);
  console.log(`  Risk Category: ${goodResult.prediction.riskCategory.toUpperCase()}`);
  console.log(`  Recommendation: ${goodResult.prediction.recommendation}`);
  console.log(`  Confidence: ${goodResult.prediction.confidence.toUpperCase()}`);
  console.log('  Top Factors:');
  goodResult.topFactors.forEach((factor, i) => {
    console.log(`    ${i + 1}. ${factor.feature}: ${factor.value} (${factor.importance}% importance)`);
  });
  
  // Test 3: Predict with poor farmer profile
  console.log('\nTest 3: Predicting credit score for RISKY farmer...');
  const riskyFarmer = {
    farm_size: 2,
    crop_diversity: 1,
    average_yield: 0.8,
    total_loans: 5,
    repaid_loans: 2,
    repayment_rate: 0.4,
    transaction_count: 5,
    training_count: 1,
    advisory_compliance: 0.3,
    account_age_months: 6,
    loan_defaults: 2,
    ndvi: 0.3,
    market_price_index: 0.9,
    demand_score: 0.5,
    sacco_member: 0,
    is_verified: 0,
    region: 'Mombasa',
    crop_type: 'beans'
  };
  
  const riskyResult = await mlService.predictCreditScore(riskyFarmer);
  console.log('✓ Prediction Results:');
  console.log(`  Credit Score: ${riskyResult.prediction.creditScore}`);
  console.log(`  Risk Category: ${riskyResult.prediction.riskCategory.toUpperCase()}`);
  console.log(`  Recommendation: ${riskyResult.prediction.recommendation}`);
  console.log(`  Confidence: ${riskyResult.prediction.confidence.toUpperCase()}`);
  console.log('  Top Factors:');
  riskyResult.topFactors.forEach((factor, i) => {
    console.log(`    ${i + 1}. ${factor.feature}: ${factor.value} (${factor.importance}% importance)`);
  });
  
  // Test 4: Predict with average farmer
  console.log('\nTest 4: Predicting credit score for AVERAGE farmer...');
  const avgFarmer = {
    farm_size: 5,
    crop_diversity: 2,
    average_yield: 1.5,
    total_loans: 2,
    repaid_loans: 2,
    repayment_rate: 1.0,
    transaction_count: 15,
    training_count: 5,
    advisory_compliance: 0.6,
    account_age_months: 12,
    loan_defaults: 0,
    ndvi: 0.5,
    market_price_index: 1.0,
    demand_score: 0.75,
    sacco_member: 1,
    is_verified: 0,
    region: 'Eldoret',
    crop_type: 'wheat'
  };
  
  const avgResult = await mlService.predictCreditScore(avgFarmer);
  console.log('✓ Prediction Results:');
  console.log(`  Credit Score: ${avgResult.prediction.creditScore}`);
  console.log(`  Risk Category: ${avgResult.prediction.riskCategory.toUpperCase()}`);
  console.log(`  Recommendation: ${avgResult.prediction.recommendation}`);
  console.log(`  Confidence: ${avgResult.prediction.confidence.toUpperCase()}`);
  
  console.log('\n' + '='.repeat(60));
  console.log('✅ All ML prediction tests passed!');
  console.log('='.repeat(60));
  console.log('\n📊 Summary:');
  console.log(`   Good Farmer: ${goodResult.prediction.creditScore} (${goodResult.prediction.riskCategory})`);
  console.log(`   Risky Farmer: ${riskyResult.prediction.creditScore} (${riskyResult.prediction.riskCategory})`);
  console.log(`   Average Farmer: ${avgResult.prediction.creditScore} (${avgResult.prediction.riskCategory})`);
  console.log('\n🎯 Next step: Integrate ML predictions into your credit scoring API');
}

// Run tests
testMLPrediction().catch(error => {
  console.error('\n❌ Test failed:', error.message);
  process.exit(1);
});
