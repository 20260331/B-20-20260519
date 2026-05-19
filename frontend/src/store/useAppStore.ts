import { create } from 'zustand';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export interface AppState {
    // Sidebar state
    activeMenuItem: string;
    setActiveMenuItem: (key: string) => void;

    // Chat state
    messages: Message[];
    isLoading: boolean;
    addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
    clearMessages: () => void;
    setLoading: (loading: boolean) => void;

    // Theme state
    language: 'en' | 'zh';
    setLanguage: (lang: 'en' | 'zh') => void;
}

export const useAppStore = create<AppState>((set) => ({
    // Sidebar state
    activeMenuItem: 'chat',
    setActiveMenuItem: (key) => set({ activeMenuItem: key }),

    // Chat state
    messages: [],
    isLoading: false,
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
    clearMessages: () => set({ messages: [] }),
    setLoading: (loading) => set({ isLoading: loading }),

    // Theme state
    language: 'zh',
    setLanguage: (lang) => set({ language: lang }),
}));
