const axios = require('axios');

// Twilio Configuration
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER;

// Africa's Talking Configuration
const AT_API_KEY = process.env.AFRICASTALKING_API_KEY;
const AT_USERNAME = process.env.AFRICASTALKING_USERNAME;

/**
 * Send SMS via Twilio
 * @param {string} to - Recipient phone number
 * @param {string} message - Message content
 * @returns {Promise<Object>} Send result
 */
async function sendViaTwilio(to, message) {
  try {
    const auth = Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString('base64');
    
    const response = await axios.post(
      `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`,
      new URLSearchParams({
        To: to,
        From: TWILIO_PHONE_NUMBER,
        Body: message
      }),
      {
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );
    
    return {
      success: true,
      provider: 'twilio',
      messageId: response.data.sid,
      status: response.data.status
    };
  } catch (error) {
    console.error('Error sending SMS via Twilio:', error.message);
    throw new Error('Failed to send SMS via Twilio');
  }
}

/**
 * Send SMS via Africa's Talking
 * @param {string} to - Recipient phone number(s) - comma separated
 * @param {string} message - Message content
 * @returns {Promise<Object>} Send result
 */
async function sendViaAfricasTalking(to, message) {
  try {
    const response = await axios.post(
      'https://api.africastalking.com/version1/messaging',
      new URLSearchParams({
        username: AT_USERNAME,
        to: to,
        message: message
      }),
      {
        headers: {
          apiKey: AT_API_KEY,
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json'
        }
      }
    );
    
    return {
      success: true,
      provider: 'africastalking',
      recipients: response.data.SMSMessageData.Recipients,
      message: response.data.SMSMessageData.Message
    };
  } catch (error) {
    console.error('Error sending SMS via Africa\'s Talking:', error.message);
    throw new Error('Failed to send SMS via Africa\'s Talking');
  }
}

/**
 * Send SMS (auto-selects provider based on region)
 * @param {string} to - Recipient phone number
 * @param {string} message - Message content
 * @param {string} provider - Optional: 'twilio' or 'africastalking'
 * @returns {Promise<Object>} Send result
 */
async function sendSMS(to, message, provider = null) {
  // Auto-detect provider based on phone number if not specified
  if (!provider) {
    provider = to.startsWith('+254') || to.startsWith('254') ? 'africastalking' : 'twilio';
  }
  
  if (provider === 'africastalking') {
    return sendViaAfricasTalking(to, message);
  } else {
    return sendViaTwilio(to, message);
  }
}

/**
 * Send bulk SMS
 * @param {Array<string>} recipients - Array of phone numbers
 * @param {string} message - Message content
 * @returns {Promise<Array>} Results for each recipient
 */
async function sendBulkSMS(recipients, message) {
  const results = [];
  
  for (const recipient of recipients) {
    try {
      const result = await sendSMS(recipient, message);
      results.push({ recipient, ...result });
    } catch (error) {
      results.push({
        recipient,
        success: false,
        error: error.message
      });
    }
  }
  
  return results;
}

/**
 * SMS Templates for common notifications
 */
const templates = {
  loanApproval: (farmerName, amount, loanId) => 
    `Hello ${farmerName}, your loan of KES ${amount} has been approved! Loan ID: ${loanId}. Funds will be disbursed shortly.`,
  
  loanDisbursed: (farmerName, amount) =>
    `Hello ${farmerName}, KES ${amount} has been disbursed to your M-Pesa account. Use the funds wisely for your farming activities.`,
  
  repaymentReminder: (farmerName, amount, dueDate) =>
    `Hello ${farmerName}, reminder: Your loan repayment of KES ${amount} is due on ${dueDate}. Please pay via M-Pesa to avoid penalties.`,
  
  repaymentReceived: (farmerName, amount, balance) =>
    `Hello ${farmerName}, we received your payment of KES ${amount}. Remaining balance: KES ${balance}. Thank you!`,
  
  weatherAlert: (farmerName, alert) =>
    `Weather Alert: ${alert}. Plan your farming activities accordingly. - AgriFinance`,
  
  marketPrice: (crop, price, location) =>
    `Market Update: ${crop} price in ${location} is KES ${price} per kg. Consider selling if the price is favorable.`,
  
  yieldPrediction: (farmerName, crop, predictedYield) =>
    `Hello ${farmerName}, based on current conditions, your ${crop} yield is predicted to be ${predictedYield} kg/hectare.`,
  
  creditScore: (farmerName, score) =>
    `Hello ${farmerName}, your credit score has been updated to ${score}/100. A higher score improves your loan eligibility.`
};

/**
 * Send templated SMS
 * @param {string} templateName - Name of the template
 * @param {string} to - Recipient phone number
 * @param {Object} data - Template data
 * @returns {Promise<Object>} Send result
 */
async function sendTemplatedSMS(templateName, to, data) {
  const template = templates[templateName];
  
  if (!template) {
    throw new Error(`Template '${templateName}' not found`);
  }
  
  const message = template(...Object.values(data));
  return sendSMS(to, message);
}

/**
 * Schedule SMS (stores in database for later sending)
 * @param {string} to - Recipient phone number
 * @param {string} message - Message content
 * @param {Date} scheduledTime - When to send
 * @returns {Object} Scheduled SMS details
 */
function scheduleSMS(to, message, scheduledTime) {
  // This would typically save to database
  return {
    to,
    message,
    scheduledTime,
    status: 'scheduled'
  };
}

module.exports = {
  sendSMS,
  sendBulkSMS,
  sendTemplatedSMS,
  scheduleSMS,
  templates
};
