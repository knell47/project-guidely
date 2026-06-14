// Advanced Stateful AI Assistant Simulation
// Features: Conversational memory, Deep Regex matching, Rich UI (Cards & Chips)

let aiState = {
    context: 'IDLE', // can be ASKED_PREFERENCE, BOOKING_INTENT, etc.
    userName: ''
};

const advancedKnowledgeBase = [
    {
        name: 'navigation_routing',
        priority: 100, // Highest priority, exact commands
        match: (text) => /\b(go to pilgrim schemes|set up profile|show me profile|open discover|explore youth trips)\b/i.test(text),
        handler: (text) => {
            if (text.includes('profile')) {
                setTimeout(() => window.location.href = 'profile-setup.html', 1500);
                return { text: `Navigating to your Travel Preference Profile...` };
            }
            if (text.includes('schemes')) {
                setTimeout(() => window.location.href = 'govt-schemes.html', 1500);
                return { text: `Taking you to Government Schemes & Discounts...` };
            }
            if(text.includes('discover') || text.includes('youth trips')) {
                setTimeout(() => window.location.href = 'discover.html', 1500);
                return { text: `Opening AI Discover to find the best spots...` };
            }
        }
    },
    {
        name: 'find_places',
        priority: 90,
        match: (text) => /\b(find|search|looking for|where|place|places|destinations|nearby|recommend|suggest|visit)\b/i.test(text),
        handler: (text) => {
            // Immediate answer if they specified preference in the same sentence
            if (/\b(adventure|youth|student|trek|trekking)\b/i.test(text)) {
                return advancedKnowledgeBase.find(i => i.name === 'preference_adventure').handler();
            }
            if (/\b(peaceful|temple|religious|relaxing|senior|parents)\b/i.test(text)) {
                return advancedKnowledgeBase.find(i => i.name === 'preference_peaceful').handler();
            }
            
            aiState.context = 'ASKED_PREFERENCE';
            return {
                text: `I'd love to help you find the absolute best place! <br><br>To make sure it perfectly fits what you need, are you looking for a **Peaceful/Spiritual** environment or something more **Adventurous/Youth-friendly**?`,
                chips: ["Peaceful / Pilgrimage", "Adventure / Youth", "Budget Student Trips"]
            };
        }
    },
    {
        name: 'preference_peaceful',
        priority: 80,
        match: (text) => (aiState.context === 'ASKED_PREFERENCE' && /\b(peaceful|pilgrimage|religious|temple|relaxing|senior|parents)\b/i.test(text)) || /\b(peaceful|temple)\b/i.test(text),
        handler: () => {
            aiState.context = 'IDLE';
            return {
                text: `Perfect. For a deeply peaceful and spiritual experience, **Puri** is our top recommendation. It's fully optimized for comfort with VIP Darshan passes and high accessibility.`,
                html: `
                    <div class="ai-place-card">
                        <div class="ai-card-img" style="background: linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&q=80') center/cover;"></div>
                        <div class="ai-card-body">
                            <h4>Puri, Odisha</h4>
                            <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 0.5rem;">4.9 • Highly Accessible</p>
                            <button onclick="window.location.href='place-details.html'" class="ai-btn-primary">View Details & Book</button>
                        </div>
                    </div>
                `,
                chips: ["Show me Government Schemes instead"]
            };
        }
    },
    {
        name: 'preference_adventure',
        priority: 80,
        match: (text) => (aiState.context === 'ASKED_PREFERENCE' && /\b(adventure|student|budget|trek|trekking|youth|fun)\b/i.test(text)) || /\b(adventure|student|budget|trek)\b/i.test(text),
        handler: () => {
            aiState.context = 'IDLE';
            return {
                text: `Excellent. If you want an adrenaline rush on a smart budget, we have incredible trekking trails and youth camping at **Simlipal National Park**, or surfing at the **Konark Marine Drive**.`,
                html: `
                    <div class="ai-place-card">
                        <div class="ai-card-img" style="background: var(--color-surface-hover);"></div>
                        <div class="ai-card-body">
                            <h4>Simlipal National Park</h4>
                            <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 0.5rem;">Safari • Student Budget</p>
                            <button onclick="window.location.href='discover.html'" class="ai-btn-secondary">Explore Youth Trips</button>
                        </div>
                    </div>
                `,
                chips: ["What about peaceful places?"]
            };
        }
    },
    {
        name: 'schemes',
        priority: 70,
        match: (text) => /\b(scheme|schems|government|free|subsidy|yojana|discount|student pass|concession)\b/i.test(text),
        handler: () => {
            return {
                text: `We help process government subsidies to make your trip highly affordable. <br><br>• For seniors: **100% Free Travel** via Govt Yojana.<br>• For students: **50% Railway Concessions**.<br><br>Would you like to visit our schemes portal?`,
                chips: ["Go to Pilgrim Schemes"]
            };
        }
    },
    {
        name: 'help',
        priority: 50,
        match: (text) => /\b(help|how do i|confused|lost|dont understand)\b/i.test(text),
        handler: () => {
            return {
                text: `I'm here to ensure you have a seamless experience. Do you want me to help you find a great travel destination, setup your medical/student profile, or show you available government discounts?`,
                chips: ["Find places to visit", "Set up Profile", "Go to Pilgrim Schemes"]
            };
        }
    },
    {
        name: 'greeting',
        priority: 10, // Lowest specific priority
        match: (text) => /\b(hello|hi|hey|namaste|greetings)\b/i.test(text),
        handler: () => {
            return {
                text: `Welcome. I am your advanced Guidely Travel Expert. I can help you find curated destinations, book certified guides, or apply for government travel schemes. How can I assist you today?`,
                chips: ["Find places to visit", "Go to Pilgrim Schemes"]
            };
        }
    }
];

