#!/bin/bash

# Quick Setup Script for AgriFinance Admin Accounts
# Run this after Firebase project is set up

echo "🔥 AgriFinance Admin Setup Script"
echo "=================================="
echo ""

# Check if we're in the right directory
if [ ! -f "scripts/setAdminClaim.js" ]; then
    echo "❌ Error: Run this script from the backend directory"
    echo "   cd ~/Documents/AgriFinance/backend"
    exit 1
fi

# Check if Firebase Admin SDK is installed
if [ ! -d "node_modules/firebase-admin" ]; then
    echo "📦 Installing Firebase Admin SDK..."
    npm install firebase-admin
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install firebase-admin"
        exit 1
    fi
    echo "✅ Firebase Admin SDK installed"
    echo ""
fi

# Check if service account key exists
if [ ! -f "config/serviceAccountKey.json" ]; then
    echo "⚠️  Service account key not found!"
    echo ""
    echo "Please download it from Firebase Console:"
    echo "1. Go to: https://console.firebase.google.com"
    echo "2. Select your project"
    echo "3. Go to: Project Settings → Service Accounts"
    echo "4. Click 'Generate New Private Key'"
    echo "5. Save as: ~/Documents/AgriFinance/backend/config/serviceAccountKey.json"
    echo ""
    read -p "Press Enter once you've downloaded the key..."
    
    # Check again
    if [ ! -f "config/serviceAccountKey.json" ]; then
        echo "❌ Service account key still not found. Exiting."
        exit 1
    fi
fi

echo "✅ Service account key found"
echo ""

# Set admin claims
echo "👑 Setting admin claims for users..."
echo ""

echo "Setting admin claim for emmanuelomondi179@gmail.com..."
node scripts/setAdminClaim.js set emmanuelomondi179@gmail.com
if [ $? -eq 0 ]; then
    echo "✅ Admin 1 setup complete"
else
    echo "⚠️  Failed to set admin claim for emmanuelomondi179@gmail.com"
    echo "   Make sure the user exists in Firebase Authentication"
fi
echo ""

echo "Setting admin claim for shaltonerimba@gmail.com..."
node scripts/setAdminClaim.js set shaltonerimba@gmail.com
if [ $? -eq 0 ]; then
    echo "✅ Admin 2 setup complete"
else
    echo "⚠️  Failed to set admin claim for shaltonerimba@gmail.com"
    echo "   Make sure the user exists in Firebase Authentication"
fi
echo ""

# List all admins
echo "📋 Current admin users:"
node scripts/setAdminClaim.js list
echo ""

echo "🎉 Admin setup complete!"
echo ""
echo "Next steps:"
echo "1. Open http://localhost:5000/login"
echo "2. Login with either admin account"
echo "3. Test auto-login by closing and reopening the browser"
echo ""
