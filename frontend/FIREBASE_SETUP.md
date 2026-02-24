# Firebase Setup Guide for AgriFinance

## ✅ Completed Setup
- Firebase configuration added
- Authentication system integrated
- Role-based access control implemented

## 🔧 Required Steps in Firebase Console

### 1. Enable Authentication
1. Go to: https://console.firebase.google.com/project/agrifinance-533cc/authentication
2. Click **"Get Started"** (if not already enabled)
3. Under **Sign-in method** tab:
   - Enable **Email/Password** authentication
   - Click **Save**

### 2. Create Firestore Database
1. Go to: https://console.firebase.google.com/project/agrifinance-533cc/firestore
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for development)
4. Select your preferred location (e.g., `us-central`)
5. Click **Enable**

### 3. Create Demo User Accounts

#### Option A: Via Firebase Console (Recommended)
1. Go to **Authentication** → **Users** → **Add user**
2. Create these demo accounts:

   **Farmer Account:**
   - Email: `farmer@demo.com`
   - Password: `demo1234`
   
   **SACCO Account:**
   - Email: `sacco@demo.com`
   - Password: `demo1234`
   
   **Admin Account:**
   - Email: `admin@demo.com`
   - Password: `demo1234`

#### Option B: Via Registration Page
- Use your app's registration page
- Users will be created with default 'farmer' role

### 4. Set User Roles in Firestore

After creating users, you need to assign roles:

1. Go to **Firestore Database** → **users** collection
2. For each user document (identified by their UID):

   **For Farmer:**
   ```json
   {
     "email": "farmer@demo.com",
     "role": "farmer",
     "createdAt": "[timestamp]"
   }
   ```

   **For SACCO:**
   ```json
   {
     "email": "sacco@demo.com",
     "role": "sacco",
     "createdAt": "[timestamp]"
   }
   ```

   **For Admin:**
   ```json
   {
     "email": "admin@demo.com",
     "role": "admin",
     "createdAt": "[timestamp]"
   }
   ```

3. Click **Add field** if needed and set:
   - Field: `role`
   - Type: `string`
   - Value: `farmer` | `sacco` | `admin`

### 5. Update Firestore Security Rules (Optional but Recommended)

Go to **Firestore** → **Rules** and update:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read their own data
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Admins can read all users
    match /users/{userId} {
      allow read: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Add more rules for other collections as needed
  }
}
```

## 🧪 Testing the Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to `http://localhost:5173/login`

3. Test with demo accounts:
   - **Farmer**: `farmer@demo.com` / `demo1234`
   - **SACCO**: `sacco@demo.com` / `demo1234`
   - **Admin**: `admin@demo.com` / `demo1234`

4. Verify:
   - Each role shows appropriate dashboard tabs
   - Farmers cannot access admin view
   - SACCO users cannot access admin view
   - Only admin can switch between all views

## 🔐 Role Hierarchy

- **Farmer**: Can only view farmer-specific features
- **SACCO**: Can view farmer data and manage loans
- **Admin**: Full access + ability to switch views

## 🚀 Production Deployment

Before deploying to production:

1. Update Firestore rules to be more restrictive
2. Consider using Firebase Custom Claims for roles (more secure)
3. Add proper error handling and logging
4. Enable Firebase App Check for security
5. Set up proper backup strategies

## 📚 Additional Resources

- [Firebase Auth Docs](https://firebase.google.com/docs/auth)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Custom Claims](https://firebase.google.com/docs/auth/admin/custom-claims)
