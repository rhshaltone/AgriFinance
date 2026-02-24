/**
 * Test Script for External API Services
 * Tests FAO, Kenya Market, and Satellite/NDVI services
 */

const faoService = require('./services/faoService');
const kenyaMarketService = require('./services/kenyaMarketService');
const satelliteService = require('./services/satelliteService');

console.log('🌍 Testing External API Services\n');
console.log('=' .repeat(60));

async function testFAOService() {
  console.log('\n📊 1. FAO SERVICE - Testing...\n');
  
  try {
    // Test 1: Get producer price for maize
    console.log('Test 1.1: Get Maize Producer Price');
    const maizePrice = await faoService.getProducerPrice('maize', 2024);
    console.log(`✓ Maize price: $${maizePrice.data.price}/${maizePrice.data.unit}`);
    console.log(`  Source: ${maizePrice.source}`);
    
    // Test 2: Get batch prices
    console.log('\nTest 1.2: Get Batch Prices (Maize, Beans, Wheat)');
    const batchPrices = await faoService.getBatchPrices(['maize', 'beans', 'wheat']);
    console.log(`✓ Retrieved ${batchPrices.count} crop prices`);
    batchPrices.data.forEach(crop => {
      console.log(`  - ${crop.crop}: $${crop.price}/${crop.unit}`);
    });
    
    // Test 3: Analyze price trend
    console.log('\nTest 1.3: Analyze Maize Price Trend');
    const trend = await faoService.analyzePriceTrend('maize');
    console.log(`✓ Trend: ${trend.trend} (${trend.percentChange}% change)`);
    console.log(`  Current price: $${trend.currentPrice}/${trend.unit}`);
    
    console.log('\n✅ FAO Service: All tests passed!');
  } catch (error) {
    console.error('❌ FAO Service Error:', error.message);
  }
}

async function testKenyaMarketService() {
  console.log('\n=' .repeat(60));
  console.log('\n🇰🇪 2. KENYA MARKET SERVICE - Testing...\n');
  
  try {
    // Test 1: Get market prices for Nakuru
    console.log('Test 2.1: Get Nakuru Market Prices');
    const nakuruPrices = await kenyaMarketService.getMarketPrices('nakuru');
    console.log(`✓ Market: ${nakuruPrices.data.market}, Region: ${nakuruPrices.data.region}`);
    console.log(`  Date: ${nakuruPrices.data.date}`);
    console.log('  Prices:');
    nakuruPrices.data.prices.slice(0, 3).forEach(p => {
      console.log(`    ${p.crop}: KES ${p.buyingPrice} - ${p.sellingPrice} (${p.unit})`);
    });
    
    // Test 2: Get specific crop price
    console.log('\nTest 2.2: Get Maize Price in Nairobi');
    const maizeNairobi = await kenyaMarketService.getCropPrice('maize', 'nairobi');
    console.log(`✓ Maize in ${maizeNairobi.data.market}:`);
    console.log(`  Buying: KES ${maizeNairobi.data.buyingPrice}`);
    console.log(`  Selling: KES ${maizeNairobi.data.sellingPrice}`);
    console.log(`  Average: KES ${maizeNairobi.data.averagePrice}`);
    
    // Test 3: Compare prices across markets
    console.log('\nTest 2.3: Compare Maize Prices Across Markets');
    const comparison = await kenyaMarketService.comparePricesAcrossMarkets('maize');
    console.log(`✓ Compared ${comparison.count} markets`);
    console.log(`  Lowest: ${comparison.summary.lowestPrice.market} - KES ${comparison.summary.lowestPrice.price}`);
    console.log(`  Highest: ${comparison.summary.highestPrice.market} - KES ${comparison.summary.highestPrice.price}`);
    console.log(`  Average: KES ${comparison.summary.averagePrice}`);
    console.log(`  Price spread: KES ${comparison.summary.priceSpread}`);
    
    // Test 4: Best market to sell
    console.log('\nTest 2.4: Best Market to Sell Maize');
    const bestMarket = await kenyaMarketService.getBestMarketToSell('maize');
    console.log(`✓ Best market: ${bestMarket.recommendation.market} (${bestMarket.recommendation.region})`);
    console.log(`  Price: KES ${bestMarket.recommendation.buyingPrice}`);
    console.log(`  ${bestMarket.recommendation.advantage}`);
    
    // Test 5: Regional demand
    console.log('\nTest 2.5: Regional Demand for Maize');
    const demand = await kenyaMarketService.getRegionalDemand('maize', 'Rift Valley');
    console.log(`✓ Demand level: ${demand.data.demandLevel.toUpperCase()}`);
    console.log(`  ${demand.data.description}`);
    
    // Test 6: Price volatility
    console.log('\nTest 2.6: Maize Price Volatility');
    const volatility = await kenyaMarketService.getPriceVolatility('maize');
    console.log(`✓ Volatility: ${volatility.volatility.toUpperCase()}`);
    console.log(`  ${volatility.interpretation}`);
    console.log(`  CV: ${volatility.statistics.coefficientOfVariation}%`);
    
    console.log('\n✅ Kenya Market Service: All tests passed!');
  } catch (error) {
    console.error('❌ Kenya Market Service Error:', error.message);
  }
}

