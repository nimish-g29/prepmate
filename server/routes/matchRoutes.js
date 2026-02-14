// matchRoutes.js
const express = require('express');
const router = express.Router();
const { performMatching } = require('../controllers/matchController');

// GET /api/match/find-matches?email=xyz@gmail.com
router.get('/find-matches', async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: 'Email is required for matching' });
  }

  try {
    const matches = await performMatching(email);
    res.status(200).json({ matches });
  } catch (error) {
    console.error('Matching error:', error);
    res.status(500).json({ error: 'Failed to perform matching' });
  }
});

module.exports = router;