function processUserMessage(userText) {
    const text = userText.toLowerCase().replace(/[^\w\s]/gi, ' ');
    
    // Sort knowledge base by priority (highest first)
    const sortedKB = [...advancedKnowledgeBase].sort((a, b) => b.priority - a.priority);
    
    for (const intent of sortedKB) {
        if (intent.match(text)) {
            return intent.handler(text);
        }
    }
    
    // Fallback if no intent matches
    return {
        text: `I specialize in helping you find the perfect travel spots in Odisha, processing government/student discounts, and booking accessible tours. <br><br>Could you clarify if you're looking to **find a place**, **check discounts**, or **set up your profile**?`,
        chips: ["Find places to visit", "Go to Pilgrim Schemes", "Set up Profile"]
    };
}


function initAIAssistant() {
    // 1. Inject HTML for the widget
    const widgetHTML = `
        <div class="ai-widget-container" id="aiWidget">
            <div class="ai-chat-window" id="aiChatWindow">
                <div class="ai-chat-header">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div class="ai-avatar">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                        </div>
                        <div>
                            <div style="font-weight: 600;">Guidely Expert</div>
                            <div style="font-size: 0.75rem; opacity: 0.8; display:flex; align-items:center; gap:4px;">
                                <span style="display:inline-block; width:6px; height:6px; background:var(--color-text-inverse); border-radius:50%;"></span> Active
                            </div>
                        </div>
                    </div>
                    <button class="ai-close-btn" onclick="toggleAIChat()">✖</button>
                </div>
                
                <div class="ai-chat-messages" id="aiChatMessages">
                    <div class="msg-bubble msg-ai">
                        Welcome. I am your Guidely AI Travel Expert. You can ask me to find places, apply for student/senior discounts, or help you book a guide.
                        <div class="ai-chip-container" style="margin-top:0.75rem;">
                            <button class="ai-chip" onclick="handleChipClick('Find places to visit')">Find places to visit</button>
                            <button class="ai-chip" onclick="handleChipClick('Go to Pilgrim Schemes')">Government Schemes</button>
                        </div>
                    </div>
                </div>
                
                <div class="ai-chat-input-area">
                    <input type="text" id="aiChatInput" class="ai-input" placeholder="Message Guidely AI...">
                    <button class="ai-send-btn" onclick="sendUserMessage()">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    </button>
                </div>
            </div>

            <button class="ai-floating-btn" onclick="toggleAIChat()">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.5rem;"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                Ask AI
            </button>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', widgetHTML);

    // 2. Inject CSS for the widget - Map directly to global style.css variables
    const styles = `
        .ai-widget-container { position: fixed; bottom: 2rem; right: 2rem; z-index: 9999; font-family: var(--font-sans); }
        .ai-floating-btn { display: flex; align-items: center; background: var(--color-primary); color: var(--color-text-inverse); border: none; padding: 1rem 1.5rem; border-radius: var(--radius-full); font-size: 1rem; font-weight: 500; cursor: pointer; box-shadow: var(--shadow-lg); transition: background-color var(--transition-fast), box-shadow var(--transition-fast); }
        .ai-floating-btn:hover { background: var(--color-primary-hover); box-shadow: var(--shadow-md); }
        
        .ai-chat-window { display: none; position: absolute; bottom: 5rem; right: 0; width: 400px; height: 550px; background: var(--color-base); border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); border: 1px solid var(--color-border); flex-direction: column; overflow: hidden; animation: slideUp 0.2s ease-out; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        
        .ai-chat-header { background: var(--color-primary); color: var(--color-text-inverse); padding: 1rem 1.5rem; display: flex; justify-content: space-between; align-items: center; }
        .ai-avatar { background: rgba(255,255,255,0.1); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
        .ai-close-btn { background: none; border: none; color: var(--color-text-inverse); font-size: 1rem; cursor: pointer; opacity: 0.8; transition: opacity var(--transition-fast); }
        .ai-close-btn:hover { opacity: 1; }
        
        .ai-chat-messages { flex: 1; padding: 1.5rem; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; scroll-behavior: smooth; background: var(--color-surface); }
        .msg-bubble { max-width: 85%; padding: 0.85rem 1rem; border-radius: var(--radius-md); font-size: 0.95rem; line-height: 1.5; animation: fadeIn 0.2s; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        
        .msg-ai { background: var(--color-base); color: var(--color-text-main); border: 1px solid var(--color-border); border-top-left-radius: 0; align-self: flex-start; box-shadow: var(--shadow-sm); }
        .msg-user { background: var(--color-primary); color: var(--color-text-inverse); border-top-right-radius: 0; align-self: flex-end; box-shadow: var(--shadow-sm); }
        
        .ai-chat-input-area { padding: 1rem; background: var(--color-base); border-top: 1px solid var(--color-border); display: flex; gap: 0.5rem; align-items: center; }
        .ai-input { flex: 1; padding: 0.75rem 1rem; background: var(--color-surface); color: var(--color-text-main); border: 1px solid var(--color-border); border-radius: var(--radius-lg); outline: none; font-family: inherit; transition: border-color var(--transition-fast); }
        .ai-input:focus { border-color: var(--color-primary); }
        
        .ai-send-btn { background: var(--color-primary); color: var(--color-text-inverse); border: none; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background-color var(--transition-fast); }
        .ai-send-btn:hover { background: var(--color-primary-hover); }
        
        /* Rich UI Elements inside Chat */
        .ai-chip-container { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; }
        .ai-chip { background: var(--color-surface); border: 1px solid var(--color-border); color: var(--color-text-main); padding: 0.5rem 0.75rem; border-radius: var(--radius-full); font-size: 0.8rem; font-weight: 500; cursor: pointer; transition: background-color var(--transition-fast); font-family: inherit; }
        .ai-chip:hover { background: var(--color-border); }
        
        .ai-place-card { margin-top: 0.75rem; border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: var(--color-base); box-shadow: var(--shadow-sm); }
        .ai-card-img { height: 100px; width: 100%; border-bottom: 1px solid var(--color-border); }
        .ai-card-body { padding: 0.75rem; }
        .ai-card-body h4 { font-size: 1rem; margin-bottom: 0.25rem; color: var(--color-text-main); }
        
        .ai-btn-primary { width: 100%; display: block; text-align: center; background: var(--color-primary); color: var(--color-text-inverse); border: none; border-radius: var(--radius-sm); font-weight: 500; cursor: pointer; padding: 0.5rem; transition: background-color var(--transition-fast); }
        .ai-btn-primary:hover { background: var(--color-primary-hover); }
        .ai-btn-secondary { width: 100%; display: block; text-align: center; background: var(--color-base); color: var(--color-text-main); border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-weight: 500; cursor: pointer; padding: 0.5rem; transition: background-color var(--transition-fast); }
        .ai-btn-secondary:hover { background: var(--color-surface); }

        .type-indicator span { display: inline-block; width: 6px; height: 6px; background-color: var(--color-text-muted); border-radius: 50%; margin: 0 2px; animation: bounce 1.4s infinite ease-in-out both; }
        .type-indicator span:nth-child(1) { animation-delay: -0.32s; }
        .type-indicator span:nth-child(2) { animation-delay: -0.16s; }
        @keyframes bounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1); } }
        
        @media (max-width: 480px) { .ai-chat-window { width: calc(100vw - 2rem); right: 1rem; height: 70vh; } }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    document.getElementById('aiChatInput').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') sendUserMessage();
    });
}

