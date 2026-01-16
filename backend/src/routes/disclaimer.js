import express from 'express';

const router = express.Router();

// GET /disclaimer - Return legal disclaimer for the platform
router.get('/', (req, res) => {
  const disclaimer = {
    title: 'Legal Disclaimer',
    content: `
This platform, Famous AI, is designed for entertainment and educational purposes only. All features, including Fame Scores, FamCoin allocations, and performance simulations, are entirely virtual and simulated.

Important Notices:

- This is NOT a real stock trading or investment platform.
- This is NOT gambling.
- This is NOT financial advice.
- FamCoin has NO real-world monetary value.
- No real money can be deposited, withdrawn, or exchanged.
- All data and scores are simulated based on publicly available information and AI analysis for entertainment.
- Users participate at their own risk, though no financial risk is involved.
- The platform does not guarantee accuracy of any simulated data.

By using this platform, you agree that all interactions are for fun and learning only.
    `.trim()
  };

  res.json(disclaimer);
});

export default router;