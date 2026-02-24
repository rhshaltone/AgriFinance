const axios = require('axios');

const MPESA_ENVIRONMENT = process.env.MPESA_ENVIRONMENT || 'sandbox';
const MPESA_CONSUMER_KEY = process.env.MPESA_CONSUMER_KEY;
const MPESA_CONSUMER_SECRET = process.env.MPESA_CONSUMER_SECRET;
const MPESA_PASSKEY = process.env.MPESA_PASSKEY;
const MPESA_SHORTCODE = process.env.MPESA_SHORTCODE;
const MPESA_CALLBACK_URL = process.env.MPESA_CALLBACK_URL;

const BASE_URL = MPESA_ENVIRONMENT === 'production'
  ? 'https://api.safaricom.co.ke'
  : 'https://sandbox.safaricom.co.ke';

/**
 * Get MPesa OAuth access token
 * @returns {Promise<string>} Access token
 */
async function getAccessToken() {
  try {
    const auth = Buffer.from(`${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`).toString('base64');
    const response = await axios.get(`${BASE_URL}/oauth/v1/generate?grant_type=client_credentials`, {
      headers: {
        Authorization: `Basic ${auth}`
      }
    });
    
    return response.data.access_token;
  } catch (error) {
    console.error('Error getting MPesa access token:', error.message);
    throw new Error('Failed to authenticate with MPesa');
  }
}

/**
 * Initiate STK Push (Lipa Na M-Pesa Online)
 * @param {string} phoneNumber - Customer phone number (254XXXXXXXXX)
 * @param {number} amount - Amount to charge
 * @param {string} accountReference - Account reference
 * @param {string} transactionDesc - Transaction description
 * @returns {Promise<Object>} STK Push response
 */
