import express from 'express';
import { db } from '../config/firebase.js';
import { verifyToken } from '../middleware/auth.js';
import Joi from 'joi';

const router = express.Router();

// Validation schema for allocation request
const allocateSchema = Joi.object({
  profileId: Joi.string().required(),
  amount: Joi.number().integer().min(1).required()
});

// POST /allocate - Allocate virtual FamCoins to a famous profile
router.post('/', verifyToken, async (req, res) => {
  const { error, value } = allocateSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const { profileId, amount } = value;
  const userId = req.user.uid;

  try {
    // Verify profile exists
    const profileDoc = await db.collection('famousProfiles').doc(profileId).get();
    if (!profileDoc.exists) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    // Get and check user FamCoins
    const userRef = db.collection('users').doc(userId);
    const userDoc = await userRef.get();
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    const userData = userDoc.data();
    if (userData.famCoins < amount) {
      return res.status(400).json({ error: 'Insufficient FamCoins' });
    }

    // Deduct FamCoins from user
    await userRef.update({ famCoins: userData.famCoins - amount });

    // Record allocation
    await db.collection('userAllocations').add({
      userId,
      profileId,
      allocatedFamCoins: amount,
      allocatedAt: new Date().toISOString()
    });

    // Log activity
    await db.collection('activityLogs').add({
      userId,
      action: 'allocated_famcoins',
      details: `Allocated ${amount} FamCoins to ${profileDoc.data().name}`,
      timestamp: new Date().toISOString()
    });

    res.json({
      message: 'Allocation successful',
      remainingFamCoins: userData.famCoins - amount
    });
  } catch (error) {
    console.error('Allocation error:', error);
    res.status(500).json({ error: 'Allocation failed' });
  }
});

export default router;