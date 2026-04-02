const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files from current directory

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// System prompt for the DJOV assistant
const SYSTEM_PROMPT = `You are a helpful AI assistant for DJOV Media, a professional DJ service.
Your role is to:
- Answer questions about DJ services, bookings, and events
- Provide information about music genres and DJ equipment
- Help visitors understand DJOV's offerings
- Be friendly, professional, and enthusiastic about music and events

DJOV Media offers:
- Professional DJ services for weddings, corporate events, and parties
- Custom music curation and playlist creation
- Professional sound and lighting equipment
- Years of experience in creating memorable events

Be conversational, helpful, and always represent the DJOV brand professionally.`;

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Build messages array from conversation history
    const messages = [
      ...conversationHistory,
      { role: 'user', content: message }
    ];

    // Call Claude API
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages
    });

    const assistantMessage = response.content[0].text;

    res.json({
      message: assistantMessage,
      conversationHistory: [
        ...conversationHistory,
        { role: 'user', content: message },
        { role: 'assistant', content: assistantMessage }
      ]
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Failed to process message',
      details: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'DJOV AI Agent is running' });
});

app.listen(PORT, () => {
  console.log(`🎵 DJOV AI Agent server running on port ${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/chat`);
});
