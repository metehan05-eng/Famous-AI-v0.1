# Deployment Notes for Famous AI Backend

## Overview
The Famous AI backend is built with Node.js and Express.js, designed to run on Firebase Functions for scalability. The frontend can be deployed on Firebase Hosting for a seamless PWA experience.

## Prerequisites
- Firebase account and project
- Node.js installed
- Firebase CLI installed (`npm install -g firebase-tools`)

## Firebase Project Setup
1. Go to [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Enable the following services:
   - **Firestore Database**: For storing user data, profiles, and allocations.
   - **Firebase Authentication**: For user login via Firebase Auth.
   - **Firebase Functions**: For serverless backend execution.
   - **Firebase Hosting**: For frontend deployment (optional).

## Backend Deployment (Firebase Functions)
1. **Initialize Firebase in the backend directory**:
   ```
   cd backend
   firebase login
   firebase init functions
   ```
   - Select your Firebase project.
   - Choose JavaScript (adjust for ES modules).
   - Do not overwrite existing files.

2. **Adapt the code for Firebase Functions**:
   - Move `src/` to `functions/src/`.
   - Update `functions/package.json` to include all dependencies from `backend/package.json`.
   - Add `"type": "module"` to `functions/package.json` for ES modules.
   - Create `functions/index.js` as the entry point:
     ```javascript
     import * as functions from 'firebase-functions';
     import app from './src/index.js';

     export const api = functions.https.onRequest(app);
     ```

3. **Environment Variables**:
   - For local development, use `.env` file.
   - For production, set via Firebase Functions config:
     ```
     firebase functions:config:set
       firebase.project_id="your-project-id"
       firebase.private_key="-----BEGIN PRIVATE KEY-----\nYOUR_KEY\n-----END PRIVATE KEY-----\n"
       firebase.client_email="your-email"
       openai.key="your-openai-api-key"
     ```
   - Access in code: `functions.config().firebase.project_id`

4. **Deploy Functions**:
   ```
   firebase deploy --only functions
   ```

## Frontend Deployment (Firebase Hosting)
1. **Build the frontend** (assuming a build process exists).
2. **Initialize Hosting**:
   ```
   firebase init hosting
   ```
   - Select the public directory (e.g., `frontend/public`).
3. **Deploy Hosting**:
   ```
   firebase deploy --only hosting
   ```

## Firestore Security Rules
Add rules in Firebase Console > Firestore > Rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    // Famous profiles are public read
    match /famousProfiles/{profileId} {
      allow read: if true;
      allow write: if false; // Admin only
    }
    // Allocations and logs private to user
    match /userAllocations/{allocationId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    match /activityLogs/{logId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    // History public or based on profile
    match /fameScoreHistory/{historyId} {
      allow read: if true;
    }
  }
}
```

## Additional Notes
- **CORS**: Ensure CORS is configured in Express for the frontend domain.
- **Rate Limiting**: Already implemented; adjust limits as needed.
- **AI Integration**: If using OpenAI, ensure the API key is securely stored.
- **Scheduled Updates**: Use Firebase Scheduler to periodically call the fame score update function.
- **Monitoring**: Use Firebase Console to monitor function logs and performance.
- **Scaling**: Firebase Functions auto-scale; monitor usage to avoid costs.

## Testing
- Test locally with `firebase emulators:start`
- Use Firebase Test Lab for end-to-end testing.

This setup ensures a secure, scalable deployment for the Famous AI platform.