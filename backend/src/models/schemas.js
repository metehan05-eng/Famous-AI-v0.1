// Firestore Schema Examples for Famous AI
// These are example documents for each collection.
// All data is simulated and for entertainment purposes only.

// Collection: users
export const userSchemaExample = {
  uid: 'firebase-auth-uid-string', // Firebase Auth UID
  email: 'user@example.com',
  displayName: 'John Doe',
  famCoins: 1000, // Virtual tokens, no real monetary value
  createdAt: new Date().toISOString(), // ISO timestamp
  lastLogin: new Date().toISOString()
};

// Collection: famousProfiles
export const famousProfileSchemaExample = {
  id: 'unique-profile-id', // Unique identifier
  name: 'Elon Musk',
  category: 'entrepreneur', // e.g., actor, musician, athlete, politician
  currentFameScore: 850, // Integer 0-1000
  lastUpdated: new Date().toISOString(),
  description: 'CEO of Tesla and SpaceX'
};

// Collection: fameScoreHistory (can be a subcollection under famousProfiles)
export const fameScoreHistorySchemaExample = {
  profileId: 'unique-profile-id',
  score: 850,
  timestamp: new Date().toISOString(),
  explanation: 'Simulated increase due to recent media coverage' // AI-generated explanation
};

// Collection: userAllocations
export const userAllocationSchemaExample = {
  userId: 'firebase-auth-uid',
  profileId: 'unique-profile-id',
  allocatedFamCoins: 100, // Amount of virtual tokens allocated
  allocatedAt: new Date().toISOString()
};

// Collection: activityLogs
export const activityLogSchemaExample = {
  userId: 'firebase-auth-uid',
  action: 'allocated_famcoins', // e.g., login, allocate, view_dashboard
  details: 'Allocated 100 FamCoins to Elon Musk',
  timestamp: new Date().toISOString()
};