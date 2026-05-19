import { create } from 'zustand';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    sessionId?: string;
}

export interface Session {
    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000';

export interface AppState {
    // Sidebar state
    activeMenuItem: string;
    setActiveMenuItem: (key: string) => void;

    // Session state
    sessions: Session[];
    activeSessionId: string | null;
    sessionMessages: Record<string, Message[]>;
    isLoading: boolean;
    createSession: () => Promise<Session | null>;
    switchSession: (sessionId: string) => void;
    deleteSession: (sessionId: string) => Promise<void>;
    renameSession: (sessionId: string, title: string) => Promise<void>;
    fetchSessions: () => Promise<void>;
    setActiveSessionId: (id: string | null) => void;

    // Chat state (derived)
    messages: Message[];
    addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
    clearMessages: () => void;
    setLoading: (loading: boolean) => void;

    // Theme state
    language: 'en' | 'zh';
    setLanguage: (lang: 'en' | 'zh') => void;
}

export const useAppStore = create<AppState>((set, get) => ({
    // Sidebar state
    activeMenuItem: 'chat',
    setActiveMenuItem: (key) => set({ activeMenuItem: key }),

    // Session state
    sessions: [],
    activeSessionId: null,
    sessionMessages: {},
    isLoading: false,

    createSession: async () => {
        try {
            const res = await fetch(`${API_BASE}/api/sessions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: `新会话 ${get().sessions.length + 1}` }),
            });
            if (!res.ok) return null;
            const session: Session = await res.json();
            set({
                sessions: [session, ...get().sessions],
                activeSessionId: session.id,
                sessionMessages: { ...get().sessionMessages, [session.id]: [] },
            });
            return session;
        } catch {
            return null;
        }
    },

    switchSession: (sessionId) => {
        set({ activeSessionId: sessionId });
    },

    deleteSession: async (sessionId) => {
        try {
            await fetch(`${API_BASE}/api/sessions/${sessionId}`, { method: 'DELETE' });
        } catch {
            // ignore
        }
        const { sessions, activeSessionId, sessionMessages } = get();
        const remaining = sessions.filter((s) => s.id !== sessionId);
        const { [sessionId]: _, ...remainingMessages } = sessionMessages;
        let newActiveId = activeSessionId;
        if (activeSessionId === sessionId) {
            newActiveId = remaining.length > 0 ? remaining[0].id : null;
        }
        set({
            sessions: remaining,
            activeSessionId: newActiveId,
            sessionMessages: remainingMessages,
        });
    },

    renameSession: async (sessionId, title) => {
        try {
            await fetch(`${API_BASE}/api/sessions/${sessionId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title }),
            });
        } catch {
            // ignore
        }
        const updated = get().sessions.map((s) =>
            s.id === sessionId ? { ...s, title, updatedAt: new Date().toISOString() } : s
        );
        set({ sessions: updated });
    },

    fetchSessions: async () => {
        try {
            const res = await fetch(`${API_BASE}/api/sessions`);
            if (!res.ok) return;
            const list: Session[] = await res.json();
            set({ sessions: list });
        } catch {
            // ignore
        }
    },

    setActiveSessionId: (id) => set({ activeSessionId: id }),

    // Chat state (derived from active session)
    messages: [],
    addMessage: (message) => {
        const { activeSessionId, sessionMessages } = get();
        const sessionKey = message.sessionId || activeSessionId;
        if (!sessionKey) return;
        const sessionMsg = sessionMessages[sessionKey] || [];
        const newMessage: Message = {
            ...message,
            id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date(),
            sessionId: sessionKey,
        };
        const updatedMessages = [...sessionMsg, newMessage];
        set({
            sessionMessages: {
                ...sessionMessages,
                [sessionKey]: updatedMessages,
            },
            messages: updatedMessages,
        });
    },
    clearMessages: () => {
        const { activeSessionId, sessionMessages } = get();
        if (!activeSessionId) return;
        set({
            sessionMessages: {
                ...sessionMessages,
                [activeSessionId]: [],
            },
            messages: [],
        });
    },
    setLoading: (loading) => set({ isLoading: loading }),

    // Theme state
    language: 'zh',
    setLanguage: (lang) => set({ language: lang }),
}));
