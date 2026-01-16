import { db } from '../config/firebase.js';
import { generateAIExplanation } from './aiExplainer.js';

// Function to update fame scores for all profiles (simulated batch update)
export const updateFameScores = async () => {
  try {
    const profilesSnapshot = await db.collection('famousProfiles').get();
    const updates = [];

    profilesSnapshot.forEach(doc => {
      const data = doc.data();
      const oldScore = data.currentFameScore;
      // Simulate score change: -50 to +50 points
      const change = Math.floor(Math.random() * 101) - 50;
      const newScore = Math.max(0, Math.min(1000, oldScore + change));

      updates.push({
        id: doc.id,
        oldScore,
        newScore,
        name: data.name
      });
    });

    // Apply updates and log history
    for (const update of updates) {
      await db.collection('famousProfiles').doc(update.id).update({
        currentFameScore: update.newScore,
        lastUpdated: new Date().toISOString()
      });

      // Record in history with AI explanation
      const explanation = await generateAIExplanation(update.name, update.oldScore, update.newScore);
      await db.collection('fameScoreHistory').add({
        profileId: update.id,
        score: update.newScore,
        timestamp: new Date().toISOString(),
        explanation
      });
    }

    console.log(`Updated fame scores for ${updates.length} profiles`);
  } catch (error) {
    console.error('Error updating fame scores:', error);
  }
};

// Function to update a single profile's fame score
export const updateSingleFameScore = async (profileId) => {
  try {
    const profileDoc = await db.collection('famousProfiles').doc(profileId).get();
    if (!profileDoc.exists) return;

    const data = profileDoc.data();
    const oldScore = data.currentFameScore;
    const change = Math.floor(Math.random() * 101) - 50;
    const newScore = Math.max(0, Math.min(1000, oldScore + change));

    await db.collection('famousProfiles').doc(profileId).update({
      currentFameScore: newScore,
      lastUpdated: new Date().toISOString()
    });

    const explanation = await generateAIExplanation(data.name, oldScore, newScore);
    await db.collection('fameScoreHistory').add({
      profileId,
      score: newScore,
      timestamp: new Date().toISOString(),
      explanation
    });
  } catch (error) {
    console.error('Error updating single fame score:', error);
  }
};