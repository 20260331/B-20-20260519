import { Router, Request, Response } from 'express';

const router = Router();

interface ChatRequest {
    message: string;
    language?: 'en' | 'zh';
}

interface ChatResponse {
    id: string;
    role: 'assistant';
    content: string;
    timestamp: string;
}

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

// POST /api/chat - Send a message and get AI response
router.post('/', async (req: Request<{}, {}, ChatRequest>, res: Response<ChatResponse>) => {
    const { message, language = 'zh' } = req.body;

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 1000));

    // Get random response based on language
    const langResponses = responses[language] || responses.zh;
    const randomResponse = langResponses[Math.floor(Math.random() * langResponses.length)];

    const response: ChatResponse = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        role: 'assistant',
        content: randomResponse,
        timestamp: new Date().toISOString(),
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
