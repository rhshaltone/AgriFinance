/**
 * Models Index
 * Central export point for all database models
 */

const Farmer = require('./Farmer');
const Loan = require('./Loan');
const FarmData = require('./FarmData');
const Transaction = require('./Transaction');
const Cooperative = require('./Cooperative');
const Admin = require('./Admin');

module.exports = {
  Farmer,
  Loan,
  FarmData,
  Transaction,
  Cooperative,
  Admin
};
