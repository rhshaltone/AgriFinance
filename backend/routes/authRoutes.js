// Authentication Routes
// Purpose: Handle user registration, login, and token management

import express from 'express';
import Farmer from '../models/Farmer.js';

const router = express.Router();

// POST /api/auth/register - Register new user
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, county, farmSize, cropTypes, userType } = req.body;
    
    // Check if email already exists
    const existingFarmer = await Farmer.findOne({ email });
    if (existingFarmer) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    
    // Create new farmer
    const farmer = new Farmer({
      userId: `FRM${Date.now()}`,
      name,
      email,
      phone,
      county,
      farmSize,
      cropTypes: cropTypes || [],
      accountStatus: 'pending'
    });
    
    await farmer.save();
    
    res.status(201).json({
      message: 'Registration successful',
      farmer: {
        id: farmer._id,
        name: farmer.name,
        email: farmer.email,
        userId: farmer.userId
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed', details: error.message });
  }
});

// POST /api/auth/login - User login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Demo mode - accept any password
    const farmer = await Farmer.findOne({ email });
    
    if (!farmer) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Return user data and mock token
    res.json({
      message: 'Login successful',
      token: `demo_token_${farmer._id}`,
      user: {
        id: farmer._id,
        name: farmer.name,
        email: farmer.email,
        userId: farmer.userId,
        userType: 'farmer',
        verified: farmer.verified,
        creditScore: farmer.creditScore
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed', details: error.message });
  }
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// GET /api/auth/verify - Verify token
router.get('/verify', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  res.json({ valid: true, message: 'Token is valid' });
});

export default router;
