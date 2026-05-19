import { Router, Request, Response } from 'express';

export interface Session {
    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
}

export interface ChatMessage {
    id: string;
    sessionId: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
}

const router = Router();

const sessions: Map<string, Session> = new Map();
const messages: Map<string, ChatMessage[]> = new Map();

const generateId = () => `sess-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
const generateMsgId = () => `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

router.post('/', (req: Request<{}, {}, { title?: string }>, res: Response<Session>) => {
    const now = new Date().toISOString();
    const session: Session = {
        id: generateId(),
        title: req.body?.title || '新会话',
        createdAt: now,
        updatedAt: now,
    };
    sessions.set(session.id, session);
    messages.set(session.id, []);
    res.status(201).json(session);
});

router.get('/', (req: Request, res: Response<Session[]>) => {
    const list = Array.from(sessions.values()).sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    res.json(list);
});

router.get('/:id', (req: Request<{ id: string }>, res: Response<Session | { error: string }>) => {
    const session = sessions.get(req.params.id);
    if (!session) {
        return res.status(404).json({ error: '会话不存在' });
    }
    res.json(session);
});

router.get('/:id/messages', (req: Request<{ id: string }>, res: Response<ChatMessage[] | { error: string }>) => {
    if (!sessions.has(req.params.id)) {
        return res.status(404).json({ error: '会话不存在' });
    }
    const list = messages.get(req.params.id) || [];
    res.json(list);
});

router.put('/:id', (req: Request<{ id: string }, {}, { title?: string }>, res: Response<Session | { error: string }>) => {
    const session = sessions.get(req.params.id);
    if (!session) {
        return res.status(404).json({ error: '会话不存在' });
    }
    if (req.body?.title !== undefined) {
        session.title = req.body.title;
    }
    session.updatedAt = new Date().toISOString();
    sessions.set(session.id, session);
    res.json(session);
});

router.delete('/:id', (req: Request<{ id: string }>, res: Response<{ success: boolean } | { error: string }>) => {
    if (!sessions.has(req.params.id)) {
        return res.status(404).json({ error: '会话不存在' });
    }
    sessions.delete(req.params.id);
    messages.delete(req.params.id);
    res.json({ success: true });
});

export default router;
