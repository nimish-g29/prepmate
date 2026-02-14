//authroute

const express = require('express');
const router = express.Router();
const User = require('../models/User');

// ✅ POST /api/users — Add or update user
router.post('/', async (req, res) => {
  try {
    const { name, email, role, experience, skills } = req.body;

    let user = await User.findOne({ email });

    if (user) {
      const mergedSkills = Array.from(new Set([...(user.skills || []), ...(skills || [])]));
      user.skills = mergedSkills;
      user.role = role;
      user.experience = experience;

      await user.save();
      return res.status(200).json({ message: 'User already exists, updated skills.', user });
    }

    const newUser = new User({ name, email, role, experience, skills });
    await newUser.save();
    res.status(201).json(newUser);

  } catch (err) {
    console.error('Error saving/updating user:', err);
    res.status(500).json({ message: 'Error saving/updating user', error: err.message });
  }
});

// ✅ GET /api/users — Fetch all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching users', error: err.message });
  }
});

// ✅ PUT /api/users/:email — Update user
router.put('/users/:email', async (req, res) => {
  const { email } = req.params;
  const updatedData = req.body;

  try {
    const user = await User.findOneAndUpdate({ email }, updatedData, { new: true, upsert: false });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User updated successfully", user });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Failed to update user" });
  }
});

module.exports = router;
