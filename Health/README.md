# Health Assistant - AI-Powered Health Support

A modern, responsive web application that provides an AI-powered health assistant interface. Users can ask questions about symptoms, diseases, and health checkups through an intuitive chat interface.

## Features

### 🎨 **Modern UI/UX**
- Clean, responsive design with health-themed colors
- Glassmorphism effects with backdrop blur
- Smooth animations and transitions
- Mobile-friendly responsive layout

### 💬 **Interactive Chat Interface**
- Real-time chat with AI assistant
- Typing indicators for realistic experience
- Message timestamps
- Auto-scroll to latest messages
- Support for both user and AI messages

### 🚀 **Smart Features**
- Pre-defined health question suggestions
- Mock AI responses for common health topics
- Easy integration preparation for real AI APIs
- Keyboard shortcuts (Enter to send)

### 📱 **Responsive Design**
- Works perfectly on desktop, tablet, and mobile
- Adaptive layout for different screen sizes
- Touch-friendly interface

## Health Topics Covered

The assistant can provide information about:
- **Diabetes symptoms and management**
- **Heart disease warning signs**
- **Headache relief and treatment**
- **Physical checkup frequency**
- **Healthy diet recommendations**
- **Exercise benefits and guidelines**
- **General health information**

## Quick Start

1. **Download/Clone** the project files
2. **Open** `index.html` in your web browser
3. **Start chatting** with the health assistant!

No server setup required - it's a pure HTML/CSS/JavaScript application.

## File Structure

```
Health Assistant/
├── index.html          # Main HTML file
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## How to Use

### Basic Usage
1. Type your health question in the chat input
2. Press Enter or click the send button
3. Receive AI-generated response
4. Use suggestion buttons for quick questions

### Suggestion Buttons
Click any of the pre-defined health questions below the chat to instantly ask the AI assistant.

## Integration with Real AI APIs

The application is designed for easy integration with real AI services like OpenAI API. Here's how to modify it:

### 1. Update the `sendToAI` method in `script.js`:

```javascript
async sendToAI(message) {
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_API_KEY'
            },
            body: JSON.stringify({
                message: message,
                model: 'gpt-3.5-turbo', // or your preferred model
                max_tokens: 500
            })
        });
        
        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('Error sending message to AI:', error);
        return 'I apologize, but I\'m having trouble processing your request right now. Please try again later.';
    }
}
```

### 2. Replace the mock response system:

```javascript
// Replace this line in simulateAIResponse method:
const response = this.generateAIResponse(userMessage);

// With this:
const response = await this.sendToAI(userMessage);
```

### 3. Backend API Setup (Example with Node.js/Express):

```javascript
const express = require('express');
const OpenAI = require('openai');

const app = express();
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.post('/api/chat', async (req, res) => {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are a helpful health assistant. Provide accurate, helpful health information while always recommending professional medical consultation for serious concerns."
                },
                {
                    role: "user",
                    content: req.body.message
                }
            ],
            max_tokens: 500
        });
        
        res.json({ response: completion.choices[0].message.content });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get AI response' });
    }
});
```

## Customization

### Adding New Health Topics
Edit the `aiResponses` object in `script.js`:

```javascript
'new-topic': {
    keywords: ['keyword1', 'keyword2'],
    response: "Your response text here..."
}
```

### Styling Changes
Modify `styles.css` to change colors, fonts, or layout:

```css
/* Change primary color */
:root {
    --primary-color: #your-color;
}
```

### Adding More Suggestions
Add new suggestion buttons in `index.html`:

```html
<button class="suggestion-btn" data-question="Your question here">
    <i class="fas fa-icon-name"></i>
    Button text
</button>
```

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox/Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Font Awesome** - Icons
- **Google Fonts** - Typography

## Features in Detail

### Animations
- Heartbeat animation for the logo
- Slide-in animations for messages
- Typing indicator with bouncing dots
- Hover effects on buttons
- Smooth transitions throughout

### Responsive Design
- Desktop: Two-column layout (chat + suggestions)
- Tablet: Stacked layout with responsive grid
- Mobile: Single-column layout optimized for touch

### Accessibility
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- High contrast colors
- Focus indicators

## Medical Disclaimer

⚠️ **Important**: This application provides general health information only and should not replace professional medical advice. Always consult with qualified healthcare providers for medical concerns, diagnosis, and treatment.

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to contribute by:
- Adding new health topics
- Improving the UI/UX
- Adding new features
- Fixing bugs
- Improving documentation

## Support

For questions or issues, please open an issue in the project repository.

---

**Built with ❤️ for better health information access** 