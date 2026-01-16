import express from 'express';
import { db } from '../config/firebase.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// GET /dashboard - Retrieve user's dashboard with allocations and simulated performance
router.get('/', verifyToken, async (req, res) => {
  const userId = req.user.uid;

  try {
    // Fetch user data
    const userDoc = await db.collection('users').doc(userId).get();
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
    const userData = userDoc.data();

    // Fetch user's allocations
    const allocationsSnapshot = await db.collection('userAllocations').where('userId', '==', userId).get();
    const allocations = [];
    allocationsSnapshot.forEach(doc => {
      allocations.push({ id: doc.id, ...doc.data() });
    });

    // Calculate total allocated FamCoins
    const totalAllocated = allocations.reduce((sum, alloc) => sum + alloc.allocatedFamCoins, 0);

    // Fetch profiles for allocations
    const profileIds = [...new Set(allocations.map(a => a.profileId))];
    const profiles = {};
    for (const id of profileIds) {
      const profileDoc = await db.collection('famousProfiles').doc(id).get();
      if (profileDoc.exists) {
        profiles[id] = { id, ...profileDoc.data() };
      }
    }

    // Simulate performance for entertainment purposes
    // In a real scenario, this would be based on actual fame score changes
    const performance = allocations.map(alloc => {
      const profile = profiles[alloc.profileId];
      if (!profile) return null;

      // Mock performance: random gain/loss for demo
      const gain = Math.floor(Math.random() * 200) - 100; // -100 to +100
      return {
        profileId: alloc.profileId,
        name: profile.name,
        allocated: alloc.allocatedFamCoins,
        currentValue: alloc.allocatedFamCoins + gain,
        gain
      };
    }).filter(Boolean);

    res.json({
      user: {
        famCoins: userData.famCoins,
        totalAllocated,
        remaining: userData.famCoins // Since allocations don't reduce balance in this sim
      },
      allocations,
      performance
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: 'Failed to load dashboard' });
  }
});

export default router;