async function initiateSTKPush(phoneNumber, amount, accountReference, transactionDesc) {
  try {
    const accessToken = await getAccessToken();
    const timestamp = generateTimestamp();
    const password = generatePassword(timestamp);
    
    const response = await axios.post(
      `${BASE_URL}/mpesa/stkpush/v1/processrequest`,
      {
        BusinessShortCode: MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: Math.floor(amount),
        PartyA: phoneNumber,
        PartyB: MPESA_SHORTCODE,
        PhoneNumber: phoneNumber,
        CallBackURL: MPESA_CALLBACK_URL,
        AccountReference: accountReference,
        TransactionDesc: transactionDesc
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return {
      success: true,
      merchantRequestID: response.data.MerchantRequestID,
      checkoutRequestID: response.data.CheckoutRequestID,
      responseCode: response.data.ResponseCode,
      responseDescription: response.data.ResponseDescription,
      customerMessage: response.data.CustomerMessage
    };
  } catch (error) {
    console.error('Error initiating STK Push:', error.response?.data || error.message);
    throw new Error('Failed to initiate payment');
  }
}

/**
 * Query STK Push transaction status
 * @param {string} checkoutRequestID - Checkout request ID
 * @returns {Promise<Object>} Transaction status
 */
async function queryStkPushStatus(checkoutRequestID) {
  try {
    const accessToken = await getAccessToken();
    const timestamp = generateTimestamp();
    const password = generatePassword(timestamp);
    
    const response = await axios.post(
      `${BASE_URL}/mpesa/stkpushquery/v1/query`,
      {
        BusinessShortCode: MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        CheckoutRequestID: checkoutRequestID
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return {
      resultCode: response.data.ResultCode,
      resultDesc: response.data.ResultDesc,
      success: response.data.ResultCode === '0'
    };
  } catch (error) {
    console.error('Error querying STK Push status:', error.response?.data || error.message);
    throw new Error('Failed to query transaction status');
  }
}

/**
 * Initiate B2C payment (loan disbursement)
 * @param {string} phoneNumber - Recipient phone number
 * @param {number} amount - Amount to send
 * @param {string} remarks - Transaction remarks
 * @returns {Promise<Object>} B2C response
 */
async function initiateB2C(phoneNumber, amount, remarks = 'Loan Disbursement') {
  try {
    const accessToken = await getAccessToken();
    const initiatorName = process.env.MPESA_INITIATOR_NAME;
    const securityCredential = process.env.MPESA_SECURITY_CREDENTIAL;
    
    const response = await axios.post(
      `${BASE_URL}/mpesa/b2c/v1/paymentrequest`,
      {
        InitiatorName: initiatorName,
        SecurityCredential: securityCredential,
        CommandID: 'BusinessPayment',
        Amount: Math.floor(amount),
        PartyA: MPESA_SHORTCODE,
        PartyB: phoneNumber,
        Remarks: remarks,
        QueueTimeOutURL: process.env.MPESA_TIMEOUT_URL,
        ResultURL: MPESA_CALLBACK_URL,
        Occassion: 'Loan Disbursement'
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return {
      success: true,
      conversationID: response.data.ConversationID,
      originatorConversationID: response.data.OriginatorConversationID,
      responseCode: response.data.ResponseCode,
      responseDescription: response.data.ResponseDescription
    };
  } catch (error) {
    console.error('Error initiating B2C:', error.response?.data || error.message);
    throw new Error('Failed to disburse funds');
  }
}

/**
 * Register C2B URLs
 * @returns {Promise<Object>} Registration response
 */
async function registerC2BUrls() {
  try {
    const accessToken = await getAccessToken();
    
    const response = await axios.post(
      `${BASE_URL}/mpesa/c2b/v1/registerurl`,
      {
        ShortCode: MPESA_SHORTCODE,
        ResponseType: 'Completed',
        ConfirmationURL: `${MPESA_CALLBACK_URL}/confirmation`,
        ValidationURL: `${MPESA_CALLBACK_URL}/validation`
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return {
      success: true,
      responseDescription: response.data.ResponseDescription
    };
  } catch (error) {
    console.error('Error registering C2B URLs:', error.response?.data || error.message);
    throw new Error('Failed to register C2B URLs');
  }
}

/**
 * Generate timestamp for MPesa requests
 * @returns {string} Timestamp in format YYYYMMDDHHmmss
 */
function generateTimestamp() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  const second = String(date.getSeconds()).padStart(2, '0');
  
  return `${year}${month}${day}${hour}${minute}${second}`;
}

/**
 * Generate password for MPesa requests
 * @param {string} timestamp - Timestamp
 * @returns {string} Base64 encoded password
 */
function generatePassword(timestamp) {
  const str = `${MPESA_SHORTCODE}${MPESA_PASSKEY}${timestamp}`;
  return Buffer.from(str).toString('base64');
}

/**
 * Format phone number to MPesa format (254XXXXXXXXX)
 * @param {string} phoneNumber - Phone number
 * @returns {string} Formatted phone number
 */
function formatPhoneNumber(phoneNumber) {
  // Remove any spaces, dashes, or plus signs
  let formatted = phoneNumber.replace(/[\s\-\+]/g, '');
  
  // If starts with 0, replace with 254
  if (formatted.startsWith('0')) {
    formatted = '254' + formatted.substring(1);
  }
  
  // If doesn't start with 254, add it
  if (!formatted.startsWith('254')) {
    formatted = '254' + formatted;
  }
  
  return formatted;
}

/**
 * Handle MPesa callback
 * @param {Object} callbackData - Callback data from MPesa
 * @returns {Object} Processed callback data
 */
function processCallback(callbackData) {
  const { Body } = callbackData;
  
  if (Body.stkCallback) {
    // STK Push callback
    const { MerchantRequestID, CheckoutRequestID, ResultCode, ResultDesc } = Body.stkCallback;
    
    return {
      type: 'STK_PUSH',
      merchantRequestID: MerchantRequestID,
      checkoutRequestID: CheckoutRequestID,
      resultCode: ResultCode,
      resultDesc: ResultDesc,
      success: ResultCode === 0,
      metadata: Body.stkCallback.CallbackMetadata?.Item || []
    };
  } else if (Body.Result) {
    // B2C callback
    const { ConversationID, OriginatorConversationID, ResultCode, ResultDesc } = Body.Result;
    
    return {
      type: 'B2C',
      conversationID: ConversationID,
      originatorConversationID: OriginatorConversationID,
      resultCode: ResultCode,
      resultDesc: ResultDesc,
      success: ResultCode === 0,
      metadata: Body.Result.ResultParameters?.ResultParameter || []
    };
  }
  
  return {
    type: 'UNKNOWN',
    success: false,
    data: callbackData
  };
}

module.exports = {
  getAccessToken,
  initiateSTKPush,
  queryStkPushStatus,
  initiateB2C,
  registerC2BUrls,
  formatPhoneNumber,
  processCallback
};
