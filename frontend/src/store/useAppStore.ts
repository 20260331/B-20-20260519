import { create } from 'zustand';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export interface Session {
    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
}

interface ApiMessage {
    id: string;
    sessionId: string;
    role: 'user' | 'assistant';
    content: string;
    createdAt: string;
}

export interface AppState {
    activeMenuItem: string;
    setActiveMenuItem: (key: string) => void;

    sessions: Session[];
    activeSessionId: string | null;
    messagesMap: Record<string, Message[]>;
    isLoading: boolean;

    fetchSessions: () => Promise<void>;
    fetchMessages: (sessionId: string) => Promise<void>;
    createSession: () => Promise<string>;
    switchSession: (id: string) => void;
    deleteSession: (id: string) => Promise<void>;
    renameSession: (id: string, title: string) => Promise<void>;

    addMessage: (sessionId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
    clearMessages: (sessionId: string) => void;
    setLoading: (loading: boolean) => void;

    language: 'en' | 'zh';
    setLanguage: (lang: 'en' | 'zh') => void;
}

function toMessage(m: ApiMessage): Message {
    return {
        id: m.id,
        role: m.role,
        content: m.content,
        timestamp: new Date(m.createdAt),
    };
}

export const useAppStore = create<AppState>((set, get) => ({
    activeMenuItem: 'chat',
    setActiveMenuItem: (key) => set({ activeMenuItem: key }),

    sessions: [],
    activeSessionId: null,
    messagesMap: {},
    isLoading: false,

    fetchSessions: async () => {
        try {
            const res = await fetch(`${API_BASE}/api/sessions`);
            const data = await res.json();
            const sessions: Session[] = data.sessions || [];
            const firstId = sessions.length > 0 ? sessions[0].id : null;
            set({
                sessions,
                activeSessionId: get().activeSessionId || firstId,
            });
        } catch {
            console.error('Failed to fetch sessions');
        }
    },

    fetchMessages: async (sessionId: string) => {
        try {
            const res = await fetch(`${API_BASE}/api/sessions/${sessionId}/messages`);
            const data = await res.json();
            const msgs: Message[] = (data.messages || []).map(toMessage);
            set((state) => ({
                messagesMap: { ...state.messagesMap, [sessionId]: msgs },
            }));
        } catch {
            console.error('Failed to fetch messages');
        }
    },

    createSession: async () => {
        try {
            const res = await fetch(`${API_BASE}/api/sessions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: '新对话' }),
            });
            const session: Session = await res.json();
            set((state) => ({
                sessions: [session, ...state.sessions],
                activeSessionId: session.id,
                activeMenuItem: 'chat',
                messagesMap: { ...state.messagesMap, [session.id]: [] },
            }));
            return session.id;
        } catch {
            console.error('Failed to create session');
            return '';
        }
    },

    switchSession: (id) => {
        set({ activeSessionId: id, activeMenuItem: 'chat' });
        const state = get();
        if (!state.messagesMap[id]) {
            state.fetchMessages(id);
        }
    },

    deleteSession: async (id) => {
        try {
            await fetch(`${API_BASE}/api/sessions/${id}`, { method: 'DELETE' });
        } catch {
            console.error('Failed to delete session');
        }
        set((state) => {
            const newSessions = state.sessions.filter((s) => s.id !== id);
            const newMessagesMap = { ...state.messagesMap };
            delete newMessagesMap[id];
            const newActiveId =
                state.activeSessionId === id
                    ? newSessions.length > 0
                        ? newSessions[0].id
                        : null
                    : state.activeSessionId;
            return {
                sessions: newSessions,
                activeSessionId: newActiveId,
                messagesMap: newMessagesMap,
            };
        });
    },

    renameSession: async (id, title) => {
        try {
            await fetch(`${API_BASE}/api/sessions/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title }),
            });
        } catch {
            console.error('Failed to rename session');
        }
        set((state) => ({
            sessions: state.sessions.map((s) =>
                s.id === id ? { ...s, title, updatedAt: new Date().toISOString() } : s
            ),
        }));
    },

    addMessage: (sessionId, message) =>
        set((state) => {
            const existing = state.messagesMap[sessionId] || [];
            const newMsg: Message = {
                ...message,
                id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                timestamp: new Date(),
            };
            const newMessages = [...existing, newMsg];
            const autoTitle =
                existing.length === 0 && message.role === 'user' && state.sessions.find((s) => s.id === sessionId)?.title === '新对话'
                    ? message.content.slice(0, 20) + (message.content.length > 20 ? '...' : '')
                    : undefined;
            return {
                messagesMap: { ...state.messagesMap, [sessionId]: newMessages },
                ...(autoTitle
                    ? {
                          sessions: state.sessions.map((s) =>
                              s.id === sessionId ? { ...s, title: autoTitle, updatedAt: new Date().toISOString() } : s
                          ),
                      }
                    : {}),
            };
        }),

    clearMessages: (sessionId) =>
        set((state) => ({
            messagesMap: { ...state.messagesMap, [sessionId]: [] },
        })),

    setLoading: (loading) => set({ isLoading: loading }),

    language: 'zh',
    setLanguage: (lang) => set({ language: lang }),
}));
