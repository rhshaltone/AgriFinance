import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  createUserWithEmailAndPassword 
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

/**
 * Login user with email and password
 * Returns user object with role
 */
export const loginUser = async (email, password) => {
  try {
    // Sign in with Firebase Auth
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    let role = 'farmer'; // Default role
    
    try {
      // Try to get user role from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        role = userData.role || 'farmer';
      } else {
        // If user document doesn't exist, try to create one
        try {
          await setDoc(doc(db, 'users', user.uid), {
            email: user.email,
            role: role,
            createdAt: new Date().toISOString()
          });
        } catch (firestoreError) {
          // If Firestore write fails, just log and continue
          console.warn('Could not create user document in Firestore:', firestoreError.message);
        }
      }
    } catch (firestoreError) {
      // If Firestore read fails, just use default role
      console.warn('Could not read from Firestore, using default role:', firestoreError.message);
    }
    
    // Store role in sessionStorage
    sessionStorage.setItem('userRole', role);
    sessionStorage.setItem('userId', user.uid);
    sessionStorage.setItem('userEmail', user.email);
    
    return {
      uid: user.uid,
      email: user.email,
      role: role
    };
  } catch (error) {
    console.error('Login error:', error);
    throw new Error(getErrorMessage(error.code));
  }
};

/**
 * Register new user with email, password, and role
 */
export const registerUser = async (email, password, role = 'farmer') => {
  try {
    // Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Try to create user document in Firestore
    try {
      await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        role: role,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    } catch (firestoreError) {
      // If Firestore write fails, just log and continue
      console.warn('Could not create user document in Firestore:', firestoreError.message);
    }

    // Store role in sessionStorage
    sessionStorage.setItem('userRole', role);
    sessionStorage.setItem('userId', user.uid);
    sessionStorage.setItem('userEmail', user.email);

    return {
      uid: user.uid,
      email: user.email,
      role: role
    };
  } catch (error) {
    console.error('Registration error:', error);
    throw new Error(getErrorMessage(error.code));
  }
};

/**
 * Logout current user
 */
export const logoutUser = async () => {
  try {
    await signOut(auth);
    sessionStorage.clear();
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};

/**
 * Get current user role from sessionStorage or Firestore
 */
export const getCurrentUserRole = async () => {
  // First check sessionStorage
  const cachedRole = sessionStorage.getItem('userRole');
  if (cachedRole) {
    return cachedRole;
  }

  // If not in session, get from Firestore
  const user = auth.currentUser;
  if (user) {
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    if (userDoc.exists()) {
      const role = userDoc.data().role || 'farmer';
      sessionStorage.setItem('userRole', role);
      return role;
    }
  }

  return 'farmer'; // Default
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  return auth.currentUser !== null;
};

/**
 * Subscribe to auth state changes
 */
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

/**
 * Get user-friendly error messages
 */
const getErrorMessage = (errorCode) => {
  switch (errorCode) {
    case 'auth/invalid-email':
      return 'Invalid email address format.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/user-not-found':
      return 'No account found with this email.';
    case 'auth/wrong-password':
      return 'Incorrect password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again later.';
    default:
      return 'An error occurred. Please try again.';
  }
};