async function testSatelliteService() {
  console.log('\n=' .repeat(60));
  console.log('\n🛰️  3. SATELLITE & NDVI SERVICE - Testing...\n');
  
  try {
    // Test coordinates (Nakuru region)
    const latitude = -0.3031;
    const longitude = 36.0800;
    
    // Test 1: Get farm NDVI
    console.log('Test 3.1: Get Farm NDVI');
    const ndvi = await satelliteService.getFarmNDVI(latitude, longitude);
    console.log(`✓ NDVI: ${ndvi.data.ndvi}`);
    console.log(`  Health: ${ndvi.data.interpretation.health.toUpperCase()}`);
    console.log(`  ${ndvi.data.interpretation.description}`);
    console.log(`  Satellite: ${ndvi.data.satellite}`);
    console.log(`  Resolution: ${ndvi.data.resolution}`);
    
    // Test 2: Get NDVI trend
    console.log('\nTest 3.2: Get 6-Month NDVI Trend');
    const trend = await satelliteService.getNDVITrend(latitude, longitude, 6);
    console.log(`✓ Trend: ${trend.data.trend.toUpperCase()}`);
    console.log(`  Change: ${trend.data.percentChange}%`);
    console.log(`  Average NDVI: ${trend.data.averageNDVI}`);
    console.log('  Recent months:');
    trend.data.history.slice(-3).forEach(h => {
      console.log(`    ${h.month}: ${h.ndvi} (${h.health})`);
    });
    
    // Test 3: Predict yield
    console.log('\nTest 3.3: Predict Maize Yield');
    const yieldPrediction = await satelliteService.predictYield(
      latitude, 
      longitude, 
      'maize', 
      10 // 10 acres
    );
    console.log(`✓ Crop: ${yieldPrediction.data.cropType}`);
    console.log(`  Farm size: ${yieldPrediction.data.farmSize} acres`);
    console.log(`  NDVI: ${yieldPrediction.data.ndvi} (${yieldPrediction.data.cropHealth})`);
    console.log(`  Predicted yield: ${yieldPrediction.data.prediction.totalYield} ${yieldPrediction.data.prediction.unit}`);
    console.log(`  Per acre: ${yieldPrediction.data.prediction.yieldPerAcre} ${yieldPrediction.data.prediction.unit}/acre`);
    console.log(`  Confidence: ${yieldPrediction.data.prediction.confidence.toUpperCase()} (${yieldPrediction.data.prediction.confidenceScore}%)`);
    
    // Test 4: Compare with region
    console.log('\nTest 3.4: Compare Farm with Regional Average');
    const comparison = await satelliteService.compareWithRegion(latitude, longitude, 'Nakuru');
    console.log(`✓ Farm NDVI: ${comparison.data.farmNDVI}`);
    console.log(`  Regional avg: ${comparison.data.regionalAverage}`);
    console.log(`  Performance: ${comparison.data.performance.toUpperCase()}`);
    console.log(`  Difference: ${comparison.data.percentDifference}%`);
    console.log(`  ${comparison.data.interpretation}`);
    
    // Test 5: Detect crop stress
    console.log('\nTest 3.5: Detect Crop Stress');
    const stress = await satelliteService.detectCropStress(latitude, longitude);
    console.log(`✓ Risk level: ${stress.data.riskLevel.toUpperCase()}`);
    console.log(`  Current NDVI: ${stress.data.currentNDVI}`);
    console.log('  Alerts:');
    stress.data.alerts.forEach(alert => {
      const icon = alert.severity === 'high' ? '🔴' : alert.severity === 'medium' ? '🟡' : '🟢';
      console.log(`    ${icon} [${alert.severity.toUpperCase()}] ${alert.message}`);
    });
    console.log('  Recommendations:');
    stress.data.recommendations.slice(0, 3).forEach((rec, i) => {
      console.log(`    ${i + 1}. ${rec}`);
    });
    
    console.log('\n✅ Satellite Service: All tests passed!');
  } catch (error) {
    console.error('❌ Satellite Service Error:', error.message);
  }
}

