import express from 'express';
import { auth, db } from '../config/firebase.js';

const router = express.Router();

// POST /auth/login - Verify Firebase ID token and return or create user data
router.post('/login', async (req, res) => {
  const { idToken } = req.body;

  if (!idToken) {
    return res.status(400).json({ error: 'idToken is required' });
  }

  try {
    const decodedToken = await auth.verifyIdToken(idToken);
    const userRef = db.collection('users').doc(decodedToken.uid);
    const userDoc = await userRef.get();

    let userData;

    if (!userDoc.exists) {
      // Create new user with initial FamCoins
      userData = {
        uid: decodedToken.uid,
        email: decodedToken.email,
        displayName: decodedToken.name || decodedToken.email.split('@')[0],
        famCoins: 1000, // Initial virtual tokens
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString()
      };
      await userRef.set(userData);

      // Log activity
      await db.collection('activityLogs').add({
        userId: decodedToken.uid,
        action: 'user_created',
        details: 'New user registered',
        timestamp: new Date().toISOString()
      });
    } else {
      userData = userDoc.data();
      // Update last login
      await userRef.update({ lastLogin: new Date().toISOString() });
    }

    res.json({ user: userData });
  } catch (error) {
    console.error('Login error:', error);
    res.status(401).json({ error: 'Invalid idToken' });
  }
});

export default router;