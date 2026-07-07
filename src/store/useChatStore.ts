import { create } from 'zustand';
import type { ChatMessage } from '../lib/p2p/types';

interface ChatState {
  messages: ChatMessage[];
  addMessage: (msg: ChatMessage) => void;
  addMessages: (msgs: ChatMessage[]) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>()((set, get) => ({
  messages: [],

  addMessage: (msg) => {
    const existing = get().messages;
    // Deduplicate by id
    if (existing.some((m) => m.id === msg.id)) return;
    set({ messages: [...existing, msg].sort((a, b) => a.timestamp - b.timestamp) });
  },

  addMessages: (msgs) => {
    const existing = get().messages;
    const existingIds = new Set(existing.map((m) => m.id));
    const newMsgs = msgs.filter((m) => !existingIds.has(m.id));
    if (newMsgs.length === 0) return;
    set({ messages: [...existing, ...newMsgs].sort((a, b) => a.timestamp - b.timestamp) });
  },

  clearMessages: () => set({ messages: [] }),
}));
