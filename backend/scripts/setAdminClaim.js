/**
 * Script to set admin custom claims for Firebase users
 * Run this script to grant admin privileges to specific users
 * 
 * Usage: node setAdminClaim.js <user_email>
 */

const admin = require('firebase-admin');
const serviceAccount = require('../config/serviceAccountKey.json');

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

/**
 * Set admin role for a user
 * @param {string} email - User's email address
 */
async function setAdminRole(email) {
  try {
    // Get user by email
    const user = await admin.auth().getUserByEmail(email);
    
    // Set custom claims
    await admin.auth().setCustomUserClaims(user.uid, { 
      role: 'admin',
      admin: true 
    });
    
    console.log(`✅ Admin role successfully set for ${email}`);
    console.log(`User ID: ${user.uid}`);
    
    // Verify claims
    const updatedUser = await admin.auth().getUser(user.uid);
    console.log('Custom claims:', updatedUser.customClaims);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error setting admin role:', error.message);
    process.exit(1);
  }
}

/**
 * Remove admin role from a user
 * @param {string} email - User's email address
 */
async function removeAdminRole(email) {
  try {
    const user = await admin.auth().getUserByEmail(email);
    
    await admin.auth().setCustomUserClaims(user.uid, { 
      role: 'user',
      admin: false 
    });
    
    console.log(`✅ Admin role removed from ${email}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error removing admin role:', error.message);
    process.exit(1);
  }
}

/**
 * List all admin users
 */
async function listAdmins() {
  try {
    const listUsersResult = await admin.auth().listUsers();
    const admins = listUsersResult.users.filter(user => 
      user.customClaims && (user.customClaims.admin || user.customClaims.role === 'admin')
    );
    
    console.log(`\n👑 Admin Users (${admins.length}):\n`);
    admins.forEach(admin => {
      console.log(`- ${admin.email} (${admin.uid})`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error listing admins:', error.message);
    process.exit(1);
  }
}

// Main execution
const args = process.argv.slice(2);
const command = args[0];
const email = args[1];

if (!command) {
  console.log(`
🔐 Firebase Admin Claim Manager

Usage:
  node setAdminClaim.js set <email>     - Grant admin role to user
  node setAdminClaim.js remove <email>  - Remove admin role from user
  node setAdminClaim.js list            - List all admin users

Example:
  node setAdminClaim.js set admin@agrifinance.com
  `);
  process.exit(0);
}

switch (command) {
  case 'set':
    if (!email) {
      console.error('❌ Please provide an email address');
      process.exit(1);
    }
    setAdminRole(email);
    break;
    
  case 'remove':
    if (!email) {
      console.error('❌ Please provide an email address');
      process.exit(1);
    }
    removeAdminRole(email);
    break;
    
  case 'list':
    listAdmins();
    break;
    
  default:
    console.error('❌ Unknown command. Use: set, remove, or list');
    process.exit(1);
}
