// DJOV AI Chat Widget
class DJOVChatWidget {
  constructor(apiEndpoint = 'http://localhost:3000/api/chat') {
    this.apiEndpoint = apiEndpoint;
    this.conversationHistory = [];
    this.isOpen = false;
    this.init();
  }

  init() {
    this.injectStyles();
    this.createWidget();
    this.attachEventListeners();
  }

  injectStyles() {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'chat-widget.css';
    document.head.appendChild(link);
  }

  createWidget() {
    const widgetHTML = `
      <div id="djov-chat-widget" class="chat-widget">
        <button id="chat-toggle-btn" class="chat-toggle-btn" aria-label="Toggle chat">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>

        <div id="chat-window" class="chat-window">
          <div class="chat-header">
            <h3>DJOV Assistant</h3>
            <button id="chat-close-btn" class="chat-close-btn" aria-label="Close chat">&times;</button>
          </div>

          <div id="chat-messages" class="chat-messages">
            <div class="message bot-message">
              <div class="message-content">
                👋 Hey! I'm the DJOV Assistant. Ask me anything about our DJ services, events, or music!
              </div>
            </div>
          </div>

          <div class="chat-input-container">
            <input
              type="text"
              id="chat-input"
              class="chat-input"
              placeholder="Type your message..."
              autocomplete="off"
            />
            <button id="chat-send-btn" class="chat-send-btn" aria-label="Send message">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', widgetHTML);
  }

  attachEventListeners() {
    const toggleBtn = document.getElementById('chat-toggle-btn');
    const closeBtn = document.getElementById('chat-close-btn');
    const sendBtn = document.getElementById('chat-send-btn');
    const input = document.getElementById('chat-input');

    toggleBtn.addEventListener('click', () => this.toggleChat());
    closeBtn.addEventListener('click', () => this.closeChat());
    sendBtn.addEventListener('click', () => this.sendMessage());

    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.sendMessage();
      }
    });
  }

  toggleChat() {
    const chatWindow = document.getElementById('chat-window');
    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      chatWindow.classList.add('open');
      document.getElementById('chat-input').focus();
    } else {
      chatWindow.classList.remove('open');
    }
  }

  closeChat() {
    this.isOpen = false;
    document.getElementById('chat-window').classList.remove('open');
  }

  async sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();

    if (!message) return;

    // Clear input
    input.value = '';

    // Add user message to chat
    this.addMessage(message, 'user');

    // Show typing indicator
    this.showTypingIndicator();

    try {
      // Send to API
      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          conversationHistory: this.conversationHistory
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();

      // Update conversation history
      this.conversationHistory = data.conversationHistory;

      // Remove typing indicator
      this.removeTypingIndicator();

      // Add bot response
      this.addMessage(data.message, 'bot');

    } catch (error) {
      console.error('Chat error:', error);
      this.removeTypingIndicator();
      this.addMessage('Sorry, I encountered an error. Please try again.', 'bot', true);
    }
  }

  addMessage(text, sender, isError = false) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message ${isError ? 'error-message' : ''}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;

    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  showTypingIndicator() {
    const messagesContainer = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'message bot-message';
    typingDiv.innerHTML = `
      <div class="message-content typing-indicator">
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
      indicator.remove();
    }
  }
}

// Initialize widget when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.djovChat = new DJOVChatWidget();
  });
} else {
  window.djovChat = new DJOVChatWidget();
}
