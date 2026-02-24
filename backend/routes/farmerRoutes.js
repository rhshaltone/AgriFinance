/**
 * Farmer Routes
 * API endpoints for farmer operations
 */

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const farmerController = require('../controllers/farmerController');

// Validation rules
const createFarmerValidation = [
  body('userId').notEmpty().withMessage('User ID is required'),
  body('firstName').notEmpty().trim().withMessage('First name is required'),
  body('lastName').notEmpty().trim().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phoneNumber').notEmpty().withMessage('Phone number is required'),
  body('nationalId').notEmpty().withMessage('National ID is required'),
  body('county').notEmpty().withMessage('County is required')
];

// Routes
router.get('/stats', farmerController.getFarmerStats);
router.get('/', farmerController.getAllFarmers);
router.get('/user/:userId', farmerController.getFarmerByUserId);
router.get('/:id', farmerController.getFarmerById);
router.post('/', createFarmerValidation, farmerController.createFarmer);
router.put('/:id', farmerController.updateFarmer);
router.patch('/:id/verify', farmerController.verifyFarmer);
router.delete('/:id', farmerController.deleteFarmer);

module.exports = router;
