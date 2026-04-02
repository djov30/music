# DJOV Media - AI-Powered Website

A professional DJ service website with an integrated AI chatbot assistant powered by Claude (Anthropic).

## Features

- 🎵 **Professional DJ Landing Page** - Modern, responsive design showcasing DJOV Media services
- 🤖 **AI Chat Assistant** - Intelligent chatbot powered by Claude that can:
  - Answer questions about DJ services
  - Help with bookings and inquiries
  - Provide information about events and music
  - Engage visitors 24/7
- 💬 **Interactive Chat Widget** - Beautiful, customizable chat interface
- 🎨 **Responsive Design** - Works perfectly on desktop and mobile devices

## Tech Stack

### Frontend
- HTML5, CSS3, JavaScript
- Bootstrap 4
- Custom chat widget with modern UI

### Backend
- Node.js + Express
- Anthropic Claude API (claude-sonnet-4-6)
- CORS enabled for cross-origin requests

## Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **Anthropic API Key** - [Get your key here](https://console.anthropic.com/)
- **Git** (for version control)

## Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd music
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:

```env
ANTHROPIC_API_KEY=your_actual_api_key_here
PORT=3000
```

**Important:** Never commit your `.env` file to version control!

## Usage

### Development Mode

Start the server with auto-reload on code changes:

```bash
npm run dev
```

### Production Mode

Start the server in production:

```bash
npm start
```

The server will start on `http://localhost:3000`

### Accessing the Website

1. Open your browser and navigate to: `http://localhost:3000`
2. You'll see the DJOV Media landing page
3. Look for the purple chat bubble in the bottom-right corner
4. Click it to start chatting with the AI assistant!

## Project Structure

```
music/
├── server.js              # Express server + Claude API integration
├── package.json           # Node.js dependencies
├── .env                   # Environment variables (not in git)
├── .env.example          # Environment variables template
├── .gitignore            # Git ignore rules
├── index.html            # Main landing page
├── landing.css           # Landing page styles
├── chat-widget.js        # Chat widget JavaScript
├── chat-widget.css       # Chat widget styles
├── img/                  # Image assets
│   ├── DJOV copy.jpg
│   ├── djset1.jpg
│   └── djset2.jpg
└── README.md             # This file
```

## API Endpoints

### POST `/api/chat`

Send a message to the AI assistant.

**Request:**
```json
{
  "message": "Tell me about your DJ services",
  "conversationHistory": []
}
```

**Response:**
```json
{
  "message": "I'd be happy to tell you about DJOV Media's services...",
  "conversationHistory": [
    {"role": "user", "content": "Tell me about your DJ services"},
    {"role": "assistant", "content": "I'd be happy to tell you about..."}
  ]
}
```

### GET `/api/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "DJOV AI Agent is running"
}
```

## Customization

### Modify the AI Assistant's Personality

Edit the `SYSTEM_PROMPT` in `server.js` to change how the assistant behaves:

```javascript
const SYSTEM_PROMPT = `You are a helpful AI assistant for DJOV Media...`;
```

### Customize the Chat Widget Appearance

Edit `chat-widget.css` to change colors, sizing, and styling:

```css
/* Change the gradient colors */
.chat-toggle-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Change API Endpoint

If deploying to production, update the API endpoint in `chat-widget.js`:

```javascript
window.djovChat = new DJOVChatWidget('https://your-production-domain.com/api/chat');
```

## Deployment

### Option 1: Traditional Hosting

1. **Deploy the backend** (server.js) to a Node.js hosting service:
   - [Heroku](https://www.heroku.com/)
   - [Railway](https://railway.app/)
   - [Render](https://render.com/)
   - [DigitalOcean](https://www.digitalocean.com/)

2. **Deploy the frontend** to:
   - [GitHub Pages](https://pages.github.com/)
   - [Netlify](https://www.netlify.com/)
   - [Vercel](https://vercel.com/)

3. **Update the API endpoint** in `chat-widget.js` to point to your deployed backend

### Option 2: All-in-One Hosting

Deploy everything together on:
- [Railway](https://railway.app/)
- [Render](https://render.com/)
- [Fly.io](https://fly.io/)

### Environment Variables for Production

Make sure to set these environment variables in your hosting platform:

```
ANTHROPIC_API_KEY=your_api_key
PORT=3000
```

## Security Notes

- ⚠️ Never expose your `ANTHROPIC_API_KEY` in client-side code
- ✅ The API key is only used in the backend (server.js)
- ✅ `.gitignore` prevents committing sensitive files
- ✅ Rate limiting should be added for production use

## Troubleshooting

### Chat widget not appearing

1. Check browser console for errors (F12)
2. Ensure the server is running (`npm start`)
3. Verify `chat-widget.js` and `chat-widget.css` are loaded

### API errors

1. Verify your `ANTHROPIC_API_KEY` is correct in `.env`
2. Check if you have API credits remaining
3. Look at server logs for detailed error messages

### CORS errors

- The server has CORS enabled by default
- If deploying separately, update CORS settings in `server.js`

## Future Enhancements

Potential features to add:

- [ ] Conversation history persistence (database)
- [ ] User authentication
- [ ] Rate limiting and abuse prevention
- [ ] Analytics and usage tracking
- [ ] Multi-language support
- [ ] Voice input/output
- [ ] Integration with booking systems
- [ ] Admin dashboard for monitoring conversations

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.

## Support

For questions or issues:
- Create an issue on GitHub
- Contact DJOV Media

## Credits

- **AI**: Claude by Anthropic
- **Design**: DJOV Media Team
- **Icons**: Font Awesome

---

Made with ❤️ by DJOV Media | Powered by Claude AI