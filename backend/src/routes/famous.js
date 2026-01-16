import express from 'express';
import { db } from '../config/firebase.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// GET /famous - Retrieve all famous profiles
// Requires authentication
router.get('/', verifyToken, async (req, res) => {
  try {
    const profilesSnapshot = await db.collection('famousProfiles').get();
    const profiles = [];
    profilesSnapshot.forEach(doc => {
      profiles.push({ id: doc.id, ...doc.data() });
    });
    res.json({ profiles });
  } catch (error) {
    console.error('Error fetching profiles:', error);
    res.status(500).json({ error: 'Failed to fetch profiles' });
  }
});

// GET /famous/:id - Retrieve a specific famous profile by ID
// Requires authentication
router.get('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;

  try {
    const profileDoc = await db.collection('famousProfiles').doc(id).get();

    if (!profileDoc.exists) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json({ profile: { id: profileDoc.id, ...profileDoc.data() } });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

export default router;