async function testIntegratedScenario() {
  console.log('\n=' .repeat(60));
  console.log('\n🎯 4. INTEGRATED SCENARIO - Farmer Credit Assessment\n');
  
  try {
    const farmer = {
      name: 'John Kamau',
      location: { lat: -0.3031, lon: 36.0800 },
      region: 'Nakuru',
      cropType: 'maize',
      farmSize: 15 // acres
    };
    
    console.log(`Assessing: ${farmer.name}`);
    console.log(`Location: ${farmer.region} (${farmer.location.lat}, ${farmer.location.lon})`);
    console.log(`Crop: ${farmer.cropType}, Size: ${farmer.farmSize} acres\n`);
    
    // 1. Get NDVI and crop health
    console.log('Step 1: Checking crop health via satellite...');
    const ndvi = await satelliteService.getFarmNDVI(farmer.location.lat, farmer.location.lon);
    console.log(`✓ NDVI: ${ndvi.data.ndvi} - ${ndvi.data.interpretation.health}`);
    
    // 2. Predict yield
    console.log('\nStep 2: Predicting yield...');
    const yield = await satelliteService.predictYield(
      farmer.location.lat,
      farmer.location.lon,
      farmer.cropType,
      farmer.farmSize
    );
    console.log(`✓ Expected yield: ${yield.data.prediction.totalYield} tonnes (${yield.data.prediction.confidence} confidence)`);
    
    // 3. Get market price
    console.log('\nStep 3: Checking market prices...');
    const price = await kenyaMarketService.getCropPrice(farmer.cropType, farmer.region.toLowerCase());
    console.log(`✓ ${farmer.region} market: KES ${price.data.averagePrice} per ${price.data.unit}`);
    
    // 4. Calculate expected revenue
    const tonnesPerBag = 0.09; // 90kg bag
    const bagsProduced = yield.data.prediction.totalYield / tonnesPerBag;
    const expectedRevenue = bagsProduced * price.data.averagePrice;
    
    console.log('\nStep 4: Financial projection...');
    console.log(`✓ Bags produced: ${Math.round(bagsProduced)} (90kg bags)`);
    console.log(`✓ Expected revenue: KES ${Math.round(expectedRevenue).toLocaleString()}`);
    
    // 5. Loan recommendation
    const maxLoanAmount = expectedRevenue * 0.6; // 60% LTV
    console.log('\nStep 5: Loan recommendation...');
    console.log(`✓ Recommended loan: KES ${Math.round(maxLoanAmount).toLocaleString()} (60% of expected revenue)`);
    
    // 6. Risk assessment
    const stress = await satelliteService.detectCropStress(farmer.location.lat, farmer.location.lon);
    console.log('\nStep 6: Risk assessment...');
    console.log(`✓ Risk level: ${stress.data.riskLevel.toUpperCase()}`);
    
    // Final recommendation
    console.log('\n' + '='.repeat(60));
    console.log('📋 CREDIT ASSESSMENT SUMMARY');
    console.log('='.repeat(60));
    console.log(`Farmer: ${farmer.name}`);
    console.log(`Crop Health: ${ndvi.data.interpretation.health.toUpperCase()} (NDVI: ${ndvi.data.ndvi})`);
    console.log(`Expected Yield: ${yield.data.prediction.totalYield} tonnes`);
    console.log(`Expected Revenue: KES ${Math.round(expectedRevenue).toLocaleString()}`);
    console.log(`Recommended Loan: KES ${Math.round(maxLoanAmount).toLocaleString()}`);
    console.log(`Risk Level: ${stress.data.riskLevel.toUpperCase()}`);
    
    let decision;
    if (stress.data.riskLevel === 'low' && ndvi.data.ndvi > 0.5) {
      decision = 'APPROVE - Low risk, healthy crops';
    } else if (stress.data.riskLevel === 'medium') {
      decision = 'APPROVE with conditions - Monitor closely';
    } else {
      decision = 'DEFER - Needs investigation';
    }
    console.log(`Decision: ${decision}`);
    console.log('='.repeat(60));
    
    console.log('\n✅ Integrated scenario completed successfully!');
    
  } catch (error) {
    console.error('❌ Integrated scenario error:', error.message);
  }
}

// Run all tests
async function runAllTests() {
  const startTime = Date.now();
  
  await testFAOService();
  await testKenyaMarketService();
  await testSatelliteService();
  await testIntegratedScenario();
  
  const duration = ((Date.now() - startTime) / 1000).toFixed(2);
  
  console.log('\n' + '='.repeat(60));
  console.log(`\n🎉 All tests completed in ${duration}s!\n`);
  console.log('📝 Notes:');
  console.log('- All services are currently using mock data');
  console.log('- To use real APIs, add API keys to .env file');
  console.log('- See EXTERNAL_API_INTEGRATIONS.md for setup instructions');
  console.log('\n' + '='.repeat(60));
}

// Execute
runAllTests().catch(error => {
  console.error('\n❌ Test suite failed:', error);
  process.exit(1);
});
