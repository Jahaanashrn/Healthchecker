// Health Assistant Chat Application
class HealthAssistant {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.suggestionButtons = document.querySelectorAll('.suggestion-btn');
        
        // Dark Mode toggle
        this.darkModeToggle = document.getElementById('darkModeToggle');
        
        this.isTyping = false;
        this.messageQueue = [];
        
        // Load saved data
        this.loadUserData();
        
        // Enhanced AI responses with disease types and checkups
        this.aiResponses = {
            'diabetes': {
                keywords: ['diabetes', 'diabetic', 'blood sugar', 'glucose', 'frequent urination', 'thirst'],
                diseaseType: 'Metabolic Disorder',
                symptoms: ['Frequent urination', 'Increased thirst', 'Extreme hunger', 'Unexplained weight loss', 'Fatigue', 'Blurred vision'],
                checkups: ['Blood glucose test', 'HbA1c test', 'Kidney function test', 'Eye examination', 'Foot examination'],
                response: "Based on your symptoms, this could be **Type 2 Diabetes** (Metabolic Disorder).\n\n**Common Symptoms:** Frequent urination, increased thirst, extreme hunger, unexplained weight loss, fatigue, blurred vision.\n\n**Recommended Checkups:**\n• Blood glucose test\n• HbA1c test\n• Kidney function test\n• Eye examination\n• Foot examination\n\nPlease consult a healthcare provider for proper diagnosis and treatment."
            },
            'heart disease': {
                keywords: ['heart', 'chest pain', 'heart disease', 'cardiac', 'shortness of breath'],
                diseaseType: 'Cardiovascular Disease',
                symptoms: ['Chest pain or discomfort', 'Shortness of breath', 'Pain in arms, neck, jaw, or back', 'Nausea', 'Lightheadedness'],
                checkups: ['ECG/EKG', 'Echocardiogram', 'Stress test', 'Cardiac catheterization', 'Blood pressure monitoring'],
                response: "Based on your symptoms, this could be **Heart Disease** (Cardiovascular Disease).\n\n**Warning Signs:** Chest pain or discomfort, shortness of breath, pain in the arms, neck, jaw, or back, nausea, lightheadedness.\n\n**Recommended Checkups:**\n• ECG/EKG\n• Echocardiogram\n• Stress test\n• Cardiac catheterization\n• Blood pressure monitoring\n\n⚠️ **URGENT:** If experiencing chest pain, seek immediate medical attention!"
            },
            'hypertension': {
                keywords: ['high blood pressure', 'hypertension', 'headache', 'dizziness'],
                diseaseType: 'Cardiovascular Disease',
                symptoms: ['Headaches', 'Dizziness', 'Shortness of breath', 'Chest pain', 'Vision problems'],
                checkups: ['Blood pressure monitoring', 'ECG', 'Kidney function test', 'Eye examination'],
                response: "Based on your symptoms, this could be **Hypertension** (High Blood Pressure).\n\n**Common Symptoms:** Headaches, dizziness, shortness of breath, chest pain, vision problems.\n\n**Recommended Checkups:**\n• Blood pressure monitoring\n• ECG\n• Kidney function test\n• Eye examination\n\nRegular monitoring is essential for management."
            },
            'headache': {
                keywords: ['headache', 'head pain', 'migraine'],
                diseaseType: 'Neurological Disorder',
                symptoms: ['Throbbing pain', 'Sensitivity to light', 'Nausea', 'Dizziness'],
                checkups: ['Neurological examination', 'CT scan', 'MRI', 'Blood tests'],
                response: "Based on your symptoms, this could be **Migraine** or **Tension Headache** (Neurological Disorder).\n\n**Common Symptoms:** Throbbing pain, sensitivity to light, nausea, dizziness.\n\n**Recommended Checkups:**\n• Neurological examination\n• CT scan (if severe)\n• MRI (if persistent)\n• Blood tests\n\nFor severe or persistent headaches, consult a neurologist."
            },
            'respiratory': {
                keywords: ['cough', 'shortness of breath', 'chest tightness', 'wheezing'],
                diseaseType: 'Respiratory Disease',
                symptoms: ['Cough', 'Shortness of breath', 'Chest tightness', 'Wheezing', 'Fatigue'],
                checkups: ['Chest X-ray', 'Spirometry', 'Blood oxygen test', 'Allergy testing'],
                response: "Based on your symptoms, this could be **Asthma** or **Bronchitis** (Respiratory Disease).\n\n**Common Symptoms:** Cough, shortness of breath, chest tightness, wheezing, fatigue.\n\n**Recommended Checkups:**\n• Chest X-ray\n• Spirometry\n• Blood oxygen test\n• Allergy testing\n\nAvoid triggers and consult a pulmonologist if symptoms persist."
            },
            'gastrointestinal': {
                keywords: ['stomach pain', 'nausea', 'vomiting', 'diarrhea', 'abdominal pain'],
                diseaseType: 'Gastrointestinal Disorder',
                symptoms: ['Abdominal pain', 'Nausea', 'Vomiting', 'Diarrhea', 'Loss of appetite'],
                checkups: ['Endoscopy', 'Colonoscopy', 'Blood tests', 'Stool analysis'],
                response: "Based on your symptoms, this could be **Gastritis** or **IBS** (Gastrointestinal Disorder).\n\n**Common Symptoms:** Abdominal pain, nausea, vomiting, diarrhea, loss of appetite.\n\n**Recommended Checkups:**\n• Endoscopy\n• Colonoscopy\n• Blood tests\n• Stool analysis\n\nMaintain a food diary and consult a gastroenterologist."
            },
            'checkup': {
                keywords: ['checkup', 'physical', 'examination', 'annual'],
                diseaseType: 'Preventive Care',
                symptoms: [],
                checkups: ['Complete blood count', 'Blood pressure', 'Cholesterol test', 'Diabetes screening', 'Cancer screening'],
                response: "**Preventive Health Checkup Recommendations:**\n\n**Basic Annual Checkups:**\n• Complete blood count\n• Blood pressure measurement\n• Cholesterol test\n• Diabetes screening\n• Cancer screening (age-appropriate)\n\n**Additional Tests by Age:**\n• 18-39: Basic screening\n• 40-49: Mammogram (women), PSA (men)\n• 50+: Colonoscopy, bone density\n\nSchedule regular checkups with your primary care physician."
            },
            'bmi': {
                keywords: ['weight', 'height', 'bmi', 'underweight', 'overweight'],
                diseaseType: 'Nutritional Assessment',
                symptoms: [],
                checkups: ['BMI calculation', 'Body composition analysis', 'Nutritional assessment'],
                response: "I can help you calculate your BMI and assess your weight status. Please provide your height and weight.\n\n**BMI Categories:**\n• Underweight: < 18.5\n• Normal: 18.5 - 24.9\n• Overweight: 25 - 29.9\n• Obese: ≥ 30\n\nType your height (in cm) and weight (in kg) like: 'Height: 170cm, Weight: 65kg'"
            },
            'symptoms': {
                keywords: ['symptoms', 'signs', 'symptom'],
                diseaseType: 'General Assessment',
                symptoms: [],
                checkups: ['General physical examination', 'Blood tests', 'Imaging if needed'],
                response: "I can help you understand common symptoms of various conditions. However, I cannot diagnose medical conditions. If you're experiencing concerning symptoms, please consult with a healthcare professional for proper evaluation and treatment."
            },
            'general': {
                keywords: [],
                diseaseType: 'General Health',
                symptoms: [],
                checkups: ['General physical examination'],
                response: "I'm here to provide general health information and guidance. However, I cannot replace professional medical advice. For specific health concerns, symptoms, or medical conditions, please consult with a qualified healthcare provider."
            }
        };
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        // Send message on button click
        this.sendButton.addEventListener('click', () => this.sendMessage());
        
