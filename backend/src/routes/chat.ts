import { Router, Request, Response } from 'express';

const router = Router();

interface ChatRequest {
    message: string;
    language?: 'en' | 'zh';
    sessionId?: string;
}

interface ChatResponse {
    id: string;
    role: 'assistant';
    content: string;
    timestamp: string;
    sessionId: string;
}

interface Session {
    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
}

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
    sessionId: string;
}

// In-memory storage
const sessions: Map<string, Session> = new Map();
const messagesBySession: Map<string, Message[]> = new Map();

const responses = {
    en: [
        "Hello! I'm an AI assistant. How can I help you today?",
        "That's an interesting question. Let me think about it...",
        "I understand what you're asking. Here's my response.",
        "Great point! Here's what I think about that.",
        "Thanks for sharing. Is there anything else you'd like to know?",
    ],
    zh: [
        "你好！我是AI助手。有什么可以帮助您的吗？",
        "这是一个有趣的问题。让我思考一下...",
        "我理解您的问题。这是我的回答。",
        "很好的观点！这是我的想法。",
        "谢谢分享。还有其他想了解的吗？",
    ],
};

// POST /api/chat/sessions - Create a new session
router.post('/sessions', (req: Request, res: Response) => {
    const { title } = req.body;
    const id = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const now = new Date().toISOString();
    
    const session: Session = {
        id,
        title: title || `新对话 ${sessions.size + 1}`,
        createdAt: now,
        updatedAt: now,
    };
    
    sessions.set(id, session);
    messagesBySession.set(id, []);
    
    res.json(session);
});

// GET /api/chat/sessions - Get all sessions
router.get('/sessions', (req: Request, res: Response) => {
    const sessionList = Array.from(sessions.values()).sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    res.json(sessionList);
});

// GET /api/chat/sessions/:id - Get a specific session
router.get('/sessions/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const session = sessions.get(id);
    
    if (!session) {
        return res.status(404).json({ error: 'Session not found' });
    }
    
    res.json(session);
});

// PUT /api/chat/sessions/:id - Update session title
router.put('/sessions/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const { title } = req.body;
    const session = sessions.get(id);
    
    if (!session) {
        return res.status(404).json({ error: 'Session not found' });
    }
    
    session.title = title || session.title;
    session.updatedAt = new Date().toISOString();
    
    res.json(session);
});

// DELETE /api/chat/sessions/:id - Delete a session
router.delete('/sessions/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    
    if (!sessions.has(id)) {
        return res.status(404).json({ error: 'Session not found' });
    }
    
    sessions.delete(id);
    messagesBySession.delete(id);
    
    res.json({ success: true });
});

// GET /api/chat/sessions/:id/messages - Get messages for a session
router.get('/sessions/:id/messages', (req: Request, res: Response) => {
    const { id } = req.params;
    
    if (!sessions.has(id)) {
        return res.status(404).json({ error: 'Session not found' });
    }
    
    const messages = messagesBySession.get(id) || [];
    res.json({ messages, total: messages.length });
});

// POST /api/chat - Send a message and get AI response
router.post('/', async (req: Request<{}, {}, ChatRequest>, res: Response<ChatResponse>) => {
    const { message, language = 'zh', sessionId } = req.body;
    
    let targetSessionId = sessionId;
    
    // If no sessionId provided, create a new session
    if (!targetSessionId || !sessions.has(targetSessionId)) {
        targetSessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const now = new Date().toISOString();
        const session: Session = {
            id: targetSessionId,
            title: message.substring(0, 20) || `新对话 ${sessions.size + 1}`,
            createdAt: now,
            updatedAt: now,
        };
        sessions.set(targetSessionId, session);
        messagesBySession.set(targetSessionId, []);
    }
    
    // Save user message
    const userMessage: Message = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        role: 'user',
        content: message,
        timestamp: new Date().toISOString(),
        sessionId: targetSessionId,
    };
    
    const sessionMessages = messagesBySession.get(targetSessionId) || [];
    sessionMessages.push(userMessage);
    
    // Update session
    const session = sessions.get(targetSessionId);
    if (session) {
        session.updatedAt = new Date().toISOString();
        if (sessionMessages.length === 1) {
            session.title = message.substring(0, 20) || session.title;
        }
    }
    
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 1000));
    
    // Get random response based on language
    const langResponses = responses[language] || responses.zh;
    const randomResponse = langResponses[Math.floor(Math.random() * langResponses.length)];
    
    // Save AI response
    const aiMessage: Message = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        role: 'assistant',
        content: randomResponse,
        timestamp: new Date().toISOString(),
        sessionId: targetSessionId,
    };
    sessionMessages.push(aiMessage);
    
    const response: ChatResponse = {
        id: aiMessage.id,
        role: 'assistant',
        content: randomResponse,
        timestamp: aiMessage.timestamp,
        sessionId: targetSessionId,
    };
    
    res.json(response);
});

// GET /api/chat/history - Get chat history (mock)
router.get('/history', (req: Request, res: Response) => {
    res.json({
        messages: [],
        total: 0,
    });
});

export default router;
