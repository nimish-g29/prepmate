const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import routes
const authRoutes = require('./routes/auth.js');
const matchRoutes = require('./routes/matchRoutes.js');
const userRoutes = require('./routes/userRoute.js');

const app = express();
const PORT = 5000;

require('dotenv').config();
console.log('Loaded OPENAI_API_KEY:', process.env.OPENAI_API_KEY);


const OpenAI = require('openai');
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/peermateDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/match', matchRoutes);
app.use('/api/users', userRoutes);

// ✅ UPDATED CHATBOT ROUTE
app.post('/api/chatbot', async (req, res) => {
  const { userMessage } = req.body;

  console.log("🤖 Received from user:", userMessage);

  if (!userMessage) {
    return res.status(400).json({ error: 'No userMessage provided' });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a helpful, friendly peer interview coach for PrepMate. Keep your answers short, clear, and practical."
        },
        { role: "user", content: userMessage }
      ]
    });

    const reply = completion.choices[0].message.content;
    console.log("✅ Bot reply:", reply);

    res.json({ reply });
  } catch (error) {
    console.error("❌ OpenAI error:", error);
    res.status(500).json({ error: "Something went wrong talking to OpenAI" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
