const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET /api/features — returns 3 AI features
app.get('/api/features', (req, res) => {
  res.json([
    {
      id: 1,
      name: 'Neural Text Generation',
      description: 'Generate human-like text with advanced transformer models fine-tuned for domain-specific tasks.',
      icon: 'brain',
    },
    {
      id: 2,
      name: 'Intelligent Data Analysis',
      description: 'Automatically extract insights and patterns from complex datasets using machine learning pipelines.',
      icon: 'chart-bar',
    },
    {
      id: 3,
      name: 'Real-Time Predictions',
      description: 'Deploy low-latency inference endpoints for real-time AI predictions at any scale.',
      icon: 'lightning-bolt',
    },
  ]);
});

// GET /api/pricing — returns 3 pricing tier objects
app.get('/api/pricing', (req, res) => {
  res.json([
    {
      id: 1,
      tier: 'Starter',
      price: 0,
      currency: 'USD',
      billingCycle: 'month',
      features: [
        '1,000 API calls/month',
        'Basic text generation',
        'Community support',
        '1 project',
      ],
    },
    {
      id: 2,
      tier: 'Pro',
      price: 49,
      currency: 'USD',
      billingCycle: 'month',
      features: [
        '100,000 API calls/month',
        'All AI features',
        'Priority email support',
        'Up to 10 projects',
        'Advanced analytics',
      ],
    },
    {
      id: 3,
      tier: 'Enterprise',
      price: 299,
      currency: 'USD',
      billingCycle: 'month',
      features: [
        'Unlimited API calls',
        'All AI features',
        'Dedicated account manager',
        'Unlimited projects',
        'SLA guarantee',
        'Custom model fine-tuning',
      ],
    },
  ]);
});

// POST /api/contact — accepts name, email, message and logs them
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'Missing required fields: name, email, and message are required.',
    });
  }

  console.log('--- New Contact Form Submission ---');
  console.log(`Name:    ${name}`);
  console.log(`Email:   ${email}`);
  console.log(`Message: ${message}`);
  console.log('-----------------------------------');

  res.status(200).json({
    success: true,
    message: 'Thank you for reaching out! We will get back to you shortly.',
  });
});

app.listen(PORT, () => {
  console.log(`NeuralFlow API server running on http://localhost:${PORT}`);
});

module.exports = app;
