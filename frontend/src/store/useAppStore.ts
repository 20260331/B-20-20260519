import { create } from 'zustand';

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

export interface AppState {
    // Sidebar state
    activeMenuItem: string;
    setActiveMenuItem: (key: string) => void;

    // Session state
    sessions: Session[];
    activeSessionId: string | null;
    messages: Message[];
    isLoading: boolean;
    isSessionsLoading: boolean;
    setActiveSessionId: (id: string | null) => void;
    addSession: (session: Session) => void;
    deleteSession: (id: string) => void;
    updateSession: (id: string, updates: Partial<Session>) => void;
    setSessions: (sessions: Session[]) => void;
    setMessages: (messages: Message[]) => void;
    addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
    clearMessages: () => void;
    setLoading: (loading: boolean) => void;
    setSessionsLoading: (loading: boolean) => void;

    // Theme state
    language: 'en' | 'zh';
    setLanguage: (lang: 'en' | 'zh') => void;
}

export const useAppStore = create<AppState>((set) => ({
    // Sidebar state
    activeMenuItem: 'chat',
    setActiveMenuItem: (key) => set({ activeMenuItem: key }),

    // Session state
    sessions: [],
    activeSessionId: null,
    messages: [],
    isLoading: false,
    isSessionsLoading: false,
    setActiveSessionId: (id) => set({ activeSessionId: id }),
    addSession: (session) =>
        set((state) => ({
            sessions: [session, ...state.sessions],
        })),
    deleteSession: (id) =>
        set((state) => ({
            sessions: state.sessions.filter((s) => s.id !== id),
            activeSessionId: state.activeSessionId === id ? null : state.activeSessionId,
            messages: state.activeSessionId === id ? [] : state.messages,
        })),
    updateSession: (id, updates) =>
        set((state) => ({
            sessions: state.sessions.map((s) =>
                s.id === id ? { ...s, ...updates } : s
            ),
        })),
    setSessions: (sessions) => set({ sessions }),
    setMessages: (messages) => set({ messages }),
    addMessage: (message) =>
        set((state) => ({
            messages: [
                ...state.messages,
                {
                    ...message,
                    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    timestamp: new Date(),
                },
            ],
        })),
    clearMessages: () => set({ messages: [], activeSessionId: null }),
    setLoading: (loading) => set({ isLoading: loading }),
    setSessionsLoading: (loading) => set({ isSessionsLoading: loading }),

    // Theme state
    language: 'zh',
    setLanguage: (lang) => set({ language: lang }),
}));