        // Send message on Enter key
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Suggestion button clicks
        this.suggestionButtons.forEach(button => {
            button.addEventListener('click', () => {
                const question = button.getAttribute('data-question');
                this.messageInput.value = question;
                this.sendMessage();
            });
        });
        
        // Dark Mode toggle
        this.darkModeToggle.addEventListener('click', () => this.toggleDarkMode());
        
        // Auto-resize input on mobile
        this.messageInput.addEventListener('input', () => {
            this.messageInput.style.height = 'auto';
            this.messageInput.style.height = this.messageInput.scrollHeight + 'px';
        });
    }
    
    toggleDarkMode() {
        const body = document.body;
        const isDark = body.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            body.removeAttribute('data-theme');
            this.darkModeToggle.innerHTML = '<i class="fas fa-moon"></i><span>Dark Mode</span>';
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            this.darkModeToggle.innerHTML = '<i class="fas fa-sun"></i><span>Light Mode</span>';
            localStorage.setItem('theme', 'dark');
        }
    }
    
    loadUserData() {
        const savedTheme = localStorage.getItem('theme');
        
        // Apply saved theme
        if (savedTheme === 'dark') {
            document.body.setAttribute('data-theme', 'dark');
            this.darkModeToggle.innerHTML = '<i class="fas fa-sun"></i><span>Light Mode</span>';
        }
    }
    
    sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message || this.isTyping) return;
        
        // Add user message
        this.addMessage(message, 'user');
        this.messageInput.value = '';
        this.messageInput.style.height = 'auto';
        
        // Simulate AI response
        this.simulateAIResponse(message);
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        
        const icon = document.createElement('i');
        icon.className = sender === 'user' ? 'fas fa-user' : 'fas fa-robot';
        avatar.appendChild(icon);
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const messageText = document.createElement('div');
        messageText.className = 'message-text';
        
        // Handle markdown-like formatting for AI responses
        if (sender === 'ai') {
            messageText.innerHTML = this.formatResponse(text);
        } else {
            messageText.textContent = text;
        }
        
        const messageTime = document.createElement('div');
        messageTime.className = 'message-time';
        messageTime.textContent = this.getCurrentTime();
        
        content.appendChild(messageText);
        content.appendChild(messageTime);
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    formatResponse(text) {
        // Convert markdown-like formatting to HTML
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>')
            .replace(/⚠️/g, '<span style="color: #e74c3c;">⚠️</span>');
    }
    
    simulateAIResponse(userMessage) {
        this.isTyping = true;
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate processing time
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateAIResponse(userMessage);
            this.addMessage(response, 'ai');
            this.isTyping = false;
        }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
    }
    
    generateAIResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Check for BMI/weight calculation
        if (this.isBMICalculation(lowerMessage)) {
            return this.calculateBMI(userMessage);
        }
        
        // Check for matching keywords
        for (const [category, data] of Object.entries(this.aiResponses)) {
            for (const keyword of data.keywords) {
                if (lowerMessage.includes(keyword)) {
                    return data.response;
                }
            }
        }
        
        // If no specific match, provide general response
        return this.aiResponses.general.response;
    }
    
    isBMICalculation(message) {
        const bmiPatterns = [
            /height.*weight/i,
            /weight.*height/i,
            /bmi/i,
            /height:\s*\d+.*weight:\s*\d+/i,
            /weight:\s*\d+.*height:\s*\d+/i
        ];
        
        return bmiPatterns.some(pattern => pattern.test(message));
    }
    
    calculateBMI(message) {
        // Extract height and weight from message
        const heightMatch = message.match(/(?:height|ht)[:\s]*(\d+(?:\.\d+)?)\s*(?:cm|centimeters?|centimetres?)/i);
        const weightMatch = message.match(/(?:weight|wt)[:\s]*(\d+(?:\.\d+)?)\s*(?:kg|kilograms?|kilos?)/i);
        
        if (!heightMatch || !weightMatch) {
            return "Please provide your height and weight in the format: 'Height: 170cm, Weight: 65kg' or 'I am 170cm tall and weigh 65kg'";
        }
        
        const height = parseFloat(heightMatch[1]);
        const weight = parseFloat(weightMatch[1]);
        
        if (height <= 0 || weight <= 0) {
            return "Please provide valid height and weight values.";
        }
        
        // Calculate BMI: weight (kg) / height (m)²
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        
        // Determine BMI category
        let category, status, color;
        if (bmi < 18.5) {
            category = "Underweight";
            status = "You are underweight. Consider consulting a nutritionist.";
            color = "#3498db";
        } else if (bmi < 25) {
            category = "Normal Weight";
            status = "Your weight is within the healthy range.";
            color = "#27ae60";
        } else if (bmi < 30) {
            category = "Overweight";
            status = "You are overweight. Consider lifestyle changes and consult a healthcare provider.";
            color = "#f39c12";
        } else {
            category = "Obese";
            status = "You are in the obese category. Please consult a healthcare provider for guidance.";
            color = "#e74c3c";
        }
        
        return `**BMI Analysis Results:**\n\n**Your BMI:** ${bmi.toFixed(1)}\n**Category:** ${category}\n**Status:** ${status}\n\n**BMI Categories:**\n• Underweight: < 18.5\n• Normal: 18.5 - 24.9\n• Overweight: 25 - 29.9\n• Obese: ≥ 30\n\n**Recommendations:**\n• Maintain a balanced diet\n• Regular exercise\n• Consult healthcare provider for personalized advice\n• Monitor weight regularly`;
    }
    
    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai-message typing-indicator';
        typingDiv.id = 'typingIndicator';
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        
        const icon = document.createElement('i');
        icon.className = 'fas fa-robot';
        avatar.appendChild(icon);
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const typingText = document.createElement('div');
        typingText.className = 'message-text typing-text';
        typingText.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        
        content.appendChild(typingText);
        
        typingDiv.appendChild(avatar);
        typingDiv.appendChild(content);
        
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    getCurrentTime() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
    }
    
    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    // Method for easy integration with real AI APIs
    async sendToAI(message) {
        // This method can be easily modified to integrate with OpenAI API or other AI services
        // Example implementation:
        /*
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    // Add any additional parameters needed for your AI service
                })
            });
            
            const data = await response.json();
            return data.response;
        } catch (error) {
            console.error('Error sending message to AI:', error);
            return 'I apologize, but I\'m having trouble processing your request right now. Please try again later.';
        }
        */
        
        // For now, return the mock response
        return this.generateAIResponse(message);
    }
}

// Add typing indicator styles
const style = document.createElement('style');
style.textContent = `
    .typing-text {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 15px 20px;
    }
    
    .typing-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: #95a5a6;
        animation: typing 1.4s infinite ease-in-out;
    }
    
    .typing-dot:nth-child(1) { animation-delay: -0.32s; }
    .typing-dot:nth-child(2) { animation-delay: -0.16s; }
    
    @keyframes typing {
        0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
        }
        40% {
            transform: scale(1);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HealthAssistant();
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HealthAssistant;
} 