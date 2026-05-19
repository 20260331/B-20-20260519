import { Router, Request, Response } from 'express';

const router = Router();

interface Session {
    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
}

interface Message {
    id: string;
    sessionId: string;
    role: 'user' | 'assistant';
    content: string;
    createdAt: string;
}

const sessions: Session[] = [
    {
        id: 'session-sample',
        title: '示例对话',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
];

const messages: Message[] = [
    {
        id: 'sample-1',
        sessionId: 'session-sample',
        role: 'user',
        content: '你好',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'sample-2',
        sessionId: 'session-sample',
        role: 'assistant',
        content: '你好！有什么可以帮助您的吗？',
        createdAt: new Date().toISOString(),
    },
];

router.get('/', (_req: Request, res: Response) => {
    res.json({ sessions });
});

router.post('/', (req: Request, res: Response) => {
    const { title } = req.body;
    const now = new Date().toISOString();
    const session: Session = {
        id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        title: title || '新对话',
        createdAt: now,
        updatedAt: now,
    };
    sessions.unshift(session);
    res.status(201).json(session);
});

router.delete('/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const index = sessions.findIndex((s) => s.id === id);
    if (index === -1) {
        res.status(404).json({ error: 'Session not found' });
        return;
    }
    sessions.splice(index, 1);
    for (let i = messages.length - 1; i >= 0; i--) {
        if (messages[i].sessionId === id) {
            messages.splice(i, 1);
        }
    }
    res.json({ success: true });
});

router.put('/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const { title } = req.body;
    const session = sessions.find((s) => s.id === id);
    if (!session) {
        res.status(404).json({ error: 'Session not found' });
        return;
    }
    if (title) session.title = title;
    session.updatedAt = new Date().toISOString();
    res.json(session);
});

router.get('/:id/messages', (req: Request, res: Response) => {
    const { id } = req.params;
    const sessionMessages = messages.filter((m) => m.sessionId === id);
    res.json({ messages: sessionMessages });
});

router.post('/:id/messages', (req: Request, res: Response) => {
    const { id } = req.params;
    const { role, content } = req.body;
    const session = sessions.find((s) => s.id === id);
    if (!session) {
        res.status(404).json({ error: 'Session not found' });
        return;
    }
    const msg: Message = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        sessionId: id,
        role,
        content,
        createdAt: new Date().toISOString(),
    };
    messages.push(msg);
    session.updatedAt = new Date().toISOString();
    res.status(201).json(msg);
});

export default router;
