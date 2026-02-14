//matchcontroller
const User = require('../models/User');

const performMatching = async (email) => {
  const currentUser = await User.findOne({ email });

  if (!currentUser) throw new Error('User not found');

  const allUsers = await User.find({ email: { $ne: email } });

  const scoredMatches = allUsers.map((u) => {
    let score = 0;

    // Role match: +100
    if (u.role === currentUser.role) score += 100;

    // Skill overlap: +10 per skill
    const matchingSkills = u.skills.filter(skill => currentUser.skills.includes(skill));
    score += matchingSkills.length * 10;

    // Experience similarity: +5 if within 1 year
    const expDiff = Math.abs(parseInt(currentUser.experience) - parseInt(u.experience));
    if (!isNaN(expDiff) && expDiff <= 1) score += 5;

    return { user: u, score };
  });

  // Sort by score descending
  scoredMatches.sort((a, b) => b.score - a.score);

  // 🧩 Return top 3 matches as pairs: { peer1, peer2 }
  const topMatches = scoredMatches.slice(0, 3).map(match => ({
    peer1: currentUser,
    peer2: match.user,
    score: match.score
  }));

  return topMatches;
};

module.exports = { performMatching };