function toggleAIChat() {
    const window = document.getElementById('aiChatWindow');
    if (window.style.display === 'flex') {
        window.style.display = 'none';
    } else {
        window.style.display = 'flex';
        document.getElementById('aiChatInput').focus();
    }
}

function handleChipClick(chipText) {
    appendUserMessage(chipText);
    processAndRespond(chipText);
}

function sendUserMessage() {
    const input = document.getElementById('aiChatInput');
    const text = input.value.trim();
    if (!text) return;
    
    input.value = '';
    appendUserMessage(text);
    processAndRespond(text);
}

function appendUserMessage(text) {
    const messagesDiv = document.getElementById('aiChatMessages');
    const userMsg = document.createElement('div');
    userMsg.className = 'msg-bubble msg-user';
    userMsg.innerText = text;
    messagesDiv.appendChild(userMsg);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function processAndRespond(text) {
    const messagesDiv = document.getElementById('aiChatMessages');
    
    // Typing indicator
    const thinkingMsg = document.createElement('div');
    thinkingMsg.className = 'msg-bubble msg-ai type-indicator';
    thinkingMsg.innerHTML = '<span></span><span></span><span></span>';
    messagesDiv.appendChild(thinkingMsg);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    setTimeout(() => {
        messagesDiv.removeChild(thinkingMsg);
        
        const responseData = processUserMessage(text);
        
        const aiMsgDiv = document.createElement('div');
        aiMsgDiv.className = 'msg-bubble msg-ai';
        aiMsgDiv.innerHTML = responseData.text;
        
        // Render rich HTML if present
        if (responseData.html) {
            aiMsgDiv.innerHTML += responseData.html;
        }

        // Render interactive chips if present
        if (responseData.chips && responseData.chips.length > 0) {
            const chipsHTML = '<div class="ai-chip-container">' + 
                responseData.chips.map(chip => `<button class="ai-chip" onclick="handleChipClick('${chip}')">${chip}</button>`).join('') +
            '</div>';
            aiMsgDiv.innerHTML += chipsHTML;
        }

        messagesDiv.appendChild(aiMsgDiv);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }, 1000 + Math.random() * 800);
}

window.initAIAssistant = initAIAssistant;
window.toggleAIChat = toggleAIChat;
window.sendUserMessage = sendUserMessage;
window.handleChipClick = handleChipClick;

document.addEventListener('DOMContentLoaded', () => {
    initAIAssistant();
});
