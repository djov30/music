# NeuralFlow API

A simple Express.js REST API for the NeuralFlow platform, providing endpoints for AI features, pricing tiers, and contact form submissions.

## Prerequisites

- Node.js v14+
- npm v6+

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

The server starts on **http://localhost:3000** by default. To use a different port, set the `PORT` environment variable:

```bash
PORT=8080 npm start
```

## API Endpoints

### GET /api/features

Returns a list of 3 NeuralFlow AI features.

**Response example:**
```json
[
  {
    "id": 1,
    "name": "Neural Text Generation",
    "description": "Generate human-like text...",
    "icon": "brain"
  }
]
```

---

### GET /api/pricing

Returns a list of 3 pricing tier objects (Starter, Pro, Enterprise).

**Response example:**
```json
[
  {
    "id": 1,
    "tier": "Starter",
    "price": 0,
    "currency": "USD",
    "billingCycle": "month",
    "features": ["1,000 API calls/month", "..."]
  }
]
```

---

### POST /api/contact

Accepts a contact form submission and logs it to the console.

**Request body (JSON):**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "message": "I'd like to learn more about your enterprise plan."
}
```

**Success response (200):**
```json
{
  "success": true,
  "message": "Thank you for reaching out! We will get back to you shortly."
}
```

**Error response (400) — when required fields are missing:**
```json
{
  "error": "Missing required fields: name, email, and message are required."
}
```

## Project Structure

```
/
├── src/
│   └── server.js      # Main Express application
├── package.json
└── README.md
```
