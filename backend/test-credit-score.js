/**
 * Test Credit Scoring Service
 * Run with: node test-credit-score.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const { calculateCreditScore, getEligibleFarmers } = require('./services/creditScoringService');
const { Farmer } = require('./models');

async function testCreditScoring() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Get all farmers
    const farmers = await Farmer.find({});
    console.log(`📊 Found ${farmers.length} farmer(s) in database\n`);

    if (farmers.length === 0) {
      console.log('No farmers found. Please register a farmer first.');
      return;
    }

    // Calculate credit score for each farmer
    for (const farmer of farmers) {
      console.log(`\n🧮 Calculating credit score for: ${farmer.firstName} ${farmer.lastName}`);
      console.log(`   Farm ID: ${farmer._id}`);
      console.log(`   County: ${farmer.county}`);
      console.log(`   Farm Size: ${farmer.farmSize || farmer.farmDetails?.farmSize || 'N/A'} acres`);
      
      try {
        const result = await calculateCreditScore(farmer._id);
        
        console.log(`\n   ✅ Credit Score Calculated:`);
        console.log(`   Score: ${result.creditScore}/100`);
        console.log(`   Risk Category: ${result.riskCategory.toUpperCase()}`);
        console.log(`   Recommendation: ${result.recommendation}`);
        console.log(`\n   Score Breakdown:`);
        console.log(`   - Farm Productivity: ${result.breakdown.farmProductivity}/100`);
        console.log(`   - Financial Behavior: ${result.breakdown.financialBehavior}/100`);
        console.log(`   - Engagement: ${result.breakdown.engagement}/100`);
        console.log(`   - Risk Factors: ${result.breakdown.riskFactors}/100`);
      } catch (error) {
        console.log(`   ❌ Error: ${error.message}`);
      }
    }

    // Get eligible farmers (score >= 50)
    console.log(`\n\n📋 Eligible Farmers (Score >= 50):`);
    const eligible = await getEligibleFarmers(50);
    
    if (eligible.length > 0) {
      eligible.forEach((farmer, index) => {
        console.log(`\n${index + 1}. ${farmer.firstName} ${farmer.lastName}`);
        console.log(`   Score: ${farmer.creditScore}/100`);
        console.log(`   Risk: ${farmer.riskCategory}`);
        console.log(`   Location: ${farmer.county}`);
      });
    } else {
      console.log('No eligible farmers found.');
    }

    console.log('\n✅ Credit scoring test completed!\n');

  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed.');
  }
}

// Run the test
testCreditScoring();
