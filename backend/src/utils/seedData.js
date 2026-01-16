import { db } from '../config/firebase.js';

// Sample famous profiles for seeding the database
const sampleProfiles = [
  {
    id: 'elon-musk',
    name: 'Elon Musk',
    category: 'entrepreneur',
    currentFameScore: 950,
    lastUpdated: new Date().toISOString(),
    description: 'CEO of Tesla, SpaceX, and Neuralink'
  },
  {
    id: 'taylor-swift',
    name: 'Taylor Swift',
    category: 'musician',
    currentFameScore: 900,
    lastUpdated: new Date().toISOString(),
    description: 'Singer-songwriter and cultural icon'
  },
  {
    id: 'lebron-james',
    name: 'LeBron James',
    category: 'athlete',
    currentFameScore: 880,
    lastUpdated: new Date().toISOString(),
    description: 'NBA basketball player'
  },
  {
    id: 'oprah-winfrey',
    name: 'Oprah Winfrey',
    category: 'media',
    currentFameScore: 850,
    lastUpdated: new Date().toISOString(),
    description: 'Media mogul and philanthropist'
  }
];

// Function to seed sample data into Firestore
export const seedSampleData = async () => {
  try {
    for (const profile of sampleProfiles) {
      await db.collection('famousProfiles').doc(profile.id).set(profile);
    }
    console.log('Sample data seeded successfully');